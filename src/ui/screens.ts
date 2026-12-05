/**
 * Pantallas de Kino (apiVersion 14 + enhancements 20/22) para LectorTMO:
 *  - "main" (Portada): Explorar con búsqueda, filtros en BottomSheet, Seguir leyendo, Últimos capítulos y Comunidad.
 *  - "detail" (Ficha): Portada, sinopsis, idiomas, lista de capítulos paginada, botón Leer/Continuar y Compartir.
 *  - "reader" (Lector): Modo cascada vertical (SingleChildScrollView + zoom + onScroll) y modo páginas RTL/LTR (pages + progress: "bar"), con guardado en kino.progress.
 *
 * Respeta estrictamente:
 *  - Una sola barra compacta (mergeWithKinoBar: true, dense: true) con salida real en cada ruta.
 *  - Presupuesto <= 600 nodos por pantalla.
 *  - Escalas cerradas de diseño y reglas de foco de TV (canRequestFocus).
 *  - Imágenes HTTPS con headers { Referer, User-Agent } (y HTTP solo si kino.screen.httpImages === true).
 */

import {
  GenreOption,
  getConfiguredCatalogLang,
  isAdultEnabled,
  LatestChapterType,
  MangaOrder,
  normalizeMediaUrl,
  sanitizeKinoId,
  TMO_GENRES,
  tmoClient,
} from "../api/tmoClient";
import { isEnglishLang, normalizeError, pickMessage } from "../core/errors";
import { logger } from "../core/logger";
import {
  BASE_URL,
  buildImageHeaders,
  getConfiguredVisualBrowserUserAgent,
  markCfStatus,
  withExportMiddleware,
} from "../core/middleware";
import {
  ChapterCommentItem,
  ChapterDetailResponse,
  CommentHighlightItem,
  GroupItem,
  LatestChapterItem,
  ListStatsResponse,
  MangaDetailResponse,
  MangaListItem,
  NotificationItem,
  RankingUser,
  ReactionsResponse,
  ReadChaptersResponse,
  ReviewsResponse,
} from "../types/api";
import { buildShareButton, buildShareSheet, handleShareEvent } from "./share";

const PAGE_SLICE_SIZE = 40;
const CHAPTER_SLICE_SIZE = 35;
const NOVEL_PARAGRAPHS_PER_SLICE = 24;

const ORDER_OPTIONS: Array<{ value: MangaOrder; labelEs: string; labelEn: string }> = [
  { value: "views_today", labelEs: "Tendencias hoy", labelEn: "Trending today" },
  { value: "views_week", labelEs: "Populares semana", labelEn: "Popular this week" },
  { value: "views_month", labelEs: "Populares mes", labelEn: "Popular this month" },
  { value: "new", labelEs: "Recién agregados", labelEn: "Newly added" },
  { value: "views", labelEs: "Más vistos", labelEn: "Most viewed" },
  { value: "date", labelEs: "Más recientes", labelEn: "Latest updated" },
];

const LATEST_TYPE_OPTIONS: Array<{
  value: LatestChapterType;
  labelEs: string;
  labelEn: string;
}> = [
  { value: "all", labelEs: "Todos", labelEn: "All" },
  { value: "manhwa", labelEs: "Manhwa", labelEn: "Manhwa" },
  { value: "manga", labelEs: "Manga", labelEn: "Manga" },
  { value: "manhua", labelEs: "Manhua", labelEn: "Manhua" },
  { value: "novela", labelEs: "Novela", labelEn: "Novel" },
];

const LANG_OPTIONS: Array<{ value: string; labelEs: string; labelEn: string }> = [
  { value: "es", labelEs: "Español", labelEn: "Spanish" },
  { value: "en", labelEs: "Inglés", labelEn: "English" },
  { value: "all", labelEs: "Todos", labelEn: "All" },
];

function extractNovelParagraphs(raw: string | null | undefined): string[] {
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

function countTotalReactions(reactions: ReactionsResponse | null | undefined): number {
  if (!reactions || !reactions.reactions || Array.isArray(reactions.reactions)) return 0;
  if (typeof reactions.reactions !== "object") return 0;
  let total = 0;
  for (const val of Object.values(reactions.reactions)) {
    if (typeof val === "number" && Number.isFinite(val)) total += val;
  }
  return total;
}

function extractReadSlugs(resp: ReadChaptersResponse | null | undefined): string[] {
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

interface ProgressResume {
  cap?: string;
  chapterSlug?: string;
  pag?: number;
  scroll?: number;
  mode?: "strip" | "paged";
}

interface ReadingEntry {
  id: string;
  title: string;
  poster?: string;
  label?: string;
  labelEn?: string;
  fraction: number;
  resume?: ProgressResume;
}

function canUseHttpImages(): boolean {
  try {
    return typeof kino !== "undefined" && kino.screen?.httpImages === true;
  } catch {
    return false;
  }
}

function safeImageProps(
  rawUrl: string | null | undefined,
  extra: Record<string, unknown>,
): Record<string, unknown> {
  const url = normalizeMediaUrl(rawUrl, canUseHttpImages());
  if (!url) return extra;
  const isHttps = url.startsWith("https://");
  return {
    ...extra,
    url,
    ...(isHttps ? { headers: buildImageHeaders() } : {}),
  };
}

function getDefaultReaderMode(): "strip" | "paged" {
  try {
    if (typeof kino !== "undefined" && kino.config) {
      return kino.config.get("readerMode") === "paged" ? "paged" : "strip";
    }
  } catch {
    /* noop */
  }
  return "strip";
}

function getDefaultRtl(): boolean {
  try {
    if (typeof kino !== "undefined" && kino.config) {
      const val = kino.config.get("rtl");
      return val === undefined ? true : val === true;
    }
  } catch {
    /* noop */
  }
  return true;
}

async function listReadingProgress(): Promise<ReadingEntry[]> {
  try {
    if (typeof kino !== "undefined" && kino.progress && typeof kino.progress.list === "function") {
      const entries = await kino.progress.list({ limit: 8 });
      return entries
        .filter((e) => !e.done)
        .map((e) => ({
          id: e.id,
          title: e.title || e.id,
          poster: e.poster,
          label: e.label,
          labelEn: e.labelEn,
          fraction: e.fraction,
          resume: (e.resume && typeof e.resume === "object" ? e.resume : undefined) as
            | ProgressResume
            | undefined,
        }));
    }
  } catch {
    /* fallback a storage si progress no está disponible */
  }
  try {
    if (typeof kino !== "undefined" && kino.storage) {
      const raw = kino.storage.get("reading_fallback_list");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.slice(0, 8);
      }
    }
  } catch {
    /* noop */
  }
  return [];
}

async function getMangaProgress(slug: string): Promise<ProgressResume | null> {
  const id = sanitizeKinoId(slug);
  try {
    if (typeof kino !== "undefined" && kino.progress && typeof kino.progress.get === "function") {
      const item = await kino.progress.get(id);
      if (item && item.resume && typeof item.resume === "object") {
        return item.resume as ProgressResume;
      }
    }
  } catch {
    /* noop */
  }
  try {
    if (typeof kino !== "undefined" && kino.storage) {
      const raw = kino.storage.get(`prog_${id}`);
      if (raw) return JSON.parse(raw) as ProgressResume;
    }
  } catch {
    /* noop */
  }
  return null;
}

async function saveMangaProgress(params: {
  slug: string;
  title: string;
  cover?: string | null;
  chapterNumber: string;
  chapterSlug: string;
  pageIndex: number;
  totalPages: number;
  scrollFraction?: number;
  mode: "strip" | "paged";
  totalChapters: number;
}): Promise<void> {
  const id = sanitizeKinoId(params.slug);
  const safeTotal = Math.max(1, params.totalPages);
  const pageNum = Math.max(1, Math.min(safeTotal, params.pageIndex + 1));
  const chapterFrac =
    typeof params.scrollFraction === "number"
      ? Math.max(0, Math.min(1, params.scrollFraction))
      : pageNum / safeTotal;

  const resume: ProgressResume = {
    cap: String(params.chapterNumber).slice(0, 16),
    chapterSlug: String(params.chapterSlug).slice(0, 180),
    pag: pageNum,
    ...(typeof params.scrollFraction === "number"
      ? { scroll: Number(params.scrollFraction.toFixed(3)) }
      : {}),
    mode: params.mode,
  };

  const poster = normalizeMediaUrl(params.cover, false);
  const label = `Cap. ${params.chapterNumber} · pág. ${pageNum} de ${safeTotal}`.slice(0, 80);
  const labelEn = `Ch. ${params.chapterNumber} · p. ${pageNum} of ${safeTotal}`.slice(0, 80);

  if (typeof kino !== "undefined" && kino.progress && typeof kino.progress.set === "function") {
    try {
      await kino.progress.set({
        id,
        fraction: Math.max(0.01, Math.min(0.99, chapterFrac)),
        title: params.title.slice(0, 200),
        ...(poster ? { poster } : {}),
        label,
        labelEn,
        resume,
        doneAt: 0.98,
      });
    } catch {
      /* nunca bloquear la lectura por error al guardar progreso */
    }
  }

  try {
    if (typeof kino !== "undefined" && kino.storage) {
      kino.storage.set(`prog_${id}`, JSON.stringify(resume));
      const existingRaw = kino.storage.get("reading_fallback_list");
      const list: ReadingEntry[] = existingRaw ? JSON.parse(existingRaw) : [];
      const filtered = Array.isArray(list) ? list.filter((x) => x.id !== id) : [];
      filtered.unshift({
        id,
        title: params.title.slice(0, 120),
        poster,
        label,
        labelEn,
        fraction: chapterFrac,
        resume,
      });
      kino.storage.set("reading_fallback_list", JSON.stringify(filtered.slice(0, 8)));
    }
  } catch {
    /* noop */
  }
}

function buildCompactAppBar(
  title: string,
  titleEn: string,
  isRoot: boolean,
  actions: Record<string, unknown>[] = [],
): Record<string, unknown> {
  return {
    type: "AppBar",
    title: title || "LectorOnlineTMO",
    titleEn: titleEn || "LectorOnlineTMO",
    mergeWithKinoBar: true,
    dense: true,
    leading: isRoot
      ? {
          type: "IconButton",
          icon: "close",
          labelText: "Cerrar",
          labelTextEn: "Close",
          onPressed: { close: true },
        }
      : {
          type: "IconButton",
          icon: "arrow_back",
          labelText: "Volver",
          labelTextEn: "Back",
          onPressed: { event: "goBack" },
        },
    ...(actions.length > 0 ? { actions } : {}),
  };
}

function buildCoverFallback(title: string): Record<string, unknown> {
  const initials = String(title || "TMO")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0] || "")
    .join("")
    .toUpperCase() || "TMO";
  return {
    type: "Stack",
    color: "surfaceVariant",
    children: [
      {
        type: "Text",
        text: initials,
        style: "h3",
        color: "muted",
      },
    ],
  };
}

