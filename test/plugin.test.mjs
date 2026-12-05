/**
 * Pruebas unitarias y de integración offline para el plugin LectorTMO.
 * Ejecuta: `node --test test/plugin.test.mjs`
 */
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { buildText } from "../scripts/build.mjs";
import { featureApiVersion, validateManifest } from "../sdk/contract.mjs";
import { createKino, kitCall } from "../sdk/kino-shim.mjs";
import {
  checkScreenAnswer,
  checkScreenTree,
  countNodes,
  fakeScreenContext,
  fakeScreenEvent,
} from "../sdk/screen.mjs";
import { createScenarioFetch } from "./fixtures/mock-tmo.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const manifestCheck = validateManifest(readFileSync(join(ROOT, "kino-plugin.json"), "utf8"));
assert.equal(manifestCheck.ok, true, "kino-plugin.json debe validar sin errores");
const manifest = manifestCheck.manifest;
const pluginUrl = pathToFileURL(join(ROOT, "plugin.js")).href;
const plugin = await import(pluginUrl);
const effectiveApiVersion = featureApiVersion(manifest);

function runWithKino(kinoInstance, fn) {
  const prev = globalThis.kino;
  globalThis.kino = kinoInstance;
  return Promise.resolve()
    .then(fn)
    .finally(() => {
      globalThis.kino = prev;
    });
}

function captureConsoleErrors() {
  const lines = [];
  const origErr = console.error;
  console.error = (...args) => {
    lines.push(args.map((a) => String(a)).join(" "));
  };
  return {
    lines,
    restore() {
      console.error = origErr;
    },
  };
}

test("bundle: plugin.js coincide exactamente con src/ (check:built)", async () => {
  const expected = await buildText(ROOT);
  const actual = readFileSync(join(ROOT, "plugin.js"), "utf8");
  assert.equal(actual, expected, "plugin.js debe coincidir byte a byte con src/");
  assert.equal(actual.includes("src/plugin"), false);
});

test("middleware: inyecta cookies y User-Agent pero nunca los expone en logs", async () => {
  const requests = [];
  const captured = captureConsoleErrors();
  const secretCookie = "cf_clearance=super_secret_token_value_12345";
  const customUa = "CustomKinoReaderUA/2.0";

  const { kino } = createKino(manifest, {
    config: {
      cookieHeader: secretCookie,
      userAgent: customUa,
      lang: "es",
      showAdult: false,
    },
    fetchImpl: createScenarioFetch("ok", requests),
  });

  try {
    const rows = await runWithKino(kino, () => plugin.home());
    assert.ok(
      Array.isArray(rows) && rows.length >= 3,
      "home debe devolver filas de tendencias/populares/nuevos",
    );
    assert.ok(requests.length >= 3);
    for (const r of requests) {
      assert.equal(r.headers.Cookie || r.headers.cookie, secretCookie);
      assert.equal(r.headers["User-Agent"] || r.headers["user-agent"], customUa);
      assert.equal(r.headers.Referer || r.headers.referer, "https://lectortmo.online/");
    }

    const joinedLogs = captured.lines.join("\n");
    assert.equal(
      joinedLogs.includes("super_secret_token_value_12345"),
      false,
      "El secreto no debe aparecer en los logs",
    );
  } finally {
    captured.restore();
  }
});

test("middleware: reintenta automáticamente ante HTTP 429 y 503 usando backoff", async () => {
  for (const scenario of ["rate_limit_429_then_ok", "server_503_then_ok"]) {
    const requests = [];
    const { kino } = createKino(manifest, {
      config: { lang: "es" },
      fetchImpl: createScenarioFetch(scenario, requests),
    });

    const result = await runWithKino(kino, () => plugin.search({ q: "Solo", type: "any" }));
    assert.ok(result.items.length === 1, `Debe recuperarse tras reintento en ${scenario}`);
    assert.equal(result.items[0].ref, "solo-leveling-arise");
    assert.equal(
      requests.filter((r) => r.url.startsWith("/api/mangas")).length,
      2,
      "Debe haber 2 intentos en /api/mangas",
    );
  }
});

test("middleware: detecta desafío Cloudflare 403 sin reintentar y devuelve auth_required", async () => {
  const requests = [];
  const { kino } = createKino(manifest, {
    config: { lang: "es" },
    fetchImpl: createScenarioFetch("cloudflare_403", requests),
  });

  await assert.rejects(
    () => runWithKino(kino, () => plugin.search({ q: "Frieren", type: "any" })),
    (err) => {
      assert.equal(err.code, "auth_required");
      assert.ok(
        typeof err.userMessage === "string" && err.userMessage.includes("verificación"),
      );
      return true;
    },
  );
  assert.equal(requests.length, 1, "No debe desperdiciar reintentos ante Cloudflare 403");
});

