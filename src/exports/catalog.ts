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
import { isEnglishLang, pickMessage } from "../core/errors";
import { logger } from "../core/logger";
import { BASE_URL, withExportMiddleware } from "../core/middleware";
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

  const [today, week, fresh] = await Promise.all([
    tmoClient.getMangas({ order: "views_today", lang, perPage: 12 }),
    tmoClient.getMangas({ order: "views_week", lang, perPage: 12 }),
    tmoClient.getMangas({ order: "new", lang, perPage: 12 }),
  ]);

  const filterList = (list: MangaListItem[]) =>
    list.filter((m) => showAdult || !m.adult).map(toKinoMangaItem);

  const todayItems = filterList(today.data || []);
  if (todayItems.length > 0) {
    rows.push({
      id: "tmo-tendencias",
      title: en ? "Trending today" : "Tendencias hoy",
      ref: "order:views_today",
      genre: "anime",
      items: todayItems,
    });
  }

  const weekItems = filterList(week.data || []);
  if (weekItems.length > 0) {
    rows.push({
      id: "tmo-semana",
      title: en ? "Popular this week" : "Populares esta semana",
      ref: "order:views_week",
      genre: "anime",
      items: weekItems,
    });
  }

  const newItems = filterList(fresh.data || []);
  if (newItems.length > 0) {
    rows.push({
      id: "tmo-nuevos",
      title: en ? "New releases" : "Nuevos lanzamientos",
      ref: "order:new",
      genre: "anime",
      items: newItems,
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

    const orderPart = String(ref || "").startsWith("order:")
      ? (ref.slice(6) as MangaOrder)
      : "views_today";

    const resp = await tmoClient.getMangas({
      order: orderPart,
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
  const hasCfgCookie =
    typeof kino !== "undefined" &&
    typeof kino.config?.get("cookieHeader") === "string" &&
    String(kino.config.get("cookieHeader")).trim().length > 0;
  const hasStoredCookie =
    typeof kino !== "undefined" &&
    typeof kino.storage?.get("cf_cookie_header") === "string" &&
    String(kino.storage.get("cf_cookie_header")).trim().length > 0;

  return {
    status:
      hasCfgCookie || hasStoredCookie
        ? en
          ? "Session cookies saved (ready for Cloudflare)"
          : "Cookies de sesión guardadas (listo para Cloudflare)"
        : en
          ? "No saved cookies (direct access)"
          : "Sin cookies guardadas (acceso directo)",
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
      const r = await kino.visualBrowser.open({
        url: BASE_URL + "/",
        title: "LectorOnlineTMO",
        doneWhen: { cookies: ["cf_clearance"] },
        collect: {
          cookies: ["cf_clearance"],
          storeAs: { setting: "cookieHeader", format: "header" },
        },
        userAgent: "browser",
        timeoutMs: 180000,
      });
      if (r.userAgent && kino.storage) {
        kino.storage.set("cf_user_agent", r.userAgent);
      }
      logger.info(requestId, "action:linkCf", "visual_browser_done", {
        status: r.status,
        stored: Boolean(r.stored),
      });
      if (r.status !== "done" || !r.stored) {
        return {
          message: en ? "Verification was not completed." : "No se completó la verificación.",
        };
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
      } catch {
        /* noop */
      }
      logger.info(requestId, "action:clearSession", "session_cleared");
      return {
        message: en ? "Saved cookies cleared." : "Cookies guardadas borradas.",
        clearSettings: ["cookieHeader", "userAgent"],
        refresh: true,
      };
    }

    return null;
  },
);