function buildMangaCard(item: MangaListItem): Record<string, unknown> {
  return {
    type: "Card",
    key: `card_${sanitizeKinoId(item.slug)}`,
    flush: true,
    radius: "medium",
    span: { compact: 6, medium: 4, expanded: 3 },
    onTap: {
      ui: [{ show: "main_loading" }, { hide: "main_catalog" }],
      event: "openManga",
      arg: item.slug,
    },
    children: [
      safeImageProps(item.cover, {
        type: "Image",
        aspect: "2:3",
        fit: "cover",
        alt: item.title,
        fallback: buildCoverFallback(item.title),
      }),
      {
        type: "Column",
        padding: 8,
        gap: 4,
        children: [
          {
            type: "Text",
            text: item.title || item.slug,
            style: "h5",
            maxLines: 2,
          },
          {
            type: "Text",
            text: `${item.type || "Manga"} · ${item.total_chapters || 0} caps`,
            textEn: `${item.type || "Manga"} · ${item.total_chapters || 0} ch`,
            style: "caption",
            color: "muted",
            maxLines: 1,
          },
        ],
      },
    ],
  };
}

function buildExploreTab(state: Record<string, unknown>): Record<string, unknown> {
  const order = (state.order as MangaOrder) || "views_today";
  const lang = (state.lang as string) || getConfiguredCatalogLang();
  const genre = (state.genre as string) || "";
  const query = typeof state.q === "string" ? state.q : "";
  const items = Array.isArray(state.items) ? (state.items as MangaListItem[]) : [];
  const reading = Array.isArray(state.reading) ? (state.reading as ReadingEntry[]) : [];
  const genresList =
    Array.isArray(state.genresList) && state.genresList.length > 0
      ? (state.genresList as GenreOption[])
      : TMO_GENRES;
  const cfRequired = state.cfRequired === true;
  const errorMsg = typeof state.errorMsg === "string" ? state.errorMsg : "";
  const hasNext = state.hasNext === true;

  const orderLabel =
    ORDER_OPTIONS.find((o) => o.value === order) || ORDER_OPTIONS[0];
  const genreLabel =
    genresList.find((g) => g.slug === genre) || genresList[0] || TMO_GENRES[0];
  const langLabel =
    LANG_OPTIONS.find((l) => l.value === lang) || LANG_OPTIONS[0];

  const children: Record<string, unknown>[] = [];

  // Barra de búsqueda con botón integrado
  children.push({
    type: "TextField",
    key: "q",
    kind: "search",
    value: query,
    labelText: "Buscar manga, manhwa o novela",
    labelTextEn: "Search manga, manhwa or novel",
    trailingIcon: "search",
    trailingLabel: "Buscar",
    trailingLabelEn: "Search",
    onSubmitted: {
      ui: [{ show: "main_loading" }, { hide: "main_catalog" }],
      event: "search",
    },
    onTrailingTap: {
      ui: [{ show: "main_loading" }, { hide: "main_catalog" }],
      event: "search",
    },
  });

  // Fila de filtros compacta (abre BottomSheets)
  children.push({
    type: "Row",
    wrap: true,
    gap: 8,
    children: [
      {
        type: "ElevatedButton",
        key: "btn_filter_order",
        icon: "filter_list",
        radius: "full",
        labelText: orderLabel.labelEs,
        labelTextEn: orderLabel.labelEn,
        onPressed: { ui: [{ open: "sheet_order" }] },
      },
      {
        type: "TextButton",
        key: "btn_filter_genre",
        icon: "expand_more",
        radius: "full",
        labelText: genre ? genreLabel.labelEs : "Género: Todos",
        labelTextEn: genre ? genreLabel.labelEn : "Genre: All",
        onPressed: { ui: [{ open: "sheet_genre" }] },
      },
      {
        type: "TextButton",
        key: "btn_filter_lang",
        icon: "language",
        radius: "full",
        labelText: langLabel.labelEs,
        labelTextEn: langLabel.labelEn,
        onPressed: { ui: [{ open: "sheet_lang" }] },
      },
    ],
  });

  // Aviso Cloudflare con verificación visual o acceso a ajustes
  if (cfRequired) {
    children.push({
      type: "MaterialBanner",
      key: "cf_banner",
      role: "warning",
      title: "Verificación requerida",
      titleEn: "Verification required",
      text: "LectorOnlineTMO pidió verificación de seguridad. Completa el control, espera que cargue la portada y pulsa «Listo» arriba.",
      textEn: "LectorOnlineTMO asked for a security check. Complete it, wait for the homepage to load and tap «Done» at the top.",
      action: {
        label: "Verificar acceso",
        labelEn: "Verify access",
        onTap: "verifyCloudflare",
      },
    });
  } else if (errorMsg) {
    children.push({
      type: "MaterialBanner",
      key: "err_banner",
      role: "error",
      text: errorMsg,
      action: {
        label: "Reintentar",
        labelEn: "Retry",
        onTap: {
          ui: [{ show: "main_loading" }, { hide: "main_catalog" }],
          event: "reload",
        },
      },
    });
  }

  // Fila propia "Seguir leyendo" desde kino.progress
  if (reading.length > 0 && !query) {
    children.push(
      {
        type: "Text",
        text: "Seguir leyendo",
        textEn: "Continue reading",
        style: "h4",
      },
      {
        type: "SingleChildScrollView",
        key: "reading_rail",
        direction: "horizontal",
        children: [
          {
            type: "Row",
            gap: 12,
            children: reading.slice(0, 6).map((entry) => ({
              type: "Card",
              key: `prog_${entry.id}`,
              width: 120,
              flush: true,
              radius: "medium",
              onTap: {
                ui: [{ show: "main_loading" }, { hide: "main_catalog" }],
                event: entry.resume?.chapterSlug ? "resumeReading" : "openManga",
                arg: entry.id,
              },
              children: [
                safeImageProps(entry.poster, {
                  type: "Image",
                  aspect: "2:3",
                  fit: "cover",
                  alt: entry.title,
                  fallback: buildCoverFallback(entry.title),
                }),
                {
                  type: "Column",
                  padding: 8,
                  gap: 4,
                  children: [
                    {
                      type: "Text",
                      text: entry.title,
                      style: "label",
                      maxLines: 1,
                    },
                    ...(entry.label
                      ? [
                          {
                            type: "Text",
                            text: entry.label,
                            textEn: entry.labelEn || entry.label,
                            style: "caption",
                            color: "muted",
                            maxLines: 1,
                          },
                        ]
                      : []),
                    {
                      type: "LinearProgressIndicator",
                      value: Math.max(0.05, Math.min(1, entry.fraction || 0.1)),
                    },
                  ],
                },
              ],
            })),
          },
        ],
      },
    );
  }

  // Esqueleto de carga (se muestra de inmediato con ui local mientras llega la red)
  children.push({
    type: "Column",
    key: "main_loading",
    hidden: state.loaded === true,
    gap: 12,
    children: [
      {
        type: "GridView",
        columns: { compact: 2, medium: 3, expanded: 4 },
        gap: 12,
        children: [0, 1, 2, 3].map((i) => ({
          type: "Column",
          key: `sk_main_${i}`,
          gap: 8,
          children: [
            { type: "Skeleton", shape: "block", height: 160 },
            { type: "Skeleton", shape: "line", lines: 2 },
          ],
        })),
      },
    ],
  });

  // Rejilla de catálogo principal (máx 12 ítems por página para respetar 600 nodos)
  const catalogChildren: Record<string, unknown>[] = [];
  if (items.length > 0) {
    catalogChildren.push({
      type: "Row",
      wrap: true,
      gap: 12,
      children: items.slice(0, 12).map(buildMangaCard),
    });
    if (hasNext) {
      catalogChildren.push({
        type: "ElevatedButton",
        key: "btn_next_page",
        icon: "arrow_forward",
        labelText: "Cargar más mangas",
        labelTextEn: "Load more manga",
        onPressed: {
          ui: [{ show: "main_loading" }, { hide: "main_catalog" }],
          event: "nextPage",
        },
      });
    }
  } else if (state.loaded === true && !errorMsg && !cfRequired) {
    catalogChildren.push({
      type: "emptyState",
      icon: "search",
      title: "Sin resultados",
      titleEn: "No results",
      text: "Prueba con otro título o cambia los filtros.",
      textEn: "Try another title or change the filters.",
    });
  }

  children.push({
    type: "Column",
    key: "main_catalog",
    hidden: state.loaded !== true,
    gap: 12,
    children: catalogChildren,
  });

  return {
    type: "SingleChildScrollView",
    key: "tab_explore_scroll",
    children: [
      {
        type: "Column",
        padding: 16,
        gap: 12,
        children,
      },
    ],
  };
}

