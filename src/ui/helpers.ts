/**
 * Utilidades puras de formateo, detección de modo de lectura y compactación de estado
 * para mantener cada transición por debajo de LIMITS.maxStateBytes (64 KB) en Kino.
 */

import { isValidPublicHttpsUrl, sanitizeKinoId } from "../api/tmoClient";
import {
  ChapterDetailResponse,
  GroupDetail,
  LatestChapterItem,
  MangaChapterSummary,
  MangaDetailResponse,
  MangaIndexItem,
  MangaListItem,
  ReactionsResponse,
  ReadChaptersResponse,
} from "../types/api";

export const MAX_VISIBLE_CATALOG_CARDS = 60;
export const MAX_STORED_CATALOG_ITEMS = 120;

export const INDEX_LETTERS = [
  "#",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
];

export function extractNovelParagraphs(raw: string | null | undefined): string[] {
  if (!raw || typeof raw !== "string") return [];
  const cleaned = raw
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"');
  let parts = cleaned
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  if (parts.length <= 1 && cleaned.includes("\n")) {
    parts = cleaned
      .split(/\r?\n/)
      .map((p) => p.replace(/\s+/g, " ").trim())
      .filter(Boolean);
  }
  return parts;
}

export function countTotalReactions(reactions: ReactionsResponse | null | undefined): number {
  if (!reactions || !reactions.reactions || Array.isArray(reactions.reactions)) return 0;
  if (typeof reactions.reactions !== "object") return 0;
  let total = 0;
  for (const val of Object.values(reactions.reactions)) {
    if (typeof val === "number" && Number.isFinite(val)) total += val;
  }
  return total;
}

export function extractReadSlugs(resp: ReadChaptersResponse | null | undefined): string[] {
  if (!resp || !Array.isArray(resp.data)) return [];
  const out: string[] = [];
  for (const entry of resp.data) {
    if (typeof entry === "string" && entry.trim()) {
      out.push(entry.trim());
    } else if (entry && typeof entry === "object") {
      const s = entry.chapter_slug || entry.slug || entry.number;
      if (typeof s === "string" && s.trim()) out.push(s.trim());
    }
  }
  return out;
}

/**
 * Resuelve el modo de lectura efectivo respetando:
 * 1. Novela (siempre texto en cascada)
 * 2. Elección explícita en sesión (`sessionMode`)
 * 3. Preferencia del usuario en Ajustes (`configuredMode`: "strip" | "paged" | "auto")
 * 4. En "auto", `reader_type === "manga"` -> "paged", en otro caso -> "strip".
 */
export function resolveEffectiveReaderMode(params: {
  isNovel: boolean;
  sessionMode?: unknown;
  configuredMode?: unknown;
  apiReaderType?: string | null;
}): "strip" | "paged" {
  if (params.isNovel) return "strip";
  if (params.sessionMode === "paged" || params.sessionMode === "strip") {
    return params.sessionMode;
  }
  if (params.configuredMode === "paged" || params.configuredMode === "strip") {
    return params.configuredMode;
  }
  if (params.configuredMode === "auto") {
    return String(params.apiReaderType || "").toLowerCase() === "manga" ? "paged" : "strip";
  }
  return "strip";
}

export function compactMangaItem(item: MangaListItem): MangaListItem {
  return {
    slug: item.slug,
    lang: item.lang || "es",
    title: String(item.title || item.slug || "").slice(0, 120),
    cover: item.cover ?? null,
    type: item.type || "Manga",
    total_chapters: typeof item.total_chapters === "number" ? item.total_chapters : 0,
    adult: Boolean(item.adult),
  };
}

export function resolveHasNextPage(
  rawResp:
    | {
        data?: unknown;
        meta?: { current_page?: number; last_page?: number } | null;
        links?: { next?: string | null } | null;
      }
    | null
    | undefined,
  requestedPage = 1,
): boolean {
  if (!rawResp) return false;
  const cur =
    typeof rawResp.meta?.current_page === "number" ? rawResp.meta.current_page : requestedPage;
  const last = typeof rawResp.meta?.last_page === "number" ? rawResp.meta.last_page : null;
  if (last !== null) return cur < last;
  return typeof rawResp.links?.next === "string" && rawResp.links.next.trim().length > 0;
}

/**
 * Combina resultados del catálogo evitando duplicados por slug/key de Kino
 * y acotando el historial en memoria para no rebasar LIMITS.maxStateBytes (64 KB).
 */
