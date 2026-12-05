import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export type ScenarioId =
  | "ok"
  | "cloudflare_403"
  | "rate_limit_429_then_ok"
  | "server_503_then_ok"
  | "schema_drift_soft"
  | "schema_invalid_strict";

export type PreviewView =
  | "main"
  | "latest"
  | "community"
  | "detail"
  | "reader_strip"
  | "reader_paged"
  | "novel_reader"
  | "share";

export interface CapturedLog {
  raw: string;
  level: "INFO" | "WARN" | "ERROR";
  requestId: string;
  scope: string;
  event: string;
  meta: string;
}

export interface HttpTraceEntry {
  url: string;
  method: string;
  attempt: number;
  cookieMasked: string;
  userAgent: string;
  referer: string;
}

function parseLogLine(line: string): CapturedLog {
  const m = line.match(
    /^\[kino\.log\]\s+\[(INFO|WARN|ERROR)\]\[([^\]]+)\]\[([^\]]+)\]\s+(\S+)(?:\s+(.*))?$/,
  );
  if (!m) {
    return {
      raw: line,
      level: "INFO",
      requestId: "-",
      scope: "kino",
      event: line,
      meta: "",
    };
  }
  return {
    raw: line,
    level: m[1] as "INFO" | "WARN" | "ERROR",
    requestId: m[2],
    scope: m[3],
    event: m[4],
    meta: m[5] || "",
  };
}

function maskCookieHeader(raw: unknown): string {
  if (typeof raw !== "string" || !raw.trim()) return "(ninguna)";
  return raw
    .split(";")
    .map((part) => {
      const idx = part.indexOf("=");
      if (idx <= 0) return "[REDACTED]";
      const name = part.slice(0, idx).trim();
      return `${name}=[REDACTED]`;
    })
    .join("; ");
}