function buildLatestTab(state: Record<string, unknown>): Record<string, unknown> {
  const latest = Array.isArray(state.latest) ? (state.latest as LatestChapterItem[]) : [];
  const latestType = (state.latestType as LatestChapterType) || "all";

  const typeChips: Record<string, unknown> = {
    type: "Row",
    wrap: true,
    gap: 8,
    children: LATEST_TYPE_OPTIONS.map((opt) => ({
      type: opt.value === latestType ? "ElevatedButton" : "TextButton",
      key: `lat_type_${opt.value}`,
      radius: "full",
      labelText: opt.labelEs,
      labelTextEn: opt.labelEn,
      onPressed: {
        event: "setLatestType",
        arg: opt.value,
      },
    })),
  };

  if (latest.length === 0) {
    return {
      type: "SingleChildScrollView",
      key: "tab_latest_scroll",
      children: [
        {
          type: "Column",
          padding: 16,
          gap: 12,
          children: [
            typeChips,
            {
              type: "emptyState",
              icon: "schedule",
              title: "Capítulos recientes",
              titleEn: "Latest chapters",
              text: "No hay capítulos recientes para este filtro o aún no se han cargado.",
              textEn: "No recent chapters for this filter or not loaded yet.",
            },
            {
              type: "ElevatedButton",
              key: "btn_load_latest",
              icon: "refresh",
              labelText: "Cargar recientes",
              labelTextEn: "Load latest",
              onPressed: "loadLatest",
            },
          ],
        },
      ],
    };
  }

  return {
    type: "SingleChildScrollView",
    key: "tab_latest_scroll",
    children: [
      {
        type: "Column",
        padding: 16,
        gap: 8,
        children: [
          typeChips,
          ...latest.slice(0, 14).map((ch, idx) => ({
            type: "ListTile",
            key: `lat_${idx}_${sanitizeKinoId(ch.chapter_slug)}`,
            dense: true,
            title: ch.title,
            subtitle: `${ch.type ? `${ch.type} · ` : ""}Cap. ${ch.chapter} · ${ch.published_at || ""}`,
            subtitleEn: `${ch.type ? `${ch.type} · ` : ""}Ch. ${ch.chapter} · ${ch.published_at || ""}`,
            leading: safeImageProps(ch.cover, {
              type: "Image",
              width: 48,
              aspect: "2:3",
              fit: "cover",
              alt: ch.title,
              fallback: buildCoverFallback(ch.title),
            }),
            trailing: { type: "Icon", name: "arrow_forward" },
            onTap: {
              event: "openChapter",
              arg: ch.chapter_slug,
            },
          })),
        ],
      },
    ],
  };
}

function buildCommunityTab(state: Record<string, unknown>): Record<string, unknown> {
  const groups = Array.isArray(state.groups) ? (state.groups as GroupItem[]) : [];
  const ranking = Array.isArray(state.ranking) ? (state.ranking as RankingUser[]) : [];
  const highlights = Array.isArray(state.highlights)
    ? (state.highlights as CommentHighlightItem[])
    : [];
  const notifications = Array.isArray(state.notifications)
    ? (state.notifications as NotificationItem[])
    : [];

  const kids: Record<string, unknown>[] = [];
  const hasAny =
    groups.length > 0 ||
    ranking.length > 0 ||
    highlights.length > 0 ||
    notifications.length > 0;

  if (!hasAny) {
    kids.push(
      {
        type: "emptyState",
        icon: "star",
        title: "Comunidad LectorOnlineTMO",
        titleEn: "LectorOnlineTMO Community",
        text: "Descubre novedades, comentarios destacados, grupos de scanlation y el top de lectores.",
        textEn: "Discover updates, highlighted comments, scanlation groups, and top readers.",
      },
      {
        type: "ElevatedButton",
        key: "btn_load_community",
        icon: "refresh",
        labelText: "Cargar comunidad",
        labelTextEn: "Load community",
        onPressed: "loadCommunity",
      },
    );
  } else {
    if (notifications.length > 0) {
      kids.push({
        type: "Text",
        text: "Novedades recientes",
        textEn: "Recent updates",
        style: "h4",
      });
      notifications.slice(0, 4).forEach((n, idx) => {
        kids.push({
          type: "ListTile",
          key: `notif_${idx}_${sanitizeKinoId(n.chapter_slug)}`,
          dense: true,
          title: n.manga_title,
          subtitle: `Cap. ${n.chapter_number} · ${n.published_at || ""}`,
          subtitleEn: `Ch. ${n.chapter_number} · ${n.published_at || ""}`,
          leading: safeImageProps(n.cover, {
            type: "Image",
            width: 48,
            aspect: "2:3",
            fit: "cover",
            alt: n.manga_title,
            fallback: buildCoverFallback(n.manga_title),
          }),
          trailing: { type: "Icon", name: "notifications" },
          onTap: {
            event: "openChapter",
            arg: n.chapter_slug,
          },
        });
      });
    }

    if (highlights.length > 0) {
      kids.push({
        type: "Text",
        text: "Comentarios destacados",
        textEn: "Highlighted comments",
        style: "h4",
      });
      highlights.slice(0, 4).forEach((h) => {
        const targetAction = h.chapter?.slug
          ? { event: "openChapter", arg: h.chapter.slug }
          : { event: "openManga", arg: h.manga.slug };
        kids.push({
          type: "Card",
          key: `hl_${h.id}`,
          variant: "outlined",
          padding: 12,
          onTap: targetAction,
          children: [
            {
              type: "Column",
              gap: 4,
              children: [
                {
                  type: "Row",
                  mainAxisAlignment: "spaceBetween",
                  gap: 8,
                  children: [
                    {
                      type: "Text",
                      text: `${h.author}${h.author_level ? ` · Nv. ${h.author_level}` : ""}`,
                      textEn: `${h.author}${h.author_level ? ` · Lv. ${h.author_level}` : ""}`,
                      style: "label",
                      maxLines: 1,
                    },
                    {
                      type: "Badge",
                      text: `${h.reactions || 0} 👍`,
                    },
                  ],
                },
                {
                  type: "Text",
                  text: h.body.slice(0, 180),
                  style: "p",
                  maxLines: 3,
                },
                {
                  type: "Text",
                  text: `${h.manga.title}${h.chapter?.number ? ` · Cap. ${h.chapter.number}` : ""}`,
                  textEn: `${h.manga.title}${h.chapter?.number ? ` · Ch. ${h.chapter.number}` : ""}`,
                  style: "caption",
                  color: "muted",
                  maxLines: 1,
                },
              ],
            },
          ],
        });
      });
    }

    if (groups.length > 0) {
      kids.push({
        type: "Text",
        text: "Grupos de traducción",
        textEn: "Scanlation groups",
        style: "h4",
      });
      groups.slice(0, 5).forEach((g) => {
        kids.push({
          type: "ListTile",
          key: `grp_${sanitizeKinoId(g.slug)}`,
          dense: true,
          canRequestFocus: true,
          title: g.name,
          subtitle: `${g.member_count || 0} miembros`,
          subtitleEn: `${g.member_count || 0} members`,
          leading: {
            type: "CircleAvatar",
            text: g.name.slice(0, 2).toUpperCase(),
            ...(normalizeMediaUrl(g.logo, canUseHttpImages())
              ? { image: normalizeMediaUrl(g.logo, canUseHttpImages()) }
              : {}),
          },
        });
      });
    }

    if (ranking.length > 0) {
      kids.push({
        type: "Text",
        text: "Ranking de lectores",
        textEn: "Reader ranking",
        style: "h4",
      });
      ranking.slice(0, 5).forEach((u) => {
        kids.push({
          type: "ListTile",
          key: `rnk_${u.id}`,
          dense: true,
          canRequestFocus: true,
          title: `#${u.position} ${u.name}`,
          subtitle: `Nivel ${u.level} · ${u.xp} XP`,
          subtitleEn: `Level ${u.level} · ${u.xp} XP`,
          trailing: { type: "Badge", text: u.title || `Nv. ${u.level}` },
        });
      });
    }
  }

  return {
    type: "SingleChildScrollView",
    key: "tab_community_scroll",
    children: [
      {
        type: "Column",
        padding: 16,
        gap: 8,
        children: kids,
      },
    ],
  };
}

