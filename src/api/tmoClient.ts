/**
 * Cliente API de producción para LectorOnlineTMO (https://lectortmo.online).
 * Consolida todos los endpoints observados en el sitio y los ejecuta a través
 * del middleware centralizado.
 */

import { BASE_URL, executeWithMiddleware } from "../core/middleware";
import {
  ChapterCommentsResponse,
  ChapterDetailResponse,
  ChapterReportResponse,
  CommentsHighlightsResponse,
  GenreApiItem,
  GroupDetailResponse,
  GroupsResponse,
  LatestChaptersResponse,
  ListStatsResponse,
  MangaDetailResponse,
  MangaIndexResponse,
  MangaListItem,
  MangaListResponse,
  NotificationsResponse,
  RankingResponse,
  ReactionsResponse,
  ReadChaptersResponse,
  ReviewsResponse,
  SearchResponse,
  SHAPE_CHAPTER_COMMENTS,
  SHAPE_CHAPTER_DETAIL,
  SHAPE_COMMENTS_HIGHLIGHTS,
  SHAPE_GENRES,
  SHAPE_GROUP_DETAIL,
  SHAPE_GROUPS,
  SHAPE_LATEST_CHAPTERS,
  SHAPE_MANGA_DETAIL,
  SHAPE_MANGA_INDEX,
  SHAPE_MANGA_LIST,
  SHAPE_NOTIFICATIONS,
  SHAPE_RANKING,
  SHAPE_SEARCH_LIST,
  SHAPE_UPLOADERS_RANKING,
  UploadersRankingResponse,
} from "../types/api";

export type MangaOrder =
  | "views_today"
  | "views_week"
  | "views_month"
  | "new"
  | "views"
  | "date";

export type LatestChapterType = "all" | "manhwa" | "manga" | "manhua" | "novela";

export interface GetMangasParams {
  order?: MangaOrder;
  genre?: string;
  lang?: string;
  page?: number;
  perPage?: number;
  search?: string;
}

export interface GenreOption {
  slug: string;
  labelEs: string;
  labelEn: string;
  kinoId: string;
  count?: number;
}

export const TMO_GENRES: GenreOption[] = [
  { slug: "", labelEs: "Todos los géneros", labelEn: "All genres", kinoId: "anime" },
  { slug: "accion", labelEs: "Acción", labelEn: "Action", kinoId: "accion" },
  { slug: "aventura", labelEs: "Aventura", labelEn: "Adventure", kinoId: "aventura" },
  { slug: "comedia", labelEs: "Comedia", labelEn: "Comedy", kinoId: "comedia" },
  { slug: "drama", labelEs: "Drama", labelEn: "Drama", kinoId: "drama" },
  { slug: "fantasia", labelEs: "Fantasía", labelEn: "Fantasy", kinoId: "fantasia" },
  { slug: "romance", labelEs: "Romance", labelEn: "Romance", kinoId: "romance" },
  { slug: "misterio", labelEs: "Misterio", labelEn: "Mystery", kinoId: "misterio" },
  { slug: "terror", labelEs: "Terror", labelEn: "Horror", kinoId: "terror" },
  { slug: "ciencia-ficcion", labelEs: "Ciencia ficción", labelEn: "Sci-Fi", kinoId: "ciencia-ficcion" },
  { slug: "isekai", labelEs: "Isekai", labelEn: "Isekai", kinoId: "isekai" },
  { slug: "shonen", labelEs: "Shonen", labelEn: "Shonen", kinoId: "shonen" },
  { slug: "shoujo", labelEs: "Shoujo", labelEn: "Shoujo", kinoId: "shoujo" },
  { slug: "seinen", labelEs: "Seinen", labelEn: "Seinen", kinoId: "seinen" },
  { slug: "josei", labelEs: "Josei", labelEn: "Josei", kinoId: "josei" },
  { slug: "slice-of-life", labelEs: "Recuentos de la vida", labelEn: "Slice of life", kinoId: "slice-of-life" },
];