export function mergeCatalogItems(
  prevItems: MangaListItem[],
  incomingItems: MangaListItem[],
  append: boolean,
  maxStored = MAX_STORED_CATALOG_ITEMS,
): {
  items: MangaListItem[];
  addedCount: number;
  firstAddedSlug: string | null;
  trimmedFrontCount: number;
} {
  const safeMax = Math.max(12, maxStored);
  if (!append) {
    const deduped: MangaListItem[] = [];
    const seen = new Set<string>();
    for (const item of incomingItems) {
      if (!item || typeof item.slug !== "string" || !item.slug.trim()) continue;
      const id = sanitizeKinoId(item.slug);
      if (seen.has(id)) continue;
      seen.add(id);
      deduped.push(compactMangaItem(item));
    }
    const items = deduped.slice(0, safeMax);
    return {
      items,
      addedCount: items.length,
      firstAddedSlug: items[0]?.slug || null,
      trimmedFrontCount: 0,
    };
  }

  const out: MangaListItem[] = [];
  const seen = new Set<string>();
  for (const item of prevItems) {
    if (!item || typeof item.slug !== "string" || !item.slug.trim()) continue;
    const id = sanitizeKinoId(item.slug);
    if (seen.has(id)) continue;
    seen.add(id);
    out.push(compactMangaItem(item));
  }

  let addedCount = 0;
  let firstAddedSlug: string | null = null;
  for (const item of incomingItems) {
    if (!item || typeof item.slug !== "string" || !item.slug.trim()) continue;
    const id = sanitizeKinoId(item.slug);
    if (seen.has(id)) continue;
    seen.add(id);
    if (!firstAddedSlug) firstAddedSlug = item.slug;
    out.push(compactMangaItem(item));
    addedCount++;
  }

  let trimmedFrontCount = 0;
  let finalItems = out;
  if (out.length > safeMax) {
    trimmedFrontCount = out.length - safeMax;
    finalItems = out.slice(trimmedFrontCount);
  }
  return {
    items: finalItems,
    addedCount,
    firstAddedSlug,
    trimmedFrontCount,
  };
}

/**
 * Calcula la ventana visible de tarjetas en Explorar para mantenerse siempre
 * bajo LIMITS.maxNodes (600 nodos) sin perder tarjetas ya cargadas.
 */
export function computeCatalogWindow(
  totalItems: number,
  requestedOffset: number,
  maxVisible = MAX_VISIBLE_CATALOG_CARDS,
): {
  start: number;
  end: number;
  hasPrev: boolean;
  hasNextWindow: boolean;
} {
  const safeTotal = Math.max(0, totalItems);
  const safeMax = Math.max(1, maxVisible);
  const maxStart = Math.max(0, safeTotal - safeMax);
  const start = Math.max(0, Math.min(maxStart, Math.floor(requestedOffset || 0)));
  const end = Math.min(safeTotal, start + safeMax);
  return {
    start,
    end,
    hasPrev: start > 0,
    hasNextWindow: end < safeTotal,
  };
}

export function compactMangaDetail(
  d: MangaDetailResponse["data"],
): MangaDetailResponse["data"] {
  const chapters: MangaChapterSummary[] = Array.isArray(d.chapters)
    ? d.chapters.slice(0, 210).map((ch) => ({
        number: ch.number,
        chapter_type: ch.chapter_type || "chapter",
        slug: ch.slug,
        title: ch.title ?? null,
        lang: ch.lang || d.lang || "es",
        page_count: ch.page_count,
        published_at: ch.published_at || "",
        group_credit: ch.group_credit ?? null,
        translator_credit: ch.translator_credit ?? null,
      }))
    : [];

  return {
    slug: d.slug,
    title: d.title,
    title_en: d.title_en ?? null,
    lang: d.lang || "es",
    author: d.author ?? null,
    artist: d.artist ?? null,
    release_year: d.release_year ?? null,
    synopsis: typeof d.synopsis === "string" ? d.synopsis.slice(0, 1200) : null,
    cover: d.cover ?? null,
    type: d.type || "Manga",
    status: d.status ?? null,
    score: d.score ?? null,
    total_chapters: d.total_chapters ?? chapters.length,
    last_updated: d.last_updated || "",
    adult: Boolean(d.adult),
    genres: Array.isArray(d.genres) ? d.genres.slice(0, 12) : [],
    available_langs: Array.isArray(d.available_langs) ? d.available_langs.slice(0, 8) : [],
    chapters,
  };
}