function buildFilterSheets(state: Record<string, unknown>): Record<string, unknown>[] {
  const order = (state.order as MangaOrder) || "views_today";
  const genre = (state.genre as string) || "";
  const lang = (state.lang as string) || getConfiguredCatalogLang();
  const gq = typeof state.gq === "string" ? state.gq.toLowerCase() : "";
  const genresList =
    Array.isArray(state.genresList) && state.genresList.length > 0
      ? (state.genresList as GenreOption[])
      : TMO_GENRES;

  const showAdult = isAdultEnabled();
  const filteredGenres = genresList.filter(
    (g) =>
      (showAdult || g.slug !== "18") &&
      (!gq ||
        g.labelEs.toLowerCase().includes(gq) ||
        g.labelEn.toLowerCase().includes(gq) ||
        g.slug.toLowerCase().includes(gq)),
  );

  return [
    {
      type: "BottomSheet",
      key: "sheet_order",
      title: "Ordenar catálogo",
      titleEn: "Sort catalog",
      children: ORDER_OPTIONS.map((o) => ({
        type: "ListTile",
        key: `ord_${o.value}`,
        dense: true,
        title: o.labelEs,
        titleEn: o.labelEn,
        trailing: o.value === order ? { type: "Icon", name: "check", color: "primary" } : undefined,
        onTap: {
          ui: [{ close: "sheet_order" }, { show: "main_loading" }, { hide: "main_catalog" }],
          event: "setOrder",
          arg: o.value,
        },
      })),
    },
    {
      type: "BottomSheet",
      key: "sheet_genre",
      title: "Filtrar por género",
      titleEn: "Filter by genre",
      children: [
        {
          type: "TextField",
          key: "gq",
          kind: "search",
          value: typeof state.gq === "string" ? state.gq : "",
          labelText: "Buscar género",
          labelTextEn: "Search genre",
          onChanged: "filterGenreQuery",
        },
        ...filteredGenres.slice(0, 14).map((g) => ({
          type: "ListTile",
          key: `gen_${g.slug || "all"}`,
          dense: true,
          title: typeof g.count === "number" ? `${g.labelEs} (${g.count})` : g.labelEs,
          titleEn: typeof g.count === "number" ? `${g.labelEn} (${g.count})` : g.labelEn,
          trailing: g.slug === genre ? { type: "Icon", name: "check", color: "primary" } : undefined,
          onTap: {
            ui: [{ close: "sheet_genre" }, { show: "main_loading" }, { hide: "main_catalog" }],
            event: "setGenre",
            arg: g.slug,
          },
        })),
      ],
    },
    {
      type: "BottomSheet",
      key: "sheet_lang",
      title: "Idioma del catálogo",
      titleEn: "Catalog language",
      children: LANG_OPTIONS.map((l) => ({
        type: "ListTile",
        key: `lng_${l.value}`,
        dense: true,
        title: l.labelEs,
        titleEn: l.labelEn,
        trailing: l.value === lang ? { type: "Icon", name: "check", color: "primary" } : undefined,
        onTap: {
          ui: [{ close: "sheet_lang" }, { show: "main_loading" }, { hide: "main_catalog" }],
          event: "setLang",
          arg: l.value,
        },
      })),
    },
  ];
}

function resolveTabKey(tab: unknown): "explore" | "latest" | "community" {
  if (tab === "latest" || tab === 1) return "latest";
  if (tab === "community" || tab === 2) return "community";
  return "explore";
}

function renderMainScreen(state: Record<string, unknown>): Record<string, unknown> {
  const activeTabKey = resolveTabKey(state.tab);
  const shareTarget = (state.share as { slug: string; title: string } | null) || null;
  const inputs = (state.inputs as Record<string, unknown>) || {};

  let scrollNode: Record<string, unknown>;
  if (activeTabKey === "latest") scrollNode = buildLatestTab(state);
  else if (activeTabKey === "community") scrollNode = buildCommunityTab(state);
  else scrollNode = buildExploreTab(state);

  return {
    type: "Scaffold",
    appBar: buildCompactAppBar("LectorOnlineTMO", "LectorOnlineTMO", true, [
      buildShareButton("bar"),
      {
        type: "IconButton",
        key: "btn_refresh_main",
        icon: "refresh",
        labelText: "Actualizar",
        labelTextEn: "Refresh",
        onPressed: {
          ui: [{ show: "main_loading" }, { hide: "main_catalog" }],
          event: "reload",
        },
      },
    ]),
    body: {
      type: "Column",
      flex: 1,
      children: [
        { ...scrollNode, flex: 1 },
        ...buildFilterSheets(state),
        buildShareSheet(shareTarget, inputs),
      ],
    },
    bottomNavigationBar: {
      type: "NavigationBar",
      value: activeTabKey,
      onChanged: "switchTab",
      items: [
        { key: "explore", icon: "home", label: "Explorar", labelEn: "Explore" },
        { key: "latest", icon: "schedule", label: "Recientes", labelEn: "Latest" },
        { key: "community", icon: "star", label: "Comunidad", labelEn: "Community" },
      ],
    },
  };
}

