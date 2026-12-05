/**
 * Exportaciones estándar del contrato de catálogo de Kino:
 * home, search, browse, episodes, details, resolve (catalogOnly),
 * validateSettings, settingsStatus, action.
 */

import {
  getConfiguredCatalogLang,
  isAdultEnabled,
  MangaOrder,
  mapGenreToKino,
  normalizeMediaUrl,
  sanitizeKinoId,
  tmoClient,
} from "../api/tmoClient";
import { isEnglishLang, normalizeError, pickMessage } from "../core/errors";
import { logger } from "../core/logger";
import {
  BASE_URL,
  getCfLastStatus,
  getConfiguredVisualBrowserUserAgent,
  hasConfiguredCookies,
  markCfStatus,
  withExportMiddleware,
} from "../core/middleware";
import { MangaListItem } from "../types/api";

function toKinoMangaItem(m: MangaListItem): KinoItem {
  const poster = normalizeMediaUrl(m.cover, true);
  const yearMatch = m.last_updated ? Number(String(m.last_updated).slice(0, 4)) : undefined;
  return {
    id: sanitizeKinoId(m.slug),
    ref: m.slug,
    title: m.title,
    kind: "movie", // catalogOnly: abre la pantalla del plugin mediante `open: { screen }`
    ...(poster ? { poster } : {}),
    ...(m.synopsis ? { overview: m.synopsis.slice(0, 800) } : {}),
    ...(yearMatch && yearMatch > 1950 && yearMatch < 2100 ? { year: yearMatch } : {}),
    ...(typeof m.score === "number" && m.score > 0 ? { rating: Math.min(10, m.score) } : {}),
    genres: ["anime"],
    lang: m.lang || "es",
    badges: [m.type || "Manga", `${m.total_chapters || 0} caps`].slice(0, 3),
    ...(m.adult ? { adult: true } : {}),
    open: { screen: { args: { open: m.slug } } },
  };
}

export const home = withExportMiddleware("home", async () => {
  const lang = getConfiguredCatalogLang();
  const showAdult = isAdultEnabled();
  const en = isEnglishLang();
  const rows: KinoRow[] = [];

  // Fila propia "Seguir leyendo" desde kino.progress (Kino no dibuja ninguna propia)
  if (typeof kino !== "undefined" && kino.progress && typeof kino.progress.list === "function") {
    try {
      const reading = (await kino.progress.list({ limit: 15 })).filter((e) => !e.done);
      if (reading.length > 0) {
        rows.push({
          id: "seguir-leyendo",
          title: en ? "Continue reading" : "Seguir leyendo",
          genre: "anime",
          items: reading.map((e) => ({
            id: sanitizeKinoId(e.id),
            ref: e.id,
            title: e.title || e.id,
            kind: "movie",
            ...(e.poster ? { poster: e.poster } : {}),
            ...(e.label ? { badges: [en && e.labelEn ? e.labelEn : e.label] } : {}),
            open: { screen: { args: { open: e.id } } },
          })),
        });
      }
    } catch {
      /* noop */
    }
  }

  const [todayRes, weekRes, freshRes] = await Promise.allSettled([
    tmoClient.getMangas({ order: "views_today", lang, perPage: 12 }),
    tmoClient.getMangas({ order: "views_week", lang, perPage: 12 }),
    tmoClient.getMangas({ order: "new", lang, perPage: 12 }),
  ]);

  const filterList = (list: MangaListItem[]) =>
    list.filter((m) => showAdult || !m.adult).map(toKinoMangaItem);

  if (todayRes.status === "fulfilled") {
    const todayItems = filterList(todayRes.value.data || []);
    if (todayItems.length > 0) {
      rows.push({
        id: "tmo-tendencias",
        title: en ? "Trending today" : "Tendencias hoy",
        ref: "order:views_today",
        genre: "anime",
        items: todayItems,
      });
    }
  }

  if (weekRes.status === "fulfilled") {
    const weekItems = filterList(weekRes.value.data || []);
    if (weekItems.length > 0) {
      rows.push({
        id: "tmo-semana",
        title: en ? "Popular this week" : "Populares esta semana",
        ref: "order:views_week",
        genre: "anime",
        items: weekItems,
      });
    }
  }

  if (freshRes.status === "fulfilled") {
    const newItems = filterList(freshRes.value.data || []);
    if (newItems.length > 0) {
      rows.push({
        id: "tmo-nuevos",
        title: en ? "New releases" : "Nuevos lanzamientos",
        ref: "order:new",
        genre: "anime",
        items: newItems,
      });
    }
  }

  if (
    todayRes.status === "rejected" &&
    weekRes.status === "rejected" &&
    freshRes.status === "rejected"
  ) {
    const firstErr = normalizeError(todayRes.reason);
    logger.warn("home", "home", "home_graceful_fallback", {
      code: firstErr.code,
      cloudflare: Boolean(firstErr.isCloudflare),
    });
  }

  return rows;
});

