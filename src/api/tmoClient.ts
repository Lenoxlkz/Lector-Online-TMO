/**
 * Cliente API de producción para LectorTMO (https://lectortmo.online).
 * Consolida los 30 endpoints observados en el cliente TypeScript original,
 * ejecutando todas las peticiones a través del middleware centralizado.
 */

import { BASE_URL, executeWithMiddleware } from "../core/middleware";
import {
  ChapterDetailResponse,
  GroupsResponse,
  LatestChaptersResponse,
  ListStatsResponse,
  MangaDetailResponse,
  MangaListResponse,
  RankingResponse,
  ReviewsResponse,
  SHAPE_CHAPTER_DETAIL,
  SHAPE_GROUPS,
  SHAPE_LATEST_CHAPTERS,
  SHAPE_MANGA_DETAIL,
  SHAPE_MANGA_LIST,
  SHAPE_RANKING,
} from "../types/api";

export type MangaOrder = "views_today" | "views_week" | "views_month" | "new" | "views";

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
  school: "escolar",
  escolar: "escolar",
  mecha: "mecha",
  "slice-of-life": "slice-of-life",
  "slice of life": "slice-of-life",
};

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
  /** GET /api/mangas — listado, ordenamiento, filtro por género y búsqueda. */
  async getMangas(params: GetMangasParams = {}): Promise<MangaListResponse> {
    const qs = new URLSearchParams();
    if (params.order) qs.set("order", params.order);
    if (params.genre) {
      const langPrefix = params.lang === "en" ? "en-" : "";
      const g = params.genre.startsWith("en-") || params.genre.startsWith("es-")
        ? params.genre
        : `${langPrefix}${params.genre}`;
      qs.set("genre", g);
    }
    const lang = params.lang ?? getConfiguredCatalogLang();
    if (lang && lang !== "all") qs.set("lang", lang);
    qs.set("per_page", String(params.perPage ?? 12));
    if (params.page && params.page > 1) qs.set("page", String(params.page));
    if (params.search && params.search.trim()) {
      qs.set("search", params.search.trim());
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

  /** GET /api/chapters/latest — capítulos publicados recientemente. */
  async getLatestChapters(params: {
    lang?: string;
    type?: string;
    page?: number;
  } = {}): Promise<LatestChaptersResponse> {
    const qs = new URLSearchParams();
    const lang = params.lang ?? getConfiguredCatalogLang();
    if (lang && lang !== "all") qs.set("lang", lang);
    qs.set("type", params.type ?? "all");
    qs.set("page", String(params.page ?? 1));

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

  /** GET /api/chapters/{chapterSlug} — páginas e información de navegación del capítulo. */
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