export function compactChapterResponse(
  resp: ChapterDetailResponse,
): ChapterDetailResponse {
  const d = resp.data;
  return {
    data: {
      slug: d.slug,
      number: d.number,
      chapter_type: d.chapter_type || "chapter",
      title: d.title ?? null,
      lang: d.lang || "es",
      reader_type: d.reader_type || "webtoon",
      pages: Array.isArray(d.pages) ? d.pages : [],
      text_content: typeof d.text_content === "string" ? d.text_content.slice(0, 28000) : null,
      page_count: d.page_count ?? 0,
      published_at: d.published_at || "",
      group_credit: d.group_credit ?? null,
      translator_credit: d.translator_credit ?? null,
      download_url: isValidPublicHttpsUrl(d.download_url) || null,
      manga: {
        slug: d.manga?.slug || "",
        title: d.manga?.title || "",
        cover: d.manga?.cover ?? null,
        type: d.manga?.type || "Manga",
        status: d.manga?.status ?? null,
        total_chapters: d.manga?.total_chapters ?? 0,
      },
    },
    adult: Boolean(resp.adult),
    nav: resp.nav,
    available_langs: Array.isArray(resp.available_langs)
      ? resp.available_langs.slice(0, 8)
      : undefined,
  };
}

export function compactGroupDetail(
  group: GroupDetail,
  showAdult: boolean,
): GroupDetail {
  return {
    slug: group.slug,
    name: group.name,
    description: typeof group.description === "string" ? group.description.slice(0, 480) : null,
    logo: group.logo ?? null,
    leader_id: group.leader_id,
    member_count: group.member_count ?? 0,
    chapters_count: group.chapters_count ?? 0,
    members: Array.isArray(group.members)
      ? group.members.slice(0, 6).map((m) => ({
          id: m.id,
          name: m.name,
          role: m.role ?? null,
        }))
      : [],
    projects: Array.isArray(group.projects)
      ? group.projects
          .filter((p) => showAdult || !p.adult)
          .slice(0, 10)
          .map(compactMangaItem)
      : [],
  };
}

export function compactAzItems(items: MangaIndexItem[]): MangaIndexItem[] {
  return (Array.isArray(items) ? items : []).slice(0, 80).map((it) => ({
    slug: String(it.slug || ""),
    title: String(it.title || it.slug || "").slice(0, 100),
  }));
}

export function formatCreditLine(
  groupCredit: unknown,
  translatorCredit: unknown,
): string | null {
  const parts: string[] = [];
  if (typeof groupCredit === "string" && groupCredit.trim()) {
    parts.push(groupCredit.trim().slice(0, 48));
  }
  if (
    typeof translatorCredit === "string" &&
    translatorCredit.trim() &&
    translatorCredit.trim() !== String(groupCredit || "").trim()
  ) {
    parts.push(translatorCredit.trim().slice(0, 48));
  }
  return parts.length > 0 ? parts.join(" · ") : null;
}

/**
 * Filtra capítulos recientes por tipo y restricción +18 incluso si el servidor o caché
 * devuelven una mezcla de formatos bajo un filtro específico (por ejemplo, novelas).
 */
export function filterLatestByType(
  items: LatestChapterItem[] | null | undefined,
  latestType: string,
  showAdult: boolean,
): LatestChapterItem[] {
  const normType = String(latestType || "all").toLowerCase().trim();
  const out: LatestChapterItem[] = [];
  for (const item of Array.isArray(items) ? items : []) {
    if (!item || typeof item !== "object") continue;
    if (!showAdult && item.adult) continue;
    if (!normType || normType === "all") {
      out.push(item);
      continue;
    }
    const itemType = String(item.type || "").toLowerCase().trim();
    const slug = String(item.slug || "").toLowerCase();
    if (normType === "novela") {
      if (
        itemType === "novela" ||
        itemType === "novel" ||
        itemType.includes("novela") ||
        itemType.includes("novel") ||
        slug.endsWith("-novela") ||
        slug.includes("-novela-")
      ) {
        out.push(item);
      }
      continue;
    }
    if (itemType === normType) {
      out.push(item);
    }
  }
  return out;
}

/**
 * Genera una clave determinista y corta (<= 64 caracteres, válida para Kino ID)
 * para evitar colisiones entre capítulos y rebasar el límite de 128 caracteres.
 */
export function buildShortKinoKey(
  prefix: string,
  slug: string,
  suffix?: string | number,
): string {
  const safePrefix = String(prefix || "k")
    .replace(/[^A-Za-z0-9._~-]/g, "_")
    .slice(0, 14);
  const rawSlug = String(slug || "item");
  let hash = 2166136261;
  for (let i = 0; i < rawSlug.length; i++) {
    hash ^= rawSlug.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const hashStr = (hash >>> 0).toString(36);
  const cleanedSlug = rawSlug
    .replace(/[^A-Za-z0-9._~-]/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 20);
  const safeSuffix =
    suffix !== undefined && suffix !== null
      ? `_${String(suffix).replace(/[^A-Za-z0-9._~-]/g, "_").slice(0, 16)}`
      : "";
  return `${safePrefix}_${cleanedSlug || "it"}_${hashStr}${safeSuffix}`.slice(0, 64);
}