export const search = withExportMiddleware(
  "search",
  async (_requestId: string, query: KinoSearchQuery) => {
    const q = String(query?.q || "").trim();
    if (!q) return [];
    const page = query?.cursor ? Math.max(1, Number(query.cursor) || 1) : 1;
    const lang = getConfiguredCatalogLang();
    const showAdult = isAdultEnabled();

    const resp = await tmoClient.getMangas({
      order: "date",
      search: q,
      lang,
      page,
      perPage: 20,
    });

    let rawList = resp.data || [];
    if (page === 1 && rawList.length === 0) {
      try {
        const quick = await tmoClient.quickSearch({ q, lang });
        rawList = quick.data || [];
      } catch {
        /* mantener resultado vacío si /api/search falla opcionalmente */
      }
    }

    const items = rawList
      .filter((m) => showAdult || !m.adult)
      .map(toKinoMangaItem);

    const hasNext = (resp.meta?.current_page || 1) < (resp.meta?.last_page || 1);
    return {
      items,
      ...(hasNext ? { next: String(page + 1) } : {}),
    };
  },
);

export const browse = withExportMiddleware(
  "browse",
  async (_requestId: string, ref: string, cursor: string | null) => {
    const page = cursor ? Math.max(1, Number(cursor) || 1) : 1;
    const lang = getConfiguredCatalogLang();
    const showAdult = isAdultEnabled();
    const rawRef = String(ref || "").trim();

    const isGenreRef = rawRef.startsWith("genre:");
    const genrePart = isGenreRef ? rawRef.slice(6).trim() : undefined;
    const orderPart: MangaOrder = rawRef.startsWith("order:")
      ? ((rawRef.slice(6).trim() as MangaOrder) || "views_today")
      : "views_today";

    const resp = await tmoClient.getMangas({
      order: orderPart,
      ...(genrePart ? { genre: genrePart } : {}),
      lang,
      page,
      perPage: 24,
    });

    const items = (resp.data || [])
      .filter((m) => showAdult || !m.adult)
      .map(toKinoMangaItem);

    const hasNext = (resp.meta?.current_page || 1) < (resp.meta?.last_page || 1);
    return {
      items,
      ...(hasNext ? { next: String(page + 1) } : {}),
    };
  },
);

export const episodes = withExportMiddleware(
  "episodes",
  async (_requestId: string, ref: string) => {
    const detail = await tmoClient.getMangaDetail(ref);
    const chapters = detail.data?.chapters || [];
    return {
      seasons: [
        {
          number: 1,
          name: isEnglishLang() ? "Chapters" : "Capítulos",
          episodes: chapters.map((ch, idx) => ({
            number: Number(ch.number) || idx + 1,
            title: ch.title || `Capítulo ${ch.number}`,
            ref: ch.slug,
            airDate: ch.published_at ? ch.published_at.slice(0, 10) : undefined,
          })),
        },
      ],
    };
  },
);

export const details = withExportMiddleware(
  "details",
  async (_requestId: string, ref: string) => {
    const detail = await tmoClient.getMangaDetail(ref);
    const d = detail.data;
    if (!d) return null;
    const poster = normalizeMediaUrl(d.cover, true);
    const genres = (d.genres || []).slice(0, 5).map((g) => mapGenreToKino(g.slug || g.name));
    return {
      title: d.title,
      ...(d.title_en ? { originalTitle: d.title_en } : {}),
      ...(d.synopsis ? { overview: d.synopsis.slice(0, 1500) } : {}),
      ...(poster ? { poster } : {}),
      ...(d.release_year ? { year: d.release_year } : {}),
      ...(typeof d.score === "number" && d.score > 0 ? { rating: Math.min(10, d.score) } : {}),
      ...(genres.length > 0 ? { genres } : {}),
    };
  },
);

export const resolve = withExportMiddleware("resolve", async () => {
  // catalogOnly: true — la lectura se realiza dentro de la pantalla del plugin
  const msg = pickMessage(
    "Abre este título en la pantalla de LectorOnlineTMO para leer los capítulos.",
    "Open this title in the LectorOnlineTMO screen to read chapters.",
  );
  if (typeof kino !== "undefined" && typeof kino.error === "function") {
    throw kino.error("not_found", "catalogOnly", { userMessage: msg });
  }
  throw new Error(msg);
});