function renderDetailScreen(state: Record<string, unknown>): Record<string, unknown> {
  const detail = state.detail as MangaDetailResponse["data"] | undefined;
  const shareTarget = (state.share as { slug: string; title: string } | null) || null;
  const inputs = (state.inputs as Record<string, unknown>) || {};
  const listStats = state.detailStats as ListStatsResponse | null | undefined;
  const reviews = state.detailReviews as ReviewsResponse | null | undefined;
  const reactions = state.detailReactions as ReactionsResponse | null | undefined;
  const readSlugs = new Set(
    Array.isArray(state.detailReadSlugs) ? (state.detailReadSlugs as string[]) : [],
  );

  if (!detail) {
    return {
      type: "Scaffold",
      appBar: buildCompactAppBar("Cargando...", "Loading...", false),
      body: {
        type: "SingleChildScrollView",
        key: "detail_loading_scroll",
        children: [
          {
            type: "Column",
            padding: 16,
            gap: 12,
            children: [
              { type: "Skeleton", shape: "block", height: 200 },
              { type: "Skeleton", shape: "line", lines: 4 },
            ],
          },
        ],
      },
    };
  }

  const chapters = Array.isArray(detail.chapters) ? detail.chapters : [];
  const chapPage = typeof state.chapPage === "number" ? state.chapPage : 0;
  const startIdx = chapPage * CHAPTER_SLICE_SIZE;
  const visibleChapters = chapters.slice(startIdx, startIdx + CHAPTER_SLICE_SIZE);
  const resume = state.detailResume as ProgressResume | null | undefined;
  const firstOrResumeSlug =
    resume?.chapterSlug || (chapters.length > 0 ? chapters[chapters.length - 1].slug : null);
  const isNovelTitle = String(detail.type || "").toLowerCase().includes("novela");
  const totalReactions = countTotalReactions(reactions);

  const statBadges: Record<string, unknown>[] = [];
  if (listStats?.counts) {
    if (listStats.counts.leyendo > 0) {
      statBadges.push({
        type: "Badge",
        text: `Leyendo: ${listStats.counts.leyendo}`,
      });
    }
    if (listStats.counts.favorito > 0) {
      statBadges.push({
        type: "Badge",
        text: `Favoritos: ${listStats.counts.favorito}`,
      });
    }
  }
  if (reviews && reviews.count > 0 && typeof reviews.average === "number") {
    statBadges.push({
      type: "Badge",
      text: `★ ${reviews.average.toFixed(1)} (${reviews.count})`,
    });
  }
  if (totalReactions > 0) {
    statBadges.push({
      type: "Badge",
      text: `👍 ${totalReactions}`,
    });
  }

  const kids: Record<string, unknown>[] = [
    {
      type: "Row",
      gap: 16,
      crossAxisAlignment: "start",
      stackOnNarrow: false,
      children: [
        {
          type: "Card",
          flush: true,
          radius: "medium",
          width: 120,
          children: [
            safeImageProps(detail.cover, {
              type: "Image",
              aspect: "2:3",
              fit: "cover",
              alt: detail.title,
              fallback: buildCoverFallback(detail.title),
            }),
          ],
        },
        {
          type: "Column",
          flex: 1,
          gap: 8,
          crossAxisAlignment: "start",
          children: [
            { type: "Text", text: detail.title, style: "h3", maxLines: 3 },
            {
              type: "Row",
              wrap: true,
              gap: 8,
              children: [
                { type: "Badge", text: detail.type || "Manga", color: "primary" },
                { type: "Badge", text: detail.status || "En curso" },
                ...(detail.adult ? [{ type: "Badge", text: "+18", color: "error" }] : []),
              ],
            },
            ...(statBadges.length > 0
              ? [
                  {
                    type: "Row",
                    wrap: true,
                    gap: 8,
                    children: statBadges,
                  },
                ]
              : []),
            ...(detail.author
              ? [
                  {
                    type: "Text",
                    text: `Autor: ${detail.author}`,
                    textEn: `Author: ${detail.author}`,
                    style: "caption",
                    color: "muted",
                  },
                ]
              : []),
            ...(firstOrResumeSlug
              ? [
                  {
                    type: "ElevatedButton",
                    key: "btn_start_read",
                    icon: "play",
                    autofocus: true,
                    labelText: resume?.cap
                      ? `Continuar Cap. ${resume.cap}`
                      : isNovelTitle
                        ? "Leer novela"
                        : "Leer primer capítulo",
                    labelTextEn: resume?.cap
                      ? `Continue Ch. ${resume.cap}`
                      : isNovelTitle
                        ? "Read novel"
                        : "Read first chapter",
                    onPressed: {
                      event: "openChapter",
                      arg: firstOrResumeSlug,
                    },
                  },
                ]
              : []),
          ],
        },
      ],
    },
  ];

  if (detail.synopsis) {
    kids.push({
      type: "Card",
      key: "detail_synopsis_card",
      variant: "outlined",
      canRequestFocus: true,
      padding: 12,
      children: [
        {
          type: "Text",
          text: detail.synopsis,
          style: "p",
          maxLines: 8,
        },
      ],
    });
  }

  kids.push({
    type: "Text",
    text: `Capítulos (${chapters.length})`,
    textEn: `Chapters (${chapters.length})`,
    style: "h4",
  });

  if (visibleChapters.length === 0) {
    kids.push({
      type: "emptyState",
      icon: "list",
      title: "Sin capítulos disponibles",
      titleEn: "No chapters available",
      text: "Este título aún no tiene capítulos publicados.",
      textEn: "This title has no published chapters yet.",
    });
  } else {
    visibleChapters.forEach((ch) => {
      const isRead = readSlugs.has(ch.slug) || readSlugs.has(String(ch.number));
      const countText = isNovelTitle
        ? "Texto"
        : `${ch.page_count || "?"} págs`;
      const countTextEn = isNovelTitle
        ? "Novel"
        : `${ch.page_count || "?"} pages`;
      kids.push({
        type: "ListTile",
        key: `ch_${sanitizeKinoId(ch.slug)}`,
        dense: true,
        title: `Capítulo ${ch.number}${ch.title ? ` — ${ch.title}` : ""}`,
        titleEn: `Chapter ${ch.number}${ch.title ? ` — ${ch.title}` : ""}`,
        subtitle: `${(ch.lang || detail.lang || "es").toUpperCase()} · ${countText}${isRead ? " · Leído" : ""}`,
        subtitleEn: `${(ch.lang || detail.lang || "es").toUpperCase()} · ${countTextEn}${isRead ? " · Read" : ""}`,
        trailing: { type: "Icon", name: isRead ? "check" : "arrow_forward" },
        onTap: {
          event: "openChapter",
          arg: ch.slug,
        },
      });
    });

    if (chapters.length > CHAPTER_SLICE_SIZE) {
      kids.push({
        type: "Row",
        gap: 8,
        mainAxisAlignment: "spaceBetween",
        children: [
          ...(chapPage > 0
            ? [
                {
                  type: "TextButton",
                  key: "btn_chap_prev",
                  icon: "arrow_back",
                  labelText: "Anteriores",
                  labelTextEn: "Previous",
                  onPressed: { event: "setChapPage", arg: String(chapPage - 1) },
                },
              ]
            : [{ type: "Spacer" }]),
          ...(startIdx + CHAPTER_SLICE_SIZE < chapters.length
            ? [
                {
                  type: "TextButton",
                  key: "btn_chap_next",
                  icon: "arrow_forward",
                  labelText: "Más capítulos",
                  labelTextEn: "More chapters",
                  onPressed: { event: "setChapPage", arg: String(chapPage + 1) },
                },
              ]
            : []),
        ],
      });
    }
  }

  return {
    type: "Scaffold",
    appBar: buildCompactAppBar(detail.title, detail.title, false, [
      buildShareButton("title"),
    ]),
    body: {
      type: "Column",
      flex: 1,
      children: [
        {
          type: "SingleChildScrollView",
          key: "detail_scroll",
          flex: 1,
          children: [
            {
              type: "Column",
              padding: 16,
              gap: 12,
              children: kids,
            },
          ],
        },
        buildShareSheet(shareTarget, inputs),
      ],
    },
  };
}