const GENRE_MAP: Record<string, string> = {
  action: "accion",
  accion: "accion",
  adventure: "aventura",
  aventura: "aventura",
  comedy: "comedia",
  comedia: "comedia",
  drama: "drama",
  "en-drama": "drama",
  fantasy: "fantasia",
  fantasia: "fantasia",
  romance: "romance",
  "en-romance": "romance",
  mystery: "misterio",
  misterio: "misterio",
  horror: "terror",
  terror: "terror",
  "sci-fi": "ciencia-ficcion",
  "ciencia-ficcion": "ciencia-ficcion",
  thriller: "suspenso",
  suspenso: "suspenso",
  crime: "crimen",
  crimen: "crimen",
  isekai: "isekai",
  shonen: "shonen",
  shounen: "shonen",
  shoujo: "shoujo",
  seinen: "seinen",
  josei: "josei",
  school: "escolar",
  escolar: "escolar",
  mecha: "mecha",
  "slice-of-life": "slice-of-life",
  "slice of life": "slice-of-life",
};

const GENRE_CACHE_TTL_MS = 5 * 60 * 1000;
const genreCache: Record<string, { fetchedAt: number; items: GenreOption[] }> = {};

export function mapGenreToKino(slugOrName: string): string {
  const norm = String(slugOrName || "")
    .toLowerCase()
    .replace(/^(en|es)-/, "")
    .trim();
  return GENRE_MAP[norm] || "anime";
}

export function sanitizeKinoId(raw: string): string {
  const cleaned = String(raw || "")
    .replace(/[^A-Za-z0-9._~-]/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-|-$/g, "");
  return (cleaned || "tmo-item").slice(0, 128);
}

export function normalizeMediaUrl(
  rawUrl: string | null | undefined,
  allowHttp = true,
): string | undefined {
  if (!rawUrl || typeof rawUrl !== "string") return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith("https://")) return trimmed.slice(0, 2048);
  if (trimmed.startsWith("http://")) {
    return allowHttp ? trimmed.slice(0, 2048) : undefined;
  }
  if (trimmed.startsWith("//")) {
    return ("https:" + trimmed).slice(0, 2048);
  }
  if (trimmed.startsWith("/")) {
    return (BASE_URL + trimmed).slice(0, 2048);
  }
  return (BASE_URL + "/" + trimmed).slice(0, 2048);
}

/**
 * Valida que una URL externa cumpla estrictamente con ScreenUrl.read (`https://`, host público con punto).
 */