export async function runSimulation(opts: {
  scenario: ScenarioId;
  device: "phone" | "tv";
  lang: "es" | "en";
  view: PreviewView;
  cookieHeader: string;
}) {
  const root = process.cwd();
  const manifestText = readFileSync(join(root, "kino-plugin.json"), "utf8");
  const pluginPath = join(root, "plugin.js");
  const pluginStat = statSync(pluginPath);

  const contractMod = (await import(
    /* webpackIgnore: true */ pathToFileURL(join(root, "sdk/contract.mjs")).href
  )) as {
    validateManifest: (text: string) => {
      ok: boolean;
      field?: string;
      message?: string;
      manifest: Record<string, unknown>;
    };
    featureApiVersion: (manifest: Record<string, unknown>) => number;
  };

  const shimMod = (await import(
    /* webpackIgnore: true */ pathToFileURL(join(root, "sdk/kino-shim.mjs")).href
  )) as {
    createKino: (
      manifest: Record<string, unknown>,
      options: Record<string, unknown>,
    ) => { kino: Record<string, unknown> };
  };

  const screenMod = (await import(
    /* webpackIgnore: true */ pathToFileURL(join(root, "sdk/screen.mjs")).href
  )) as {
    checkScreenTree: (
      tree: unknown,
      lang: string,
      widgets: undefined,
      opts: { apiVersion: number },
    ) => { tree: Record<string, unknown> | null; dropped: string[] };
    countNodes: (tree: Record<string, unknown>) => number;
    fakeScreenContext: (over?: Record<string, unknown>) => Record<string, unknown>;
    fakeScreenEvent: (
      name: string,
      opts?: Record<string, unknown>,
    ) => Record<string, unknown>;
  };

  const mockMod = (await import(
    /* webpackIgnore: true */ pathToFileURL(join(root, "test/fixtures/mock-tmo.mjs")).href
  )) as {
    createScenarioFetch: (
      scenario: string,
      bucket: Array<{
        url: string;
        method: string;
        attempt: number;
        headers: Record<string, string>;
      }>,
    ) => typeof fetch;
  };

  const buildMod = (await import(
    /* webpackIgnore: true */ pathToFileURL(join(root, "scripts/build.mjs")).href
  )) as {
    buildText: (rootDir: string) => Promise<string>;
  };

  const pluginUrl = `${pathToFileURL(pluginPath).href}?v=${pluginStat.mtimeMs}`;
  const plugin = (await import(/* webpackIgnore: true */ pluginUrl)) as {
    screen: (ctx: Record<string, unknown>) => Promise<Record<string, unknown>>;
    screenEvent: (ev: Record<string, unknown>) => Promise<Record<string, unknown> | null>;
    search: (q: { q: string; type: string }) => Promise<unknown>;
  };

  const manifestValidation = contractMod.validateManifest(manifestText);
  const manifest = manifestValidation.manifest;
  const effectiveApi = contractMod.featureApiVersion(manifest);
  const expectedBuild = await buildMod.buildText(root);
  const actualBuild = readFileSync(pluginPath, "utf8");
  const bundleInSync = expectedBuild === actualBuild;

  const rawTraces: Array<{
    url: string;
    method: string;
    attempt: number;
    headers: Record<string, string>;
  }> = [];

  const { kino } = shimMod.createKino(manifest, {
    device: opts.device,
    lang: opts.lang === "en" ? "en-US" : "es-CO",
    config: {
      lang: opts.lang,
      readerMode: opts.view === "reader_paged" ? "paged" : "strip",
      rtl: true,
      cookieHeader: opts.cookieHeader,
      showAdult: false,
    },
    fetchImpl: mockMod.createScenarioFetch(opts.scenario, rawTraces),
  });

  const capturedLines: string[] = [];
  const formatLine = (tag: string, args: unknown[]) => {
    const body = args
      .map((a) => (typeof a === "string" ? a : JSON.stringify(a)))
      .join(" ");
    return `${tag} ${body}`;
  };

  const safeKino = Object.freeze({
    ...kino,
    log: Object.assign(
      (...args: unknown[]) => {
        capturedLines.push(formatLine("[kino.log]", args));
      },
      {
        report: (...args: unknown[]) => {
          const tag = manifest?.telemetry
            ? "[kino.log.report]"
            : '[kino.log.report: no "telemetry", log only]';
          capturedLines.push(formatLine(tag, args));
        },
      },
    ),
  });

  const prevKino = (globalThis as Record<string, unknown>).kino;
  (globalThis as Record<string, unknown>).kino = safeKino;

  let errorInfo: { code: string; message: string; userMessage?: string } | null = null;
  let routeName: "main" | "detail" | "reader" = "main";
  let screenState: Record<string, unknown> = {};
  let checkedTree: { tree: Record<string, unknown> | null; dropped: string[] } = {
    tree: null,
    dropped: [],
  };
  let nodeCount = 0;

  try {
    if (opts.view === "main" || opts.view === "latest" || opts.view === "community") {
      const openRes = await plugin.screenEvent(
        screenMod.fakeScreenEvent("open", { device: opts.device, lang: opts.lang }),
      );
      screenState = (openRes?.state as Record<string, unknown>) || {};
      if ((opts.view === "latest" || opts.view === "community") && !screenState.cfRequired) {
        const tabRes = await plugin.screenEvent(
          screenMod.fakeScreenEvent("switchTab", {
            value: opts.view,
            device: opts.device,
            lang: opts.lang,
            state: screenState,
          }),
        );
        screenState = { ...screenState, ...(tabRes?.state as Record<string, unknown>) };
      }
      routeName = "main";
    } else if (opts.view === "detail" || opts.view === "share") {
      const detRes = await plugin.screenEvent(
        screenMod.fakeScreenEvent("openManga", {
          arg: "solo-leveling-arise",
          device: opts.device,
          lang: opts.lang,
        }),
      );
      screenState = (detRes?.state as Record<string, unknown>) || {};
      if (opts.view === "share") {
        const shareRes = await plugin.screenEvent(
          screenMod.fakeScreenEvent("openShare", {
            arg: "title",
            device: opts.device,
            lang: opts.lang,
            state: screenState,
          }),
        );
        screenState = { ...screenState, ...(shareRes?.state as Record<string, unknown>) };
      }
      routeName = detRes?.route ? "detail" : "main";
    } else if (
      opts.view === "reader_strip" ||
      opts.view === "reader_paged" ||
      opts.view === "novel_reader"
    ) {
      const chapterSlug =
        opts.view === "novel_reader"
          ? "hilos-del-destino-novela-capitulo-0-m852"
          : "solo-leveling-arise-cap-180";
      const chRes = await plugin.screenEvent(
        screenMod.fakeScreenEvent("openChapter", {
          arg: chapterSlug,
          device: opts.device,
          lang: opts.lang,
        }),
      );
      screenState = {
        ...((chRes?.state as Record<string, unknown>) || {}),
        readerMode: opts.view === "reader_paged" ? "paged" : "strip",
      };
      routeName = chRes?.route ? "reader" : "main";
    }

    if (opts.scenario === "cloudflare_403") {
      try {
        await plugin.search({ q: "Solo", type: "any" });
      } catch (e) {
        const err = e as { code?: string; message?: string; userMessage?: string };
        errorInfo = {
          code: err?.code || "unknown",
          message: err?.message || String(e),
          userMessage: err?.userMessage,
        };
      }
    } else if (opts.scenario === "schema_invalid_strict") {
      const strictRes = await plugin.screenEvent(
        screenMod.fakeScreenEvent("openChapter", {
          arg: "solo-leveling-arise-cap-180",
          device: opts.device,
          lang: opts.lang,
        }),
      );
      const strictErr = (strictRes?.state as Record<string, unknown> | undefined)?.errorMsg;
      if (typeof strictErr === "string" && strictErr) {
        errorInfo = {
          code: "invalid_response",
          message: "Contrato estricto falló en /api/chapters/solo-leveling-arise-cap-180 (pages faltante)",
          userMessage: strictErr,
        };
      }
    }

    const rawTree = await plugin.screen(
      screenMod.fakeScreenContext({
        device: opts.device,
        lang: opts.lang,
        route: { name: routeName, params: {} },
        state: screenState,
      }),
    );

    checkedTree = screenMod.checkScreenTree(rawTree, opts.lang, undefined, {
      apiVersion: effectiveApi,
    });
    if (checkedTree.tree) {
      nodeCount = screenMod.countNodes(checkedTree.tree);
    }
  } finally {
    (globalThis as Record<string, unknown>).kino = prevKino;
  }

  const secretExposed =
    opts.cookieHeader.trim().length > 4 &&
    capturedLines.some((l) => l.includes(opts.cookieHeader.trim()));

  const httpTraces: HttpTraceEntry[] = rawTraces.map((r) => ({
    url: r.url,
    method: r.method,
    attempt: r.attempt,
    cookieMasked: maskCookieHeader(r.headers.Cookie || r.headers.cookie),
    userAgent: r.headers["User-Agent"] || r.headers["user-agent"] || "",
    referer: r.headers.Referer || r.headers.referer || "",
  }));

  return {
    manifestSummary: {
      id: String(manifest.id || "lectoronlinetmo"),
      name: String(manifest.name || "LectorOnlineTMO"),
      version: String(manifest.version || "1.0.0"),
      apiVersion: Number(manifest.apiVersion || 14),
      effectiveApiVersion: effectiveApi,
      catalogOnly: Boolean(manifest.catalogOnly),
      hosts: Array.isArray(manifest.hosts) ? manifest.hosts : [],
      capabilities: Array.isArray(manifest.capabilities) ? manifest.capabilities : [],
      bundleBytes: pluginStat.size,
      bundleInSync,
      manifestValid: manifestValidation.ok,
    },
    simulation: {
      scenario: opts.scenario,
      device: opts.device,
      lang: opts.lang,
      view: opts.view,
      routeName,
      nodeCount,
      maxNodes: 600,
      dropped: checkedTree.dropped,
      errorInfo,
      secretExposed,
      logs: capturedLines.map(parseLogLine),
      httpTraces,
      tree: checkedTree.tree,
      statePreview: {
        cfRequired: Boolean(screenState.cfRequired),
        errorMsg: typeof screenState.errorMsg === "string" ? screenState.errorMsg : "",
        tab: String(screenState.tab || "explore"),
      },
    },
  };
}