function renderReaderScreen(state: Record<string, unknown>): Record<string, unknown> {
  const chapter = state.chapter as ChapterDetailResponse | undefined;
  const mode: "strip" | "paged" =
    state.readerMode === "paged" || state.readerMode === "strip"
      ? state.readerMode
      : getDefaultReaderMode();
  const rtl = typeof state.rtl === "boolean" ? state.rtl : getDefaultRtl();
  const sliceIndex = typeof state.pageSlice === "number" ? state.pageSlice : 0;
  const chapterComments = Array.isArray(state.chapterComments)
    ? (state.chapterComments as ChapterCommentItem[])
    : [];
  const showComments = state.showComments === true;
  const reportedSlug =
    typeof state.reportedChapterSlug === "string" ? state.reportedChapterSlug : "";

  if (!chapter?.data) {
    return {
      type: "Scaffold",
      appBar: buildCompactAppBar("Lector", "Reader", false),
      body: {
        type: "SingleChildScrollView",
        key: "reader_loading_scroll",
        children: [
          {
            type: "Column",
            padding: 16,
            gap: 12,
            children: [
              { type: "Skeleton", shape: "block", height: 320 },
              { type: "Skeleton", shape: "block", height: 320 },
            ],
          },
        ],
      },
    };
  }

  const d = chapter.data;
  const allPages = Array.isArray(d.pages) ? d.pages : [];
  const novelParagraphs = allPages.length === 0 ? extractNovelParagraphs(d.text_content) : [];
  const isNovel = allPages.length === 0 && novelParagraphs.length > 0;

  const start = sliceIndex * (isNovel ? NOVEL_PARAGRAPHS_PER_SLICE : PAGE_SLICE_SIZE);
  const slicePages = allPages.slice(start, start + PAGE_SLICE_SIZE);
  const sliceParagraphs = novelParagraphs.slice(start, start + NOVEL_PARAGRAPHS_PER_SLICE);
  const titleText = `${d.manga?.title || "Manga"} · Cap. ${d.number}`;
  const titleEn = `${d.manga?.title || "Manga"} · Ch. ${d.number}`;

  const actions: Record<string, unknown>[] = [];
  if (!isNovel && allPages.length > 0) {
    actions.push({
      type: "IconButton",
      key: "btn_toggle_mode",
      icon: mode === "strip" ? "list" : "visibility",
      labelText: mode === "strip" ? "Modo páginas" : "Modo cascada",
      labelTextEn: mode === "strip" ? "Paged mode" : "Strip mode",
      onPressed: "toggleReaderMode",
    });
    if (mode === "paged") {
      actions.push({
        type: "IconButton",
        key: "btn_toggle_rtl",
        icon: rtl ? "arrow_back" : "arrow_forward",
        labelText: rtl ? "Der → Izq" : "Izq → Der",
        labelTextEn: rtl ? "RTL" : "LTR",
        onPressed: "toggleRtl",
      });
    }
  }
  if (chapterComments.length > 0) {
    actions.push({
      type: "IconButton",
      key: "btn_toggle_comments",
      icon: "mood",
      labelText: `Comentarios (${chapterComments.length})`,
      labelTextEn: `Comments (${chapterComments.length})`,
      onPressed: "toggleComments",
    });
  }

  const totalUnits = isNovel ? novelParagraphs.length : allPages.length;
  const unitSize = isNovel ? NOVEL_PARAGRAPHS_PER_SLICE : PAGE_SLICE_SIZE;

  const navFooter: Record<string, unknown> = {
    type: "Row",
    padding: 12,
    gap: 8,
    mainAxisAlignment: "spaceBetween",
    children: [
      ...(chapter.nav?.prev?.slug
        ? [
            {
              type: "TextButton",
              key: "btn_prev_chap",
              icon: "arrow_back",
              labelText: `Cap. ${chapter.nav.prev.number}`,
              labelTextEn: `Ch. ${chapter.nav.prev.number}`,
              onPressed: { event: "openChapter", arg: chapter.nav.prev.slug },
            },
          ]
        : [{ type: "Spacer" }]),
      ...(start + unitSize < totalUnits
        ? [
            {
              type: "ElevatedButton",
              key: "btn_next_slice",
              labelText: isNovel
                ? `Parte ${sliceIndex + 2}`
                : `Págs ${start + unitSize + 1}–${Math.min(totalUnits, start + unitSize * 2)}`,
              labelTextEn: isNovel
                ? `Part ${sliceIndex + 2}`
                : `Pages ${start + unitSize + 1}–${Math.min(totalUnits, start + unitSize * 2)}`,
              onPressed: { event: "setPageSlice", arg: String(sliceIndex + 1) },
            },
          ]
        : []),
      ...(chapter.nav?.next?.slug
        ? [
            {
              type: "ElevatedButton",
              key: "btn_next_chap",
              icon: "arrow_forward",
              labelText: `Cap. ${chapter.nav.next.number}`,
              labelTextEn: `Ch. ${chapter.nav.next.number}`,
              onPressed: { event: "openChapter", arg: chapter.nav.next.slug },
            },
          ]
        : []),
    ],
  };

  const commentsBlock: Record<string, unknown>[] =
    showComments && chapterComments.length > 0
      ? [
          {
            type: "Text",
            text: `Comentarios del capítulo (${chapterComments.length})`,
            textEn: `Chapter comments (${chapterComments.length})`,
            style: "h4",
          },
          ...chapterComments.slice(0, 6).map((c) => ({
            type: "Card",
            key: `ch_cmt_${c.id}`,
            variant: "outlined",
            canRequestFocus: true,
            padding: 12,
            children: [
              {
                type: "Column",
                gap: 4,
                children: [
                  {
                    type: "Text",
                    text: `${c.author}${c.pinned ? " · Fijado" : ""}`,
                    textEn: `${c.author}${c.pinned ? " · Pinned" : ""}`,
                    style: "label",
                  },
                  {
                    type: "Text",
                    text: c.body.slice(0, 260),
                    style: "p",
                  },
                ],
              },
            ],
          })),
        ]
      : [];

  // Modo Novela (texto completo cuando pages está vacío y existe text_content)
  if (isNovel) {
    return {
      type: "Scaffold",
      appBar: buildCompactAppBar(titleText, titleEn, false, actions),
      body: {
        type: "SingleChildScrollView",
        key: `reader_novel_${sanitizeKinoId(d.slug)}_${sliceIndex}`,
        flex: 1,
        onScroll: "readerScrolled",
        children: [
          {
            type: "Column",
            padding: 16,
            gap: 12,
            children: [
              {
                type: "Card",
                key: `novel_hdr_${sanitizeKinoId(d.slug)}`,
                variant: "outlined",
                canRequestFocus: true,
                padding: 12,
                children: [
                  {
                    type: "Column",
                    gap: 4,
                    children: [
                      {
                        type: "Row",
                        gap: 8,
                        children: [
                          { type: "Badge", text: "Novela", color: "primary" },
                          {
                            type: "Badge",
                            text: `${start + 1}–${start + sliceParagraphs.length} de ${novelParagraphs.length}`,
                          },
                        ],
                      },
                      ...(d.title
                        ? [
                            {
                              type: "Text",
                              text: d.title,
                              style: "h4",
                            },
                          ]
                        : []),
                    ],
                  },
                ],
              },
              ...sliceParagraphs.map((para, idx) => ({
                type: "Text",
                key: `np_${sliceIndex}_${idx}`,
                text: para,
                style: "p",
                canRequestFocus: true,
              })),
              navFooter,
              ...commentsBlock,
            ],
          },
        ],
      },
    };
  }

  // Capítulo sin imágenes ni texto (ofrece reporte explícito de imágenes caídas)
  if (slicePages.length === 0) {
    const alreadyReported = reportedSlug === d.slug;
    return {
      type: "Scaffold",
      appBar: buildCompactAppBar(titleText, titleEn, false, actions),
      body: {
        type: "SingleChildScrollView",
        key: "reader_empty_scroll",
        children: [
          {
            type: "Column",
            padding: 16,
            gap: 12,
            children: [
              {
                type: "emptyState",
                icon: "warning",
                title: "Sin imágenes disponibles",
                titleEn: "No images available",
                text: "Este capítulo no devolvió páginas ni texto legibles.",
                textEn: "This chapter returned no readable pages or text.",
              },
              alreadyReported
                ? {
                    type: "Badge",
                    text: "Reporte enviado a LectorOnlineTMO",
                    color: "primary",
                  }
                : {
                    type: "ElevatedButton",
                    key: "btn_report_broken",
                    icon: "warning",
                    labelText: "Reportar imágenes caídas",
                    labelTextEn: "Report broken images",
                    onPressed: {
                      event: "reportBrokenChapter",
                      arg: d.slug,
                    },
                  },
              navFooter,
              ...commentsBlock,
            ],
          },
        ],
      },
    };
  }

  let readerBody: Record<string, unknown>;
  if (mode === "paged" && slicePages.length >= 2) {
    readerBody = {
      type: "Column",
      flex: 1,
      children: [
        {
          type: "pages",
          key: `reader_pages_${sanitizeKinoId(d.slug)}_${sliceIndex}`,
          flex: 1,
          reverse: rtl,
          progress: "bar",
          onPageChanged: "readerPageChanged",
          children: slicePages.map((url, i) => ({
            type: "SingleChildScrollView",
            key: `pz_${sliceIndex}_${i}`,
            zoom: true,
            children: [
              safeImageProps(url, {
                type: "Image",
                fit: "width",
                aspect: "2:3",
                alt: `Página ${start + i + 1}`,
                altEn: `Page ${start + i + 1}`,
                fallback: {
                  type: "Stack",
                  color: "surfaceVariant",
                  children: [
                    { type: "Text", text: `Pág. ${start + i + 1}`, style: "h4", color: "muted" },
                  ],
                },
              }),
            ],
          })),
        },
        navFooter,
      ],
    };
  } else {
    readerBody = {
      type: "SingleChildScrollView",
      key: `reader_strip_${sanitizeKinoId(d.slug)}_${sliceIndex}`,
      flex: 1,
      zoom: true,
      onScroll: "readerScrolled",
      children: [
        {
          type: "Column",
          crossAxisAlignment: "center",
          gap: 4,
          children: [
            ...slicePages.map((url, i) =>
              safeImageProps(url, {
                type: "Image",
                key: `sp_${sliceIndex}_${i}`,
                fit: "width",
                aspect: "2:3",
                alt: `Página ${start + i + 1}`,
                altEn: `Page ${start + i + 1}`,
                fallback: {
                  type: "Stack",
                  color: "surfaceVariant",
                  children: [
                    { type: "Text", text: `Pág. ${start + i + 1}`, style: "h4", color: "muted" },
                  ],
                },
              }),
            ),
            navFooter,
            ...commentsBlock,
          ],
        },
      ],
    };
  }

  return {
    type: "Scaffold",
    appBar: buildCompactAppBar(titleText, titleEn, false, actions),
    body: readerBody,
  };
}

type ScreenContextArg = Parameters<KinoScreenFn>[0];
type ScreenEventArg = Parameters<KinoScreenEventFn>[0];

export const screen = withExportMiddleware(
  "screen",
  async (_requestId: string, context?: Partial<ScreenContextArg>) => {
    const routeName = context?.route?.name || "main";
    const state = (context?.state as Record<string, unknown>) || {};
    if (routeName === "detail") return renderDetailScreen(state);
    if (routeName === "reader") return renderReaderScreen(state);
    return renderMainScreen(state);
  },
);

async function loadMainCatalog(
  state: Record<string, unknown>,
  page = 1,
  options: { useQuickSearch?: boolean } = {},
): Promise<{ statePatch: Record<string, unknown>; toast?: string }> {
  const order = (state.order as MangaOrder) || "views_today";
  const lang = (state.lang as string) || getConfiguredCatalogLang();
  const genre = (state.genre as string) || "";
  const q = typeof state.q === "string" ? state.q.trim() : "";

  const shouldUseQuickSearch =
    Boolean(options.useQuickSearch && q && !genre && page === 1);

  const [catalogResult, reading, genresResult] = await Promise.allSettled([
    shouldUseQuickSearch
      ? tmoClient.quickSearch({ q, lang })
      : tmoClient.getMangas({
          order: q && order === "views_today" ? "date" : order,
          genre: genre || undefined,
          lang,
          page,
          perPage: 12,
          search: q || undefined,
        }),
    listReadingProgress(),
    Array.isArray(state.genresList) && state.genresList.length > 0
      ? Promise.resolve(state.genresList as GenreOption[])
      : tmoClient.getGenres(lang),
  ]);

  if (catalogResult.status === "rejected") {
    throw catalogResult.reason;
  }

  const rawResp = catalogResult.value;
  const respMeta =
    "meta" in rawResp ? (rawResp.meta as { current_page?: number; last_page?: number } | undefined) : undefined;
  let rawItems = rawResp.data || [];
  let hasNext = (respMeta?.current_page || 1) < (respMeta?.last_page || 1);

  // Si quickSearch vino vacío en página 1, intenta búsqueda paginada en /api/mangas?q=...
  if (shouldUseQuickSearch && rawItems.length === 0) {
    const fallbackList = await tmoClient.getMangas({
      order: "date",
      lang,
      page: 1,
      perPage: 12,
      search: q,
    });
    rawItems = fallbackList.data || [];
    hasNext = (fallbackList.meta?.current_page || 1) < (fallbackList.meta?.last_page || 1);
  }

  const showAdult = isAdultEnabled();
  const filtered = rawItems.filter((m) => showAdult || !m.adult);
  const prevItems = page > 1 && Array.isArray(state.items) ? (state.items as MangaListItem[]) : [];
  const merged = page > 1 ? [...prevItems, ...filtered] : filtered;

  return {
    statePatch: {
      loaded: true,
      cfRequired: false,
      errorMsg: "",
      page,
      items: merged.slice(0, 24),
      hasNext,
      reading: reading.status === "fulfilled" ? reading.value : [],
      ...(genresResult.status === "fulfilled" ? { genresList: genresResult.value } : {}),
    },
  };
}