test("validación de contrato: softValidation en listas tolera drift y strict falla en lector", async () => {
  const { kino: softKino } = createKino(manifest, {
    config: { lang: "es" },
    fetchImpl: createScenarioFetch("schema_drift_soft"),
  });
  const searchRes = await runWithKino(softKino, () =>
    plugin.search({ q: "Frieren", type: "any" }),
  );
  assert.equal(
    searchRes.items.length,
    2,
    "softValidation debe permitir mostrar resultados aunque falte meta.total",
  );

  const { kino: strictKino } = createKino(manifest, {
    config: { lang: "es" },
    fetchImpl: createScenarioFetch("schema_invalid_strict"),
  });
  const handled = await runWithKino(strictKino, () =>
    plugin.screenEvent(
      fakeScreenEvent("openChapter", { arg: "solo-leveling-arise-cap-180" }),
    ),
  );
  assert.ok(handled && typeof handled.toast === "string" && handled.toast.length > 0);
  assert.equal(handled.state?.cfRequired, false);
});

test("catálogo: home filtra +18 por defecto, episodes/details funcionan y resolve falla con not_found", async () => {
  const { kino } = createKino(manifest, {
    config: { lang: "es", showAdult: false },
    fetchImpl: createScenarioFetch("ok"),
  });

  const rows = await runWithKino(kino, () => plugin.home());
  const allTitles = rows.flatMap((r) => r.items.map((i) => i.ref));
  assert.equal(
    allTitles.includes("titulo-restringido-adult"),
    false,
    "No debe mostrar +18 si showAdult es false",
  );
  assert.deepEqual(rows[0].items[0].open, {
    screen: { args: { open: rows[0].items[0].ref } },
  });

  const eps = await runWithKino(kino, () => plugin.episodes("solo-leveling-arise"));
  assert.equal(eps.seasons[0].episodes.length, 2);

  const det = await runWithKino(kino, () => plugin.details("solo-leveling-arise"));
  assert.equal(det.title, "Solo Leveling: Arise");

  await assert.rejects(
    () => runWithKino(kino, () => plugin.resolve("solo-leveling-arise-cap-180")),
    (err) => {
      assert.equal(err.code, "not_found");
      return true;
    },
  );
});