export const validateSettings = withExportMiddleware(
  "validateSettings",
  async (
    _requestId: string,
    values: Record<string, string | boolean | Array<Record<string, string>>>,
  ) => {
    const ua = typeof values?.userAgent === "string" ? values.userAgent.trim() : "";
    if (ua && (ua.length < 8 || /[\r\n]/.test(ua))) {
      return {
        userAgent: pickMessage(
          "Escribe un User-Agent válido sin saltos de línea.",
          "Enter a valid User-Agent without line breaks.",
        ),
      };
    }
    return null;
  },
);

export const settingsStatus = withExportMiddleware("settingsStatus", async () => {
  const en = isEnglishLang();
  const hasCookies = hasConfiguredCookies();
  const lastStatus = getCfLastStatus();

  let statusText: string;
  if (!hasCookies) {
    statusText = en
      ? "No saved cookies (direct access)"
      : "Sin cookies guardadas (acceso directo)";
  } else if (lastStatus === "cf_blocked") {
    statusText = en
      ? "Saved cookies need a new verification (Cloudflare blocked)"
      : "Cookies guardadas requieren nueva verificación (Cloudflare bloqueó)";
  } else {
    statusText = en
      ? "Session cookies saved (ready for Cloudflare)"
      : "Cookies de sesión guardadas (listo para Cloudflare)";
  }

  return {
    status: statusText,
    hide: ["cookieHeader2", "cookieHeader3"],
  };
});

export const action = withExportMiddleware(
  "action",
  async (requestId: string, key: string) => {
    const en = isEnglishLang();
    if (key === "linkCf") {
      if (typeof kino === "undefined" || !kino.visualBrowser?.available) {
        return {
          message: en
            ? "This device cannot open the visual browser. Paste your cookies below."
            : "Este aparato no puede abrir el navegador visual. Pega las cookies abajo.",
        };
      }
      const chosenUa = getConfiguredVisualBrowserUserAgent();
      const r = await kino.visualBrowser.open({
        url: BASE_URL + "/",
        title: "LectorOnlineTMO",
        collect: {
          cookies: ["cf_clearance", "__cf_bm", "cf_chl_rc_m", "XSRF-TOKEN", "lectortmo_session"],
          storeAs: {
            setting: "cookieHeader",
            spill: ["cookieHeader2", "cookieHeader3"],
            format: "header",
          },
        },
        userAgent: chosenUa,
        timeoutMs: 300000,
      });
      logger.info(requestId, "action:linkCf", "visual_browser_done", {
        status: r.status,
        stored: Boolean(r.stored),
        count: r.storedNames?.length || 0,
      });

      if (r.status === "closed") {
        return {
          message: en
            ? "Window closed before tapping Done. Open again, wait for the page to load and tap Done."
            : "Ventana cerrada sin pulsar Listo. Abre de nuevo, espera que cargue el sitio y pulsa Listo.",
        };
      }
      if (r.status === "timeout") {
        return {
          message: en
            ? "Verification timed out. Try again and tap Done once the homepage loads."
            : "Se agotó el tiempo de espera. Intenta de nuevo y pulsa Listo cuando cargue la portada.",
        };
      }
      if (!r.stored) {
        return {
          message: en
            ? "No cookies were captured on this visit. Wait for the page to finish loading before tapping Done."
            : "No se detectaron cookies en esta visita. Espera a que cargue completamente la portada antes de pulsar Listo.",
        };
      }

      if (r.userAgent && typeof kino.storage?.set === "function") {
        kino.storage.set("cf_user_agent", r.userAgent);
      }
      markCfStatus("clear");
      try {
        kino.cookies?.clear?.();
      } catch {
        /* noop */
      }
      return {
        message: en ? "Access verified and cookies saved." : "Acceso verificado y cookies guardadas.",
        refresh: true,
      };
    }

    if (key === "clearSession") {
      try {
        kino.storage?.remove("cf_cookie_header");
        kino.storage?.remove("cf_user_agent");
        markCfStatus("clear");
        kino.cookies?.clear?.();
      } catch {
        /* noop */
      }
      logger.info(requestId, "action:clearSession", "session_cleared");
      return {
        message: en ? "Saved cookies cleared." : "Cookies guardadas borradas.",
        clearSettings: ["cookieHeader", "cookieHeader2", "cookieHeader3", "userAgent"],
        refresh: true,
      };
    }

    return null;
  },
);