async function fetchMangaExtras(slug: string): Promise<Record<string, unknown>> {
  const [statsRes, reviewsRes, reactionsRes, readRes] = await Promise.allSettled([
    tmoClient.getMangaListStats(slug),
    tmoClient.getMangaReviews(slug),
    tmoClient.getMangaReactions(slug),
    tmoClient.getMangaReadChapters(slug),
  ]);
  return {
    detailStats: statsRes.status === "fulfilled" ? statsRes.value : null,
    detailReviews: reviewsRes.status === "fulfilled" ? reviewsRes.value : null,
    detailReactions: reactionsRes.status === "fulfilled" ? reactionsRes.value : null,
    detailReadSlugs:
      readRes.status === "fulfilled" ? extractReadSlugs(readRes.value) : [],
  };
}

async function fetchCommunityBundle(lang: string): Promise<Record<string, unknown>> {
  const [groupsRes, rankingRes, highlightsRes, notificationsRes] = await Promise.allSettled([
    tmoClient.getGroups(),
    tmoClient.getRanking(),
    tmoClient.getCommentHighlights({ tab: "top", limit: 6, lang }),
    tmoClient.getNotifications(),
  ]);
  return {
    groups: groupsRes.status === "fulfilled" ? groupsRes.value.data || [] : [],
    ranking: rankingRes.status === "fulfilled" ? rankingRes.value.data || [] : [],
    highlights:
      highlightsRes.status === "fulfilled" && highlightsRes.value
        ? highlightsRes.value.data || []
        : [],
    notifications:
      notificationsRes.status === "fulfilled" && notificationsRes.value
        ? notificationsRes.value.data || []
        : [],
  };
}