test("pantallas (phone y tv): cero nodos descartados en main, detail y reader (strip y paged)", async () => {
  for (const device of ["phone", "tv"]) {
    const { kino } = createKino(manifest, {
      device,
      lang: "es-CO",
      config: { lang: "es", readerMode: "strip", rtl: true },
      fetchImpl: createScenarioFetch("ok"),
    });

    // 1. Portada tras evento open (1 único argumento, como Kino lo envía)
    const openRes = await runWithKino(kino, () =>
      plugin.screenEvent(fakeScreenEvent("open", { device })),
    );
    const checkedOpen = checkScreenAnswer(openRes, "es", {
      apiVersion: effectiveApiVersion,
    });
    assert.equal(checkedOpen.dropped.length, 0, `openRes sin dropped: ${checkedOpen.dropped.join("; ")}`);

    const mainTreeRaw = await runWithKino(kino, () =>
      plugin.screen(fakeScreenContext({ device, state: openRes.state })),
    );
    const mainTree = checkScreenTree(mainTreeRaw, "es", undefined, {
      apiVersion: effectiveApiVersion,
    });
    assert.ok(mainTree.tree, `mainTree válido en ${device}`);
    assert.equal(
      mainTree.dropped.length,
      0,
      `mainTree en ${device} sin dropped: ${mainTree.dropped.join("; ")}`,
    );
    assert.ok(countNodes(mainTree.tree) <= 600);
    assert.ok(mainTree.tree.bottomBar, "mainTree debe conservar bottomBar (NavigationBar)");

    // 2. Cambio de pestaña Recientes
    const latestEv = await runWithKino(kino, () =>
      plugin.screenEvent(
        fakeScreenEvent("switchTab", { value: "latest", device, state: openRes.state }),
      ),
    );
    assert.equal(latestEv.state?.tab, "latest");
    assert.ok(Array.isArray(latestEv.state?.latest) && latestEv.state.latest.length > 0);

    // 3. Detalle
    const detailEv = await runWithKino(kino, () =>
      plugin.screenEvent(
        fakeScreenEvent("openManga", {
          arg: "solo-leveling-arise",
          device,
          state: openRes.state,
        }),
      ),
    );
    assert.equal(detailEv.route?.push, "detail");
    const detailTreeRaw = await runWithKino(kino, () =>
      plugin.screen(
        fakeScreenContext({
          device,
          route: { name: "detail", params: {} },
          state: detailEv.state,
        }),
      ),
    );
    const detailTree = checkScreenTree(detailTreeRaw, "es", undefined, {
      apiVersion: effectiveApiVersion,
    });
    assert.equal(
      detailTree.dropped.length,
      0,
      `detailTree en ${device} sin dropped: ${detailTree.dropped.join("; ")}`,
    );

    // 4. Lector cascada (strip)
    const chEv = await runWithKino(kino, () =>
      plugin.screenEvent(
        fakeScreenEvent("openChapter", {
          arg: "solo-leveling-arise-cap-180",
          device,
          route: { name: "detail", params: {} },
          state: detailEv.state,
        }),
      ),
    );
    assert.equal(chEv.route?.push, "reader");
    const stripRaw = await runWithKino(kino, () =>
      plugin.screen(
        fakeScreenContext({
          device,
          route: { name: "reader", params: {} },
          state: chEv.state,
        }),
      ),
    );
    const stripTree = checkScreenTree(stripRaw, "es", undefined, {
      apiVersion: effectiveApiVersion,
    });
    assert.equal(
      stripTree.dropped.length,
      0,
      `reader strip en ${device} sin dropped: ${stripTree.dropped.join("; ")}`,
    );

    // 5. Lector por páginas (paged RTL)
    const pagedRaw = await runWithKino(kino, () =>
      plugin.screen(
        fakeScreenContext({
          device,
          route: { name: "reader", params: {} },
          state: { ...chEv.state, readerMode: "paged", rtl: true },
        }),
      ),
    );
    const pagedTree = checkScreenTree(pagedRaw, "es", undefined, {
      apiVersion: effectiveApiVersion,
    });
    assert.equal(
      pagedTree.dropped.length,
      0,
      `reader paged en ${device} sin dropped: ${pagedTree.dropped.join("; ")}`,
    );

    // 6. Guardado y recuperación de progreso (scroll -> fila Seguir leyendo)
    await runWithKino(kino, () =>
      plugin.screenEvent(
        fakeScreenEvent("readerScrolled", {
          value: 0.5,
          device,
          route: { name: "reader", params: {} },
          state: chEv.state,
        }),
      ),
    );
    const reloaded = await runWithKino(kino, () =>
      plugin.screenEvent(fakeScreenEvent("open", { device })),
    );
    assert.ok(
      Array.isArray(reloaded.state?.reading) && reloaded.state.reading.length >= 1,
      "La fila Seguir leyendo debe contener el progreso guardado",
    );
    assert.equal(reloaded.state.reading[0].resume?.pag, 3);
  }
});

test("settings y acciones: validateSettings, settingsStatus, linkCf (visualBrowser) y clearSession", async () => {
  const { kino } = createKino(
    { ...manifest, apiVersion: effectiveApiVersion },
    {
      config: { lang: "es" },
      visualBrowser: async () => ({
        status: "done",
        cookies: { cf_clearance: "vb_cookie_ok" },
        userAgent: "VisualBrowserUA/1.0",
      }),
    },
  );

  const badUa = await runWithKino(kino, () =>
    plugin.validateSettings({ userAgent: "abc" }),
  );
  assert.ok(badUa && badUa.userAgent);

  const okUa = await runWithKino(kino, () =>
    plugin.validateSettings({ userAgent: "Mozilla/5.0 ValidUA" }),
  );
  assert.equal(okUa, null);

  const linkRes = await runWithKino(kino, () =>
    kitCall.run("action", () => plugin.action("linkCf")),
  );
  assert.equal(linkRes.refresh, true);

  const clearRes = await runWithKino(kino, () => plugin.action("clearSession"));
  assert.deepEqual(clearRes.clearSettings, ["cookieHeader", "userAgent"]);
});

test("Kino Social: openShare abre la hoja y sendShare pide instalar Kino Social si falta", async () => {
  const { kino } = createKino(manifest, {
    device: "phone",
    config: { lang: "es" },
  });

  const openShare = await runWithKino(kino, () =>
    plugin.screenEvent(
      fakeScreenEvent("openShare", {
        arg: "title",
        state: { detail: { slug: "solo-leveling-arise", title: "Solo Leveling: Arise" } },
        installed: { "kinotvapp/kino-social": false },
      }),
    ),
  );
  assert.deepEqual(openShare.ui, [{ open: "share_sheet" }]);

  const sendRes = await runWithKino(kino, () =>
    plugin.screenEvent(
      fakeScreenEvent("sendShare", {
        value: { shareText: "Recomendado", shareLink: true },
        state: openShare.state,
        installed: { "kinotvapp/kino-social": false },
      }),
    ),
  );
  assert.deepEqual(sendRes.go, { installPlugin: { repo: "kinotvapp/kino-social" } });
});