export function isValidPublicHttpsUrl(rawUrl: string | null | undefined): string | undefined {
  if (!rawUrl || typeof rawUrl !== "string") return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 2048) return undefined;
  if (!/^[\x21-\x7E]+$/.test(trimmed)) return undefined;
  if (trimmed.slice(0, 8).toLowerCase() !== "https://") return undefined;
  if (/%(?![0-9A-Fa-f]{2})/.test(trimmed) || trimmed.split("#").length > 2) return undefined;
  const rest = trimmed.slice(8);
  const cut = rest.search(/[/?#]/);
  const authority = rest.slice(0, cut < 0 ? rest.length : cut);
  const tail = cut < 0 ? "" : rest.slice(cut);
  if (!authority || authority.includes("@")) return undefined;
  const colon = authority.indexOf(":");
  if (colon >= 0) {
    const port = authority.slice(colon + 1);
    if (!/^[0-9]*$/.test(port)) return undefined;
    if (port !== "" && port.replace(/^0+/, "") !== "443") return undefined;
  }
  const host = (colon >= 0 ? authority.slice(0, colon) : authority).toLowerCase();
  if (!host || host.length > 253) return undefined;
  const labels = host.split(".");
  if (
    labels.length < 2 ||
    !labels.every((l) => /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/.test(l)) ||
    !/^[a-z]/.test(labels[labels.length - 1])
  ) {
    return undefined;
  }
  if (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host.endsWith(".arpa")
  ) {
    return undefined;
  }
  const path = tail === "" || tail[0] !== "/" ? `/${tail}` : tail;
  return `https://${host}${path}`;
}

export function getConfiguredCatalogLang(): string {
  try {
    if (typeof kino !== "undefined" && kino.config) {
      const val = kino.config.get("lang");
      if (val === "es" || val === "en" || val === "all") return val;
    }
    if (typeof kino !== "undefined" && kino.lang === "en-US") return "en";
  } catch {
    /* noop */
  }
  return "es";
}

export function isAdultEnabled(): boolean {
  try {
    if (typeof kino !== "undefined" && kino.config) {
      return kino.config.get("showAdult") === true;
    }
  } catch {
    /* noop */
  }
  return false;
}

export const tmoClient = {
  /** GET /api/mangas — listado, ordenamiento, filtro por género y búsqueda paginada (`q`). */
  async getMangas(params: GetMangasParams = {}): Promise<MangaListResponse> {
    const qs = new URLSearchParams();
    const lang = params.lang ?? getConfiguredCatalogLang();
    if (lang && lang !== "all") qs.set("lang", lang);

    if (params.order) {
      qs.set("order", params.order);
    } else if (params.search && params.search.trim()) {
      qs.set("order", "date");
    }

    if (params.genre) {
      const raw = params.genre.trim();
      const isAlreadyPrefixedOrGlobal =
        raw === "18" || raw.startsWith("en-") || raw.startsWith("es-");
      const g =
        lang === "en" && !isAlreadyPrefixedOrGlobal ? `en-${raw}` : raw;
      qs.set("genre", g);
    }

    qs.set("per_page", String(params.perPage ?? 12));
    if (params.page && params.page > 1) qs.set("page", String(params.page));
    if (params.search && params.search.trim()) {
      qs.set("q", params.search.trim());
    }

    return executeWithMiddleware<MangaListResponse>({
      operation: "tmo.getMangas",
      method: "GET",
      path: `/api/mangas?${qs.toString()}`,
      shape: SHAPE_MANGA_LIST,
      softValidation: true,
      timeoutMs: 9000,
      maxRetries: 1,
    });
  },

  /** GET /api/search — búsqueda rápida directa por título/texto. */
  async quickSearch(params: { q: string; lang?: string }): Promise<SearchResponse> {
    const qs = new URLSearchParams();
    const lang = params.lang ?? getConfiguredCatalogLang();
    if (lang && lang !== "all") qs.set("lang", lang);
    qs.set("q", params.q.trim());

    return executeWithMiddleware<SearchResponse>({
      operation: "tmo.quickSearch",
      method: "GET",
      path: `/api/search?${qs.toString()}`,
      shape: SHAPE_SEARCH_LIST,
      softValidation: true,
      timeoutMs: 7500,
      maxRetries: 1,
    });
  },

  /** GET /api/mangas-index — directorio alfabético A–Z (#, A–Z). */
  async getMangaIndex(
    letter = "A",
    langParam?: string,
  ): Promise<MangaIndexResponse> {
    const qs = new URLSearchParams();
    qs.set("letter", String(letter || "A").slice(0, 2));
    const lang = langParam ?? getConfiguredCatalogLang();
    if (lang && lang !== "all") qs.set("lang", lang);

    return executeWithMiddleware<MangaIndexResponse>({
      operation: "tmo.getMangaIndex",
      method: "GET",
      path: `/api/mangas-index?${qs.toString()}`,
      shape: SHAPE_MANGA_INDEX,
      softValidation: true,
      timeoutMs: 8000,
      maxRetries: 1,
    });
  },

  /** GET /api/genres — lista dinámica de géneros con conteo real y caché en memoria. */
  async getGenres(langParam?: string): Promise<GenreOption[]> {
    const resolvedLang = langParam && langParam !== "all" ? langParam : "es";
    const showAdult = isAdultEnabled();
    const cacheKey = `${resolvedLang}:${showAdult ? "18" : "safe"}`;
    const cached = genreCache[cacheKey];
    if (cached && Date.now() - cached.fetchedAt < GENRE_CACHE_TTL_MS) {
      return cached.items;
    }

    const fallback = TMO_GENRES.filter((g) => showAdult || g.slug !== "18");
    try {
      const raw = await executeWithMiddleware<GenreApiItem[]>({
        operation: "tmo.getGenres",
        method: "GET",
        path: `/api/genres?lang=${encodeURIComponent(resolvedLang)}`,
        shape: SHAPE_GENRES,
        softValidation: true,
        timeoutMs: 6000,
        maxRetries: 0,
      });

      if (!Array.isArray(raw) || raw.length === 0) return fallback;

      const bySlug = new Map<string, GenreOption>();
      for (const preset of TMO_GENRES) {
        if (preset.slug) bySlug.set(preset.slug, preset);
      }

      const mapped: GenreOption[] = [TMO_GENRES[0]];
      const seen = new Set<string>([""]);
      for (const item of raw) {
        const slug = String(item.slug || "").trim();
        if (!slug || seen.has(slug)) continue;
        if (!showAdult && slug === "18") continue;
        seen.add(slug);
        const known = bySlug.get(slug.replace(/^(en|es)-/, ""));
        mapped.push({
          slug,
          labelEs: known?.labelEs || item.name || slug,
          labelEn: known?.labelEn || item.name || slug,
          kinoId: mapGenreToKino(slug),
          count: typeof item.count === "number" ? item.count : undefined,
        });
      }

      genreCache[cacheKey] = { fetchedAt: Date.now(), items: mapped };
      return mapped;
    } catch {
      return fallback;
    }
  },

  /** GET /api/chapters/latest — capítulos publicados recientemente con filtro por tipo. */
  async getLatestChapters(params: {
    lang?: string;
    type?: LatestChapterType | string;
    page?: number;
    perPage?: number;
  } = {}): Promise<LatestChaptersResponse> {
    const qs = new URLSearchParams();
    const lang = params.lang ?? getConfiguredCatalogLang();
    if (lang && lang !== "all") qs.set("lang", lang);
    qs.set("type", params.type ?? "all");
    qs.set("page", String(params.page ?? 1));
    qs.set("per_page", String(params.perPage ?? 24));

    return executeWithMiddleware<LatestChaptersResponse>({
      operation: "tmo.getLatestChapters",
      method: "GET",
      path: `/api/chapters/latest?${qs.toString()}`,
      shape: SHAPE_LATEST_CHAPTERS,
      softValidation: true,
      timeoutMs: 9000,
      maxRetries: 1,
    });
  },

  /** GET /api/mangas/{slug} — ficha completa y lista de capítulos. */
  async getMangaDetail(slug: string): Promise<MangaDetailResponse> {
    return executeWithMiddleware<MangaDetailResponse>({
      operation: "tmo.getMangaDetail",
      method: "GET",
      path: `/api/mangas/${encodeURIComponent(slug)}`,
      shape: SHAPE_MANGA_DETAIL,
      softValidation: true,
      timeoutMs: 10000,
      maxRetries: 1,
    });
  },

  /** GET /api/mangas?genre={slug}&per_page=14 — títulos relacionados por género (opcional). */
  async getRelatedMangas(
    genreSlug: string,
    langParam?: string,
  ): Promise<MangaListItem[]> {
    if (!genreSlug || !genreSlug.trim()) return [];
    try {
      const resp = await tmoClient.getMangas({
        genre: genreSlug.trim(),
        lang: langParam,
        perPage: 12,
        page: 1,
      });
      return Array.isArray(resp.data) ? resp.data : [];
    } catch {
      return [];
    }
  },

  /** GET /api/chapters/{chapterSlug} — páginas/texto e información de navegación del capítulo. */
  async getChapterDetail(chapterSlug: string): Promise<ChapterDetailResponse> {
    return executeWithMiddleware<ChapterDetailResponse>({
      operation: "tmo.getChapterDetail",
      method: "GET",
      path: `/api/chapters/${encodeURIComponent(chapterSlug)}`,
      shape: SHAPE_CHAPTER_DETAIL,
      softValidation: false,
      timeoutMs: 11000,
      maxRetries: 1,
    });
  },

  /** GET /api/groups — grupos de scanlation activos. */
  async getGroups(): Promise<GroupsResponse> {
    return executeWithMiddleware<GroupsResponse>({
      operation: "tmo.getGroups",
      method: "GET",
      path: "/api/groups",
      shape: SHAPE_GROUPS,
      softValidation: true,
      timeoutMs: 8000,
      maxRetries: 1,
    });
  },

  /** GET /api/groups/{slug} — ficha detallada de grupo, miembros y proyectos. */
  async getGroupDetail(slug: string): Promise<GroupDetailResponse> {
    return executeWithMiddleware<GroupDetailResponse>({
      operation: "tmo.getGroupDetail",
      method: "GET",
      path: `/api/groups/${encodeURIComponent(slug)}`,
      shape: SHAPE_GROUP_DETAIL,
      softValidation: true,
      timeoutMs: 8000,
      maxRetries: 1,
    });
  },

  /** GET /api/ranking — clasificación de lectores por nivel y XP. */
  async getRanking(): Promise<RankingResponse> {
    return executeWithMiddleware<RankingResponse>({
      operation: "tmo.getRanking",
      method: "GET",
      path: "/api/ranking",
      shape: SHAPE_RANKING,
      softValidation: true,
      timeoutMs: 8000,
      maxRetries: 1,
    });
  },

  /** GET /api/ranking/uploaders — clasificación de uploaders y grupos (opcional). */
  async getUploadersRanking(): Promise<UploadersRankingResponse | null> {
    try {
      return await executeWithMiddleware<UploadersRankingResponse>({
        operation: "tmo.getUploadersRanking",
        method: "GET",
        path: "/api/ranking/uploaders",
        shape: SHAPE_UPLOADERS_RANKING,
        softValidation: true,
        timeoutMs: 7000,
        maxRetries: 0,
      });
    } catch {
      return null;
    }
  },

  /** GET /api/comments/highlights — comentarios destacados de la comunidad (opcional). */
  async getCommentHighlights(params: {
    tab?: string;
    limit?: number;
    lang?: string;
  } = {}): Promise<CommentsHighlightsResponse | null> {
    try {
      const qs = new URLSearchParams();
      qs.set("tab", params.tab ?? "top");
      qs.set("limit", String(params.limit ?? 6));
      const lang = params.lang ?? getConfiguredCatalogLang();
      if (lang && lang !== "all") qs.set("lang", lang);

      return await executeWithMiddleware<CommentsHighlightsResponse>({
        operation: "tmo.getCommentHighlights",
        method: "GET",
        path: `/api/comments/highlights?${qs.toString()}`,
        shape: SHAPE_COMMENTS_HIGHLIGHTS,
        softValidation: true,
        timeoutMs: 6000,
        maxRetries: 0,
      });
    } catch {
      return null;
    }
  },

  /** GET /api/notifications — novedades de capítulos recién publicados (opcional). */
  async getNotifications(): Promise<NotificationsResponse | null> {
    try {
      return await executeWithMiddleware<NotificationsResponse>({
        operation: "tmo.getNotifications",
        method: "GET",
        path: "/api/notifications",
        shape: SHAPE_NOTIFICATIONS,
        softValidation: true,
        timeoutMs: 6000,
        maxRetries: 0,
      });
    } catch {
      return null;
    }
  },

  /** GET /api/mangas/{slug}/comments — comentarios de una serie (opcional). */
  async getMangaComments(slug: string): Promise<ChapterCommentsResponse | null> {
    try {
      return await executeWithMiddleware<ChapterCommentsResponse>({
        operation: "tmo.getMangaComments",
        method: "GET",
        path: `/api/mangas/${encodeURIComponent(slug)}/comments`,
        shape: SHAPE_CHAPTER_COMMENTS,
        softValidation: true,
        timeoutMs: 5000,
        maxRetries: 0,
      });
    } catch {
      return null;
    }
  },

  /** GET /api/chapters/{slug}/comments — comentarios de un capítulo (opcional). */
  async getChapterComments(chapterSlug: string): Promise<ChapterCommentsResponse | null> {
    try {
      return await executeWithMiddleware<ChapterCommentsResponse>({
        operation: "tmo.getChapterComments",
        method: "GET",
        path: `/api/chapters/${encodeURIComponent(chapterSlug)}/comments`,
        shape: SHAPE_CHAPTER_COMMENTS,
        softValidation: true,
        timeoutMs: 5000,
        maxRetries: 0,
      });
    } catch {
      return null;
    }
  },

  /** GET /api/mangas/{slug}/reactions — reacciones de la comunidad (opcional). */
  async getMangaReactions(slug: string): Promise<ReactionsResponse | null> {
    try {
      return await executeWithMiddleware<ReactionsResponse>({
        operation: "tmo.getMangaReactions",
        method: "GET",
        path: `/api/mangas/${encodeURIComponent(slug)}/reactions`,
        shape: null,
        timeoutMs: 5000,
        maxRetries: 0,
      });
    } catch {
      return null;
    }
  },

  /** GET /api/mangas/{slug}/read-chapters — capítulos marcados como leídos (opcional). */
  async getMangaReadChapters(slug: string): Promise<ReadChaptersResponse | null> {
    try {
      return await executeWithMiddleware<ReadChaptersResponse>({
        operation: "tmo.getMangaReadChapters",
        method: "GET",
        path: `/api/mangas/${encodeURIComponent(slug)}/read-chapters`,
        shape: null,
        timeoutMs: 5000,
        maxRetries: 0,
      });
    } catch {
      return null;
    }
  },

  /** GET /api/mangas/{slug}/list-stats — estadísticas de listas (opcional). */
  async getMangaListStats(slug: string): Promise<ListStatsResponse | null> {
    try {
      return await executeWithMiddleware<ListStatsResponse>({
        operation: "tmo.getMangaListStats",
        method: "GET",
        path: `/api/mangas/${encodeURIComponent(slug)}/list-stats`,
        shape: null,
        timeoutMs: 5000,
        maxRetries: 0,
      });
    } catch {
      return null;
    }
  },

  /** GET /api/mangas/{slug}/reviews — reseñas del título (opcional). */
  async getMangaReviews(slug: string): Promise<ReviewsResponse | null> {
    try {
      return await executeWithMiddleware<ReviewsResponse>({
        operation: "tmo.getMangaReviews",
        method: "GET",
        path: `/api/mangas/${encodeURIComponent(slug)}/reviews`,
        shape: null,
        timeoutMs: 5000,
        maxRetries: 0,
      });
    } catch {
      return null;
    }
  },

  /** POST /api/chapter-reports/public — reporta un capítulo sin imágenes tras acción explícita del lector. */
  async reportBrokenChapter(
    chapterSlug: string,
    type = "images",
  ): Promise<ChapterReportResponse> {
    return executeWithMiddleware<ChapterReportResponse>({
      operation: "tmo.reportBrokenChapter",
      method: "POST",
      path: "/api/chapter-reports/public",
      shape: null,
      bodyJson: { chapter_slug: chapterSlug, type, auto: false },
      timeoutMs: 6000,
      maxRetries: 0,
    });
  },

  /** POST /api/views — registra vista (204 sin cuerpo, mejor esfuerzo no bloqueante). */
  async trackView(type: "manga" | "chapter", slug: string): Promise<void> {
    try {
      await executeWithMiddleware<null>({
        operation: "tmo.trackView",
        method: "POST",
        path: "/api/views",
        shape: null,
        bodyJson: { type, slug },
        timeoutMs: 4000,
        maxRetries: 0,
      });
    } catch {
      /* telemetría opcional de vista no debe interrumpir la lectura */
    }
  },
};