export const screenEvent = withExportMiddleware(
  "screenEvent",
  async (
    requestId: string,
    event: Partial<ScreenEventArg>,
    context?: Partial<ScreenContextArg>,
  ) => {
    const name = event?.name || "";
    const ev = event as Partial<ScreenEventArg> & {
      route?: { name?: string; args?: Record<string, unknown>; params?: Record<string, unknown> };
    };
    const state = (ev?.state ?? context?.state ?? {}) as Record<string, unknown>;
    const installed = (ev?.installed ?? context?.installed ?? {}) as Record<string, boolean>;
    const routeObj = ev?.route ?? (context?.route as {
      name?: string;
      args?: Record<string, unknown>;
      params?: Record<string, unknown>;
    });
    const routeArgs = (routeObj?.args ?? routeObj?.params) as Record<string, unknown> | undefined;

    try {
      if (name === "goBack") {
        return { route: { pop: true } };
      }

      // 1. Compartir en Kino Social
      if (name === "openShare" || name === "sendShare") {
        return await handleShareEvent(
          name,
          event.value,
          event.arg,
          state,
          installed,
          requestId,
        );
      }

      // 2. Apertura inicial o deep-link desde Home / Tarjeta compartida (openFrom.routes)
      if (name === "open") {
        const deepSlug =
          typeof routeArgs?.open === "string"
            ? routeArgs.open
            : typeof routeArgs?.slug === "string"
              ? routeArgs.slug
              : null;

        if (deepSlug) {
          const [detailResp, resume, extras] = await Promise.all([
            tmoClient.getMangaDetail(deepSlug),
            getMangaProgress(deepSlug),
            fetchMangaExtras(deepSlug),
          ]);
          void tmoClient.trackView("manga", deepSlug);
          return {
            state: {
              loaded: true,
              detail: detailResp.data,
              detailResume: resume,
              chapPage: 0,
              ...extras,
            },
            route: { push: "detail", params: { slug: deepSlug } },
          };
        }

        const loaded = await loadMainCatalog(state, 1);
        return {
          state: loaded.statePatch,
          ui: [{ hide: "main_loading" }, { show: "main_catalog" }],
        };
      }

      // 3. Cambio de pestañas en NavigationBar
      if (name === "switchTab") {
        const nextTab = resolveTabKey(event.value);
        const lang = (state.lang as string) || getConfiguredCatalogLang();
        const patch: Record<string, unknown> = { tab: nextTab };
        if (nextTab === "latest" && !Array.isArray(state.latest)) {
          const latest = await tmoClient.getLatestChapters({
            lang,
            type: (state.latestType as LatestChapterType) || "all",
            page: 1,
            perPage: 24,
          });
          const showAdult = isAdultEnabled();
          patch.latest = (latest.data || []).filter((c) => showAdult || !c.adult);
        }
        if (nextTab === "community" && !Array.isArray(state.groups)) {
          Object.assign(patch, await fetchCommunityBundle(lang));
        }
        return { state: patch };
      }

      if (name === "loadLatest" || name === "setLatestType") {
        const latestType: LatestChapterType =
          name === "setLatestType"
            ? ((String(event.arg || "all") as LatestChapterType) || "all")
            : ((state.latestType as LatestChapterType) || "all");
        const latest = await tmoClient.getLatestChapters({
          lang: (state.lang as string) || getConfiguredCatalogLang(),
          type: latestType,
          page: 1,
          perPage: 24,
        });
        const showAdult = isAdultEnabled();
        return {
          state: {
            latestType,
            latest: (latest.data || []).filter((c) => showAdult || !c.adult),
          },
        };
      }

      if (name === "loadCommunity") {
        const lang = (state.lang as string) || getConfiguredCatalogLang();
        return {
          state: await fetchCommunityBundle(lang),
        };
      }

      // 4. Búsqueda y filtros
      if (name === "search" || name === "reload") {
        const nextQuery =
          name === "search" && typeof event.value === "string"
            ? event.value
            : (state.q as string) || "";
        const nextState = { ...state, q: nextQuery };
        const loaded = await loadMainCatalog(nextState, 1, {
          useQuickSearch: name === "search" && nextQuery.trim().length > 0,
        });
        return {
          state: { q: nextQuery, ...loaded.statePatch },
          ui: [{ hide: "main_loading" }, { show: "main_catalog" }],
        };
      }

      if (name === "filterGenreQuery") {
        return { state: { gq: String(event.value ?? "") } };
      }

      if (name === "setOrder" || name === "setGenre" || name === "setLang") {
        const nextState = { ...state };
        if (name === "setOrder") nextState.order = String(event.arg || "views_today");
        if (name === "setGenre") nextState.genre = String(event.arg || "");
        if (name === "setLang") {
          nextState.lang = String(event.arg || "es");
          nextState.genresList = undefined;
        }
        const loaded = await loadMainCatalog(nextState, 1);
        return {
          state: {
            order: nextState.order,
            genre: nextState.genre,
            lang: nextState.lang,
            ...loaded.statePatch,
          },
          ui: [{ hide: "main_loading" }, { show: "main_catalog" }],
        };
      }

      if (name === "nextPage") {
        const nextPageNum = (typeof state.page === "number" ? state.page : 1) + 1;
        const loaded = await loadMainCatalog(state, nextPageNum);
        return {
          state: loaded.statePatch,
          ui: [{ hide: "main_loading" }, { show: "main_catalog" }],
        };
      }

      // 5. Verificación Cloudflare con visualBrowser (solo desde pulsación de la persona)
      if (name === "verifyCloudflare") {
        if (typeof kino === "undefined" || !kino.visualBrowser?.available) {
          return {
            toast: "Este dispositivo no tiene navegador visual. Pega las cookies en Ajustes.",
            toastEn: "This device lacks visual browser. Paste cookies in Settings.",
          };
        }
        const chosenUa = getConfiguredVisualBrowserUserAgent();
        const vb = await kino.visualBrowser.open({
          url: BASE_URL + "/",
          title: "Verificación LectorOnlineTMO",
          collect: {
            cookies: ["cf_clearance", "__cf_bm", "cf_chl_rc_m", "XSRF-TOKEN", "lectortmo_session"],
            storeAs: {
              setting: "cookieHeader",
              spill: ["cookieHeader2", "cookieHeader3"],
              format: "header",
              thenEvent: "cfVerified",
            },
          },
          userAgent: chosenUa,
          timeoutMs: 300000,
        });
        if (vb.status === "closed") {
          return {
            toast: "Ventana cerrada sin pulsar Listo. Intenta de nuevo y pulsa Listo cuando cargue.",
            toastEn: "Window closed before tapping Done. Try again and tap Done once loaded.",
          };
        }
        if (vb.status === "timeout") {
          return {
            toast: "Se agotó el tiempo. Intenta de nuevo y pulsa Listo al cargar la portada.",
            toastEn: "Timed out. Try again and tap Done when the homepage loads.",
          };
        }
        if (!vb.stored) {
          return {
            toast: "No se detectaron cookies aún. Espera que cargue el sitio antes de pulsar Listo.",
            toastEn: "No cookies captured yet. Wait for the site to finish loading before Done.",
          };
        }
        if (vb.userAgent && typeof kino.storage?.set === "function") {
          kino.storage.set("cf_user_agent", vb.userAgent);
        }
        markCfStatus("clear");
        try {
          kino.cookies?.clear?.();
        } catch {
          /* noop */
        }
        return {
          toast: "Verificación lista, cargando catálogo...",
          toastEn: "Verification done, loading catalog...",
        };
      }

      if (name === "cfVerified") {
        const loaded = await loadMainCatalog(state, 1);
        return {
          state: loaded.statePatch,
          ui: [{ hide: "main_loading" }, { show: "main_catalog" }],
          toast: "Acceso verificado",
          toastEn: "Access verified",
        };
      }

      // 6. Abrir ficha de manga o reanudar lectura
      if (name === "openManga") {
        const slug = String(event.arg || "");
        if (!slug) return null;
        const [detailResp, resume, extras] = await Promise.all([
          tmoClient.getMangaDetail(slug),
          getMangaProgress(slug),
          fetchMangaExtras(slug),
        ]);
        void tmoClient.trackView("manga", slug);
        return {
          state: {
            detail: detailResp.data,
            detailResume: resume,
            chapPage: 0,
            ...extras,
          },
          ui: [{ hide: "main_loading" }, { show: "main_catalog" }],
          route: { push: "detail", params: { slug } },
        };
      }

      if (name === "resumeReading") {
        const slug = String(event.arg || "");
        const resume = await getMangaProgress(slug);
        if (resume?.chapterSlug) {
          const [chResp, commentsResp] = await Promise.all([
            tmoClient.getChapterDetail(resume.chapterSlug),
            tmoClient.getChapterComments(resume.chapterSlug),
          ]);
          const pageIdx = Math.max(0, (resume.pag || 1) - 1);
          const isNovel =
            (!chResp.data.pages || chResp.data.pages.length === 0) &&
            extractNovelParagraphs(chResp.data.text_content).length > 0;
          const unitSize = isNovel ? NOVEL_PARAGRAPHS_PER_SLICE : PAGE_SLICE_SIZE;
          const slice = Math.floor(pageIdx / unitSize);
          const localPage = pageIdx % unitSize;
          const mode = isNovel ? "strip" : resume.mode || getDefaultReaderMode();
          const sliceKey = `reader_pages_${sanitizeKinoId(chResp.data.slug)}_${slice}`;
          return {
            state: {
              chapter: chResp,
              chapterComments: commentsResp?.data || [],
              showComments: false,
              readerMode: mode,
              pageSlice: slice,
              currentPageIdx: pageIdx,
            },
            ui: [
              { hide: "main_loading" },
              { show: "main_catalog" },
              ...(!isNovel && mode === "paged"
                ? [{ set: { key: sliceKey, value: localPage } }]
                : []),
            ],
            route: { push: "reader", params: { slug: resume.chapterSlug } },
          };
        }
      }

      if (name === "setChapPage") {
        const nextChapPage = Math.max(0, Number(event.arg) || 0);
        return { state: { chapPage: nextChapPage } };
      }

      // 7. Abrir capítulo en el lector y guardar progreso (manga o novela)
      if (name === "openChapter") {
        const chapterSlug = String(event.arg || "");
        if (!chapterSlug) return null;
        const [chResp, commentsResp] = await Promise.all([
          tmoClient.getChapterDetail(chapterSlug),
          tmoClient.getChapterComments(chapterSlug),
        ]);
        void tmoClient.trackView("chapter", chapterSlug);

        const isNovel =
          (!chResp.data.pages || chResp.data.pages.length === 0) &&
          extractNovelParagraphs(chResp.data.text_content).length > 0;
        const novelCount = isNovel ? extractNovelParagraphs(chResp.data.text_content).length : 0;

        const mode = isNovel
          ? "strip"
          : state.readerMode === "paged" || state.readerMode === "strip"
            ? state.readerMode
            : getDefaultReaderMode();

        await saveMangaProgress({
          slug: chResp.data.manga.slug,
          title: chResp.data.manga.title,
          cover: chResp.data.manga.cover,
          chapterNumber: chResp.data.number,
          chapterSlug: chResp.data.slug,
          pageIndex: 0,
          totalPages: isNovel ? novelCount : chResp.data.pages?.length || chResp.data.page_count || 1,
          mode,
          totalChapters: chResp.data.manga.total_chapters || 1,
        });

        const isAlreadyReader = routeObj?.name === "reader";
        return {
          state: {
            chapter: chResp,
            chapterComments: commentsResp?.data || [],
            showComments: false,
            readerMode: mode,
            pageSlice: 0,
            currentPageIdx: 0,
          },
          ...(isAlreadyReader ? {} : { route: { push: "reader", params: { slug: chapterSlug } } }),
        };
      }

      // 8. Reportar capítulo sin imágenes (acción explícita de la persona)
      if (name === "reportBrokenChapter") {
        const chapterSlug = String(event.arg || "");
        if (!chapterSlug) return null;
        await tmoClient.reportBrokenChapter(chapterSlug, "images");
        return {
          state: { reportedChapterSlug: chapterSlug },
          toast: "Reporte enviado. Gracias por avisar.",
          toastEn: "Report sent. Thanks for letting us know.",
        };
      }

      // 9. Controles del lector y guardado de progreso exacto (scroll, novela o página)
      if (name === "toggleComments") {
        return { state: { showComments: !(state.showComments === true) } };
      }

      if (name === "toggleReaderMode") {
        const cur =
          state.readerMode === "paged" || state.readerMode === "strip"
            ? state.readerMode
            : getDefaultReaderMode();
        return { state: { readerMode: cur === "strip" ? "paged" : "strip" } };
      }

      if (name === "toggleRtl") {
        const cur = typeof state.rtl === "boolean" ? state.rtl : getDefaultRtl();
        return { state: { rtl: !cur } };
      }

      if (name === "setPageSlice") {
        return { state: { pageSlice: Math.max(0, Number(event.arg) || 0) } };
      }

      if (name === "readerScrolled" || name === "readerPageChanged") {
        const ch = state.chapter as ChapterDetailResponse | undefined;
        if (!ch?.data) return null;
        const novelParagraphs =
          !ch.data.pages || ch.data.pages.length === 0
            ? extractNovelParagraphs(ch.data.text_content)
            : [];
        const total = Math.max(
          1,
          ch.data.pages?.length || novelParagraphs.length || ch.data.page_count || 1,
        );
        const slice = typeof state.pageSlice === "number" ? state.pageSlice : 0;

        let pageIdx = 0;
        let scrollFraction: number | undefined;
        if (name === "readerScrolled") {
          scrollFraction = Math.max(0, Math.min(1, Number(event.value) || 0));
          pageIdx = Math.min(total - 1, Math.floor(scrollFraction * total));
        } else {
          const localIdx = Math.max(0, Number(event.value) || 0);
          pageIdx = Math.min(total - 1, slice * PAGE_SLICE_SIZE + localIdx);
        }

        await saveMangaProgress({
          slug: ch.data.manga.slug,
          title: ch.data.manga.title,
          cover: ch.data.manga.cover,
          chapterNumber: ch.data.number,
          chapterSlug: ch.data.slug,
          pageIndex: pageIdx,
          totalPages: total,
          scrollFraction,
          mode: name === "readerScrolled" ? "strip" : "paged",
          totalChapters: ch.data.manga.total_chapters || 1,
        });
        return null;
      }

      return null;
    } catch (err) {
      const normalized = normalizeError(err, requestId);
      logger.error(requestId, `screenEvent:${name}`, "handled_screen_error", {
        code: normalized.code,
        cloudflare: Boolean(normalized.isCloudflare),
      });
      const msg = isEnglishLang() ? normalized.userMessageEn : normalized.userMessageEs;
      return {
        state: {
          loaded: true,
          cfRequired: Boolean(normalized.isCloudflare),
          errorMsg: msg,
        },
        ui: [{ hide: "main_loading" }, { show: "main_catalog" }],
        toast: msg,
      };
    }
  },
);
