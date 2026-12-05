/**
 * Pantallas de Kino (apiVersion 14 + enhancements 20/22) para LectorOnlineTMO:
 *  - "main" (Portada): Explorar con búsqueda, filtros + Índice A–Z en BottomSheet, Seguir leyendo,
 *    Últimos capítulos y Comunidad (novedades, destacados, grupos interactivos y rankings Lectores/Uploaders).
 *  - "detail" (Ficha): Portada, sinopsis, idiomas alternativos (available_langs), géneros navegables,
 *    lista de capítulos paginada con créditos de scan, comentarios, relacionados y Compartir.
 *  - "reader" (Lector): Cascada vertical, modo páginas RTL/LTR y modo Novela, con créditos,
 *    cambio de idioma, descarga externa validada, comentarios y guardado exacto en kino.progress.
 */

import {
  GenreOption,
  getConfiguredCatalogLang,
  isAdultEnabled,
  isValidPublicHttpsUrl,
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
  GroupDetail,
  GroupItem,
  LatestChapterItem,
  ListStatsResponse,
  MangaDetailResponse,
  MangaIndexItem,
  MangaListItem,
  NotificationItem,
  RankingUser,
  ReactionsResponse,
  ReviewsResponse,
  UploadersRankingGroup,
  UploadersRankingUser,
} from "../types/api";
import {
  buildShortKinoKey,
  compactAzItems,
  compactChapterResponse,
  compactGroupDetail,
  compactMangaDetail,
  compactMangaItem,
  computeCatalogWindow,
  countTotalReactions,
  extractNovelParagraphs,
  extractReadSlugs,
  filterLatestByType,
  formatCreditLine,
  INDEX_LETTERS,
  MAX_STORED_CATALOG_ITEMS,
  MAX_VISIBLE_CATALOG_CARDS,
  mergeCatalogItems,
  resolveEffectiveReaderMode,
  resolveHasNextPage,
} from "./helpers";
import { buildShareButton, buildShareSheet, handleShareEvent } from "./share";

const PAGE_SLICE_SIZE = 40;
const CHAPTER_SLICE_SIZE = 35;
const NOVEL_PARAGRAPHS_PER_SLICE = 24;
const AZ_PAGE_SIZE = 10;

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

function getConfiguredReaderMode(): string {
  try {
    if (typeof kino !== "undefined" && kino.config) {
      const val = kino.config.get("readerMode");
      if (val === "paged" || val === "strip" || val === "auto") return val;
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
  const initials =
    String(title || "TMO")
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

function buildCardCoverFallback(title: string): Record<string, unknown> {
  const initials =
    String(title || "TMO")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0] || "")
      .join("")
      .toUpperCase() || "TMO";
  return {
    type: "Text",
    text: initials,
    style: "h3",
    color: "muted",
    textAlign: "center",
  };
}

function buildMangaCard(
  item: MangaListItem,
  keyPrefix = "card",
): Record<string, unknown> {
  return {
    type: "Card",
    key: `${keyPrefix}_${sanitizeKinoId(item.slug)}`,
    flush: true,
    radius: "medium",
    span: { compact: 6, medium: 4, expanded: 3 },
    onTap: {
      event: "openManga",
      arg: item.slug,
    },
    children: [
      safeImageProps(item.cover, {
        type: "Image",
        aspect: "2:3",
        fit: "cover",
        alt: item.title,
        fallback: buildCardCoverFallback(item.title),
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
  const azLetter = typeof state.azLetter === "string" && state.azLetter ? state.azLetter : "A";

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

  // Fila de filtros compacta (abre BottomSheets + Directorio A–Z)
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
      {
        type: "TextButton",
        key: "btn_az_index",
        icon: "list",
        radius: "full",
        labelText: "Índice A–Z",
        labelTextEn: "A–Z Index",
        onPressed: {
          event: "openAzIndex",
          arg: azLetter,
        },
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

  // Esqueleto de carga (se muestra solo al cambiar filtros/búsqueda/recarga, nunca al paginar)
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
        children: [0, 1].map((i) => ({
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

  // Rejilla de catálogo principal (ventana deslizante de máx 60 tarjetas para respetar 600 nodos)
  const catalogChildren: Record<string, unknown>[] = [];
  if (items.length > 0) {
    const windowInfo = computeCatalogWindow(
      items.length,
      Number(state.catalogOffset) || 0,
      MAX_VISIBLE_CATALOG_CARDS,
    );
    const visibleItems = items.slice(windowInfo.start, windowInfo.end);

    if (windowInfo.hasPrev) {
      catalogChildren.push({
        type: "TextButton",
        key: "btn_catalog_prev",
        icon: "arrow_back",
        labelText: `Ver anteriores (${windowInfo.start})`,
        labelTextEn: `Show previous (${windowInfo.start})`,
        onPressed: {
          event: "shiftCatalogWindow",
          arg: "-12",
        },
      });
    }

    catalogChildren.push({
      type: "Row",
      wrap: true,
      gap: 12,
      children: visibleItems.map((item) => buildMangaCard(item, "card")),
    });

    if (windowInfo.hasNextWindow) {
      catalogChildren.push({
        type: "TextButton",
        key: "btn_catalog_next_window",
        icon: "arrow_forward",
        labelText: `Ver siguientes cargados (${items.length - windowInfo.end})`,
        labelTextEn: `Show next loaded (${items.length - windowInfo.end})`,
        onPressed: {
          event: "shiftCatalogWindow",
          arg: "12",
        },
      });
    } else if (hasNext) {
      catalogChildren.push({
        type: "ElevatedButton",
        key: "btn_next_page",
        icon: "arrow_forward",
        labelText: "Cargar más mangas",
        labelTextEn: "Load more manga",
        onPressed: {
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
  const rawLatest = Array.isArray(state.latest) ? (state.latest as LatestChapterItem[]) : [];
  const latestType = (state.latestType as LatestChapterType) || "all";
  const latest = filterLatestByType(rawLatest, latestType, isAdultEnabled());
  const latestError = typeof state.latestError === "string" ? state.latestError : "";
  const activeTypeOpt =
    LATEST_TYPE_OPTIONS.find((opt) => opt.value === latestType) || LATEST_TYPE_OPTIONS[0];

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
        ui: [{ show: "latest_loading" }, { hide: "latest_list" }],
        event: "setLatestType",
        arg: opt.value,
      },
    })),
  };

  const loadingBox: Record<string, unknown> = {
    type: "Column",
    key: "latest_loading",
    hidden: true,
    gap: 8,
    children: [0, 1, 2, 3].map((i) => ({
      type: "Skeleton",
      key: `sk_lat_${i}`,
      shape: "block",
      height: 64,
    })),
  };

  const listChildren: Record<string, unknown>[] = [];
  if (latestError) {
    listChildren.push({
      type: "MaterialBanner",
      key: "lat_err_banner",
      role: "error",
      text: latestError,
      action: {
        label: "Reintentar",
        labelEn: "Retry",
        onTap: {
          ui: [{ show: "latest_loading" }, { hide: "latest_list" }],
          event: "loadLatest",
        },
      },
    });
  }

  if (latest.length === 0) {
    listChildren.push(
      {
        type: "emptyState",
        icon: "schedule",
        title: `Capítulos recientes · ${activeTypeOpt.labelEs}`,
        titleEn: `Latest chapters · ${activeTypeOpt.labelEn}`,
        text: "No hay capítulos recientes para este filtro o aún no se han cargado.",
        textEn: "No recent chapters for this filter or not loaded yet.",
      },
      {
        type: "ElevatedButton",
        key: "btn_load_latest",
        icon: "refresh",
        labelText: "Cargar recientes",
        labelTextEn: "Load latest",
        onPressed: {
          ui: [{ show: "latest_loading" }, { hide: "latest_list" }],
          event: "loadLatest",
        },
      },
    );
  } else {
    if (latestType !== "all") {
      listChildren.push({
        type: "Text",
        text: `Mostrando: ${activeTypeOpt.labelEs} (${latest.length}) · Toca un título para abrir su ficha`,
        textEn: `Showing: ${activeTypeOpt.labelEn} (${latest.length}) · Tap a title to open its details`,
        style: "caption",
        color: "muted",
        canRequestFocus: true,
      });
    }
    latest.slice(0, 14).forEach((ch, idx) => {
      listChildren.push({
        type: "ListTile",
        key: buildShortKinoKey("lat", ch.slug || ch.chapter_slug, `${idx}_${ch.chapter}`),
        dense: true,
        title: ch.title,
        subtitle: `${ch.type ? `${ch.type} · ` : ""}Último: Cap. ${ch.chapter}${ch.published_at ? ` · ${ch.published_at}` : ""}`,
        subtitleEn: `${ch.type ? `${ch.type} · ` : ""}Latest: Ch. ${ch.chapter}${ch.published_at ? ` · ${ch.published_at}` : ""}`,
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
          event: "openManga",
          arg: ch.slug,
        },
      });
    });
  }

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
          loadingBox,
          {
            type: "Column",
            key: "latest_list",
            hidden: false,
            gap: 8,
            children: listChildren,
          },
        ],
      },
    ],
  };
}

function buildCommunityTab(state: Record<string, unknown>): Record<string, unknown> {
  const groups = Array.isArray(state.groups) ? (state.groups as GroupItem[]) : [];
  const ranking = Array.isArray(state.ranking) ? (state.ranking as RankingUser[]) : [];
  const uploaderUsers = Array.isArray(state.uploaderUsers)
    ? (state.uploaderUsers as UploadersRankingUser[])
    : [];
  const uploaderGroups = Array.isArray(state.uploaderGroups)
    ? (state.uploaderGroups as UploadersRankingGroup[])
    : [];
  const rankingTab: "readers" | "uploaders" =
    state.rankingTab === "uploaders" ? "uploaders" : "readers";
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
    uploaderUsers.length > 0 ||
    highlights.length > 0 ||
    notifications.length > 0;

  if (!hasAny) {
    kids.push(
      {
        type: "emptyState",
        icon: "star",
        title: "Comunidad LectorOnlineTMO",
        titleEn: "LectorOnlineTMO Community",
        text: "Descubre novedades, comentarios destacados, grupos de scanlation y rankings.",
        textEn: "Discover updates, highlighted comments, scanlation groups, and rankings.",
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
          title: g.name,
          subtitle: g.description
            ? `${g.member_count || 0} miembros · ${g.description.slice(0, 60)}`
            : `${g.member_count || 0} miembros`,
          subtitleEn: g.description
            ? `${g.member_count || 0} members · ${g.description.slice(0, 60)}`
            : `${g.member_count || 0} members`,
          leading: {
            type: "CircleAvatar",
            text: g.name.slice(0, 2).toUpperCase(),
            ...(normalizeMediaUrl(g.logo, canUseHttpImages())
              ? { image: normalizeMediaUrl(g.logo, canUseHttpImages()) }
              : {}),
          },
          trailing: { type: "Icon", name: "arrow_forward" },
          onTap: {
            event: "openGroup",
            arg: g.slug,
          },
        });
      });
    }

    if (ranking.length > 0 || uploaderUsers.length > 0) {
      kids.push({
        type: "Row",
        wrap: true,
        gap: 8,
        children: [
          {
            type: rankingTab === "readers" ? "ElevatedButton" : "TextButton",
            key: "btn_rank_readers",
            icon: "star",
            radius: "full",
            labelText: "Lectores XP",
            labelTextEn: "Readers XP",
            onPressed: { event: "setRankingTab", arg: "readers" },
          },
          {
            type: rankingTab === "uploaders" ? "ElevatedButton" : "TextButton",
            key: "btn_rank_uploaders",
            icon: "upload",
            radius: "full",
            labelText: "Uploaders",
            labelTextEn: "Uploaders",
            onPressed: { event: "setRankingTab", arg: "uploaders" },
          },
        ],
      });

      if (rankingTab === "uploaders" && (uploaderUsers.length > 0 || uploaderGroups.length > 0)) {
        uploaderUsers.slice(0, 5).forEach((u, idx) => {
          kids.push({
            type: "ListTile",
            key: `up_u_${u.id}`,
            dense: true,
            canRequestFocus: true,
            title: `#${idx + 1} ${u.name}`,
            subtitle: `${u.mangas_count} series · ${u.chapters_count} capítulos`,
            subtitleEn: `${u.mangas_count} titles · ${u.chapters_count} chapters`,
            trailing: { type: "Badge", text: `${u.total} aportes` },
          });
        });
        if (uploaderGroups.length > 0) {
          kids.push({
            type: "Text",
            text: "Grupos más activos",
            textEn: "Top uploader groups",
            style: "h5",
          });
          uploaderGroups.slice(0, 4).forEach((ug, idx) => {
            kids.push({
              type: "ListTile",
              key: `up_g_${idx}`,
              dense: true,
              canRequestFocus: true,
              title: ug.name,
              subtitle: `${ug.chapters_count} capítulos publicados`,
              subtitleEn: `${ug.chapters_count} published chapters`,
              trailing: { type: "Badge", text: `${ug.chapters_count}` },
            });
          });
        }
      } else {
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

  // Asegura que +18 siga accesible sin buscar cuando showAdult === true
  let shownGenres = filteredGenres.slice(0, 18);
  if (showAdult && !gq && !shownGenres.some((g) => g.slug === "18")) {
    const adultGenre = filteredGenres.find((g) => g.slug === "18");
    if (adultGenre) {
      shownGenres = [shownGenres[0], adultGenre, ...shownGenres.slice(1, 17)].filter(Boolean);
    }
  }

  const azLetter = typeof state.azLetter === "string" && state.azLetter ? state.azLetter : "A";
  const azItems = Array.isArray(state.azItems) ? (state.azItems as MangaIndexItem[]) : [];
  const azCount = typeof state.azCount === "number" ? state.azCount : azItems.length;
  const azPage = typeof state.azPage === "number" ? state.azPage : 0;
  const azStart = azPage * AZ_PAGE_SIZE;
  const azVisible = azItems.slice(azStart, azStart + AZ_PAGE_SIZE);

  const azChildren: Record<string, unknown>[] = [
    {
      type: "Row",
      wrap: true,
      gap: 8,
      children: INDEX_LETTERS.map((l) => ({
        type: l === azLetter ? "ElevatedButton" : "TextButton",
        key: `az_let_${l === "#" ? "num" : l}`,
        radius: "full",
        labelText: l,
        labelTextEn: l,
        onPressed: { event: "loadAzLetter", arg: l },
      })),
    },
    {
      type: "Text",
      text: `Letra ${azLetter} · ${azCount} títulos`,
      textEn: `Letter ${azLetter} · ${azCount} titles`,
      style: "caption",
      color: "muted",
    },
  ];

  if (azVisible.length === 0) {
    azChildren.push({
      type: "Text",
      text: "Elige una letra arriba para listar títulos alfabéticamente.",
      textEn: "Pick a letter above to list titles alphabetically.",
      style: "p",
      color: "muted",
    });
  } else {
    azVisible.forEach((it, idx) => {
      azChildren.push({
        type: "ListTile",
        key: `az_it_${azStart + idx}_${sanitizeKinoId(it.slug)}`,
        dense: true,
        title: it.title || it.slug,
        trailing: { type: "Icon", name: "arrow_forward" },
        onTap: {
          ui: [{ close: "sheet_az_index" }],
          event: "openManga",
          arg: it.slug,
        },
      });
    });

    if (azItems.length > AZ_PAGE_SIZE) {
      azChildren.push({
        type: "Row",
        gap: 8,
        mainAxisAlignment: "spaceBetween",
        children: [
          ...(azPage > 0
            ? [
                {
                  type: "TextButton",
                  key: "btn_az_prev",
                  icon: "arrow_back",
                  labelText: "Anteriores",
                  labelTextEn: "Previous",
                  onPressed: { event: "setAzPage", arg: String(azPage - 1) },
                },
              ]
            : [{ type: "Spacer" }]),
          ...(azStart + AZ_PAGE_SIZE < azItems.length
            ? [
                {
                  type: "TextButton",
                  key: "btn_az_next",
                  icon: "arrow_forward",
                  labelText: "Siguientes",
                  labelTextEn: "Next",
                  onPressed: { event: "setAzPage", arg: String(azPage + 1) },
                },
              ]
            : []),
        ],
      });
    }
  }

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
        ...shownGenres.map((g) => ({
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
        ...(filteredGenres.length > shownGenres.length
          ? [
              {
                type: "Text",
                text: `Mostrando ${shownGenres.length} de ${filteredGenres.length}. Escribe arriba para buscar otro género.`,
                textEn: `Showing ${shownGenres.length} of ${filteredGenres.length}. Type above to search more.`,
                style: "caption",
                color: "muted",
              },
            ]
          : []),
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
    {
      type: "BottomSheet",
      key: "sheet_az_index",
      title: "Directorio A–Z",
      titleEn: "A–Z Directory",
      children: azChildren,
    },
  ];
}

function buildGroupDetailSheet(state: Record<string, unknown>): Record<string, unknown> {
  const group = state.groupDetail as GroupDetail | null | undefined;
  if (!group) {
    return {
      type: "BottomSheet",
      key: "sheet_group_detail",
      title: "Grupo de traducción",
      titleEn: "Scanlation group",
      children: [
        {
          type: "Text",
          text: "Selecciona un grupo para ver sus miembros y proyectos.",
          textEn: "Select a group to view its members and projects.",
          style: "p",
          color: "muted",
        },
      ],
    };
  }

  const children: Record<string, unknown>[] = [
    {
      type: "Row",
      wrap: true,
      gap: 8,
      children: [
        { type: "Badge", text: `${group.member_count || 0} miembros`, color: "primary" },
        { type: "Badge", text: `${group.chapters_count || 0} capítulos` },
      ],
    },
  ];

  if (group.description) {
    children.push({
      type: "Text",
      text: group.description,
      style: "p",
      canRequestFocus: true,
    });
  }

  if (Array.isArray(group.members) && group.members.length > 0) {
    const staffNames = group.members
      .slice(0, 5)
      .map((m) => (m.role ? `${m.name} (${m.role})` : m.name))
      .join(" · ");
    children.push({
      type: "Text",
      text: `Equipo: ${staffNames}`,
      textEn: `Staff: ${staffNames}`,
      style: "caption",
      color: "muted",
      canRequestFocus: true,
    });
  }

  const projects = Array.isArray(group.projects) ? group.projects : [];
  if (projects.length > 0) {
    children.push({
      type: "Text",
      text: `Proyectos (${projects.length})`,
      textEn: `Projects (${projects.length})`,
      style: "h5",
    });
    projects.slice(0, 6).forEach((p, idx) => {
      children.push({
        type: "ListTile",
        key: `grp_proj_${idx}_${sanitizeKinoId(p.slug)}`,
        dense: true,
        title: p.title || p.slug,
        subtitle: `${p.type || "Manga"} · ${p.total_chapters || 0} caps`,
        subtitleEn: `${p.type || "Manga"} · ${p.total_chapters || 0} ch`,
        trailing: { type: "Icon", name: "arrow_forward" },
        onTap: {
          ui: [{ close: "sheet_group_detail" }],
          event: "openManga",
          arg: p.slug,
        },
      });
    });
  } else {
    children.push({
      type: "Text",
      text: "Sin proyectos públicos listados.",
      textEn: "No public projects listed.",
      style: "caption",
      color: "muted",
    });
  }

  return {
    type: "BottomSheet",
    key: "sheet_group_detail",
    title: group.name,
    titleEn: group.name,
    children,
  };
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
        buildGroupDetailSheet(state),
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
  const mangaComments = Array.isArray(state.detailComments)
    ? (state.detailComments as ChapterCommentItem[])
    : [];
  const related = Array.isArray(state.detailRelated)
    ? (state.detailRelated as MangaListItem[])
    : [];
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
  const availableLangs = Array.isArray(detail.available_langs) ? detail.available_langs : [];
  const genres = Array.isArray(detail.genres) ? detail.genres : [];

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

  // Selector rápido de idioma si la serie tiene versiones en múltiples idiomas
  const switchableLangs = availableLangs.filter((l) => Boolean(l.slug));
  if (switchableLangs.length > 1) {
    kids.push({
      type: "Row",
      wrap: true,
      gap: 8,
      children: switchableLangs.map((l) => {
        const isCurrent = l.slug === detail.slug || l.code === detail.lang;
        const langSlug = l.slug || detail.slug;
        return {
          type: isCurrent ? "ElevatedButton" : "TextButton",
          key: `dlang_${sanitizeKinoId(langSlug)}`,
          icon: "language",
          radius: "full",
          labelText: l.name || l.code.toUpperCase(),
          labelTextEn: l.name || l.code.toUpperCase(),
          onPressed: {
            event: "openManga",
            arg: langSlug,
          },
        };
      }),
    });
  }

  // Géneros clicables para filtrar directamente en Explorar
  if (genres.length > 0) {
    kids.push({
      type: "Row",
      wrap: true,
      gap: 8,
      children: genres.slice(0, 8).map((g) => ({
        type: "TextButton",
        key: `dgen_${sanitizeKinoId(g.slug)}`,
        radius: "full",
        labelText: g.name,
        labelTextEn: g.name,
        onPressed: {
          event: "browseGenre",
          arg: g.slug,
        },
      })),
    });
  }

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
      const credit = formatCreditLine(ch.group_credit, ch.translator_credit);
      kids.push({
        type: "ListTile",
        key: `ch_${sanitizeKinoId(ch.slug)}`,
        dense: true,
        title: `Capítulo ${ch.number}${ch.title ? ` — ${ch.title}` : ""}`,
        titleEn: `Chapter ${ch.number}${ch.title ? ` — ${ch.title}` : ""}`,
        subtitle: `${(ch.lang || detail.lang || "es").toUpperCase()} · ${countText}${credit ? ` · ${credit}` : ""}${isRead ? " · Leído" : ""}`,
        subtitleEn: `${(ch.lang || detail.lang || "es").toUpperCase()} · ${countTextEn}${credit ? ` · ${credit}` : ""}${isRead ? " · Read" : ""}`,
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

  // Relacionados por género
  if (related.length > 0) {
    kids.push(
      {
        type: "Text",
        text: "Títulos relacionados",
        textEn: "Related titles",
        style: "h4",
      },
      {
        type: "SingleChildScrollView",
        key: "detail_related_rail",
        direction: "horizontal",
        children: [
          {
            type: "Row",
            gap: 12,
            children: related.slice(0, 6).map((rel) => ({
              type: "Card",
              key: `rel_${sanitizeKinoId(rel.slug)}`,
              width: 120,
              flush: true,
              radius: "medium",
              onTap: {
                event: "openManga",
                arg: rel.slug,
              },
              children: [
                safeImageProps(rel.cover, {
                  type: "Image",
                  aspect: "2:3",
                  fit: "cover",
                  alt: rel.title,
                  fallback: buildCoverFallback(rel.title),
                }),
                {
                  type: "Column",
                  padding: 8,
                  gap: 4,
                  children: [
                    {
                      type: "Text",
                      text: rel.title || rel.slug,
                      style: "label",
                      maxLines: 2,
                    },
                    {
                      type: "Text",
                      text: `${rel.type || "Manga"} · ${rel.total_chapters || 0} caps`,
                      textEn: `${rel.type || "Manga"} · ${rel.total_chapters || 0} ch`,
                      style: "caption",
                      color: "muted",
                      maxLines: 1,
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

  // Comentarios de la serie
  if (mangaComments.length > 0) {
    kids.push({
      type: "Text",
      text: `Comentarios de la serie (${mangaComments.length})`,
      textEn: `Series comments (${mangaComments.length})`,
      style: "h4",
    });
    mangaComments.slice(0, 3).forEach((c) => {
      kids.push({
        type: "Card",
        key: `m_cmt_${c.id}`,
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
                text: c.body.slice(0, 220),
                style: "p",
                maxLines: 4,
              },
            ],
          },
        ],
      });
    });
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
  const mode = resolveEffectiveReaderMode({
    isNovel,
    sessionMode: state.readerMode,
    configuredMode: getConfiguredReaderMode(),
    apiReaderType: d.reader_type,
  });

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
  const scaffoldKey = buildShortKinoKey("rd_sc", d.slug, sliceIndex);
  const topAnchorKey = buildShortKinoKey("rd_top", d.slug, sliceIndex);
  const pagesKey = buildShortKinoKey("rd_pg", d.slug, sliceIndex);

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
              key: buildShortKinoKey("rd_prev", d.slug, sliceIndex),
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
              key: buildShortKinoKey("rd_slc", d.slug, sliceIndex),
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
              key: buildShortKinoKey("rd_next", d.slug, sliceIndex),
              icon: "arrow_forward",
              labelText: `Cap. ${chapter.nav.next.number}`,
              labelTextEn: `Ch. ${chapter.nav.next.number}`,
              onPressed: { event: "openChapter", arg: chapter.nav.next.slug },
            },
          ]
        : []),
    ],
  };

  // Créditos del scan, idiomas disponibles y enlace externo si existe `download_url` válido
  const chapterCredit = formatCreditLine(d.group_credit, d.translator_credit);
  const safeDownloadUrl = isValidPublicHttpsUrl(d.download_url);
  const chLangs = Array.isArray(chapter.available_langs)
    ? chapter.available_langs.filter((l) => Boolean(l.slug))
    : [];

  const metaFooterKids: Record<string, unknown>[] = [];
  if (chapterCredit) {
    metaFooterKids.push({
      type: "Text",
      text: `Traducción: ${chapterCredit}`,
      textEn: `Scanlation: ${chapterCredit}`,
      style: "caption",
      color: "muted",
      canRequestFocus: true,
    });
  }
  if (chLangs.length > 1) {
    metaFooterKids.push({
      type: "Row",
      wrap: true,
      gap: 8,
      children: chLangs.map((l) => {
        const isCurrent = l.slug === d.slug || l.code === d.lang;
        const targetSlug = l.slug || d.slug;
        return {
          type: isCurrent ? "ElevatedButton" : "TextButton",
          key: buildShortKinoKey("chl", targetSlug, sliceIndex),
          icon: "language",
          radius: "full",
          labelText: l.name || l.code.toUpperCase(),
          labelTextEn: l.name || l.code.toUpperCase(),
          onPressed: { event: "openChapter", arg: targetSlug },
        };
      }),
    });
  }
  if (safeDownloadUrl) {
    metaFooterKids.push({
      type: "TextButton",
      key: buildShortKinoKey("rd_dl", d.slug, sliceIndex),
      icon: "download",
      labelText: "Descarga externa",
      labelTextEn: "External download",
      onPressed: {
        go: {
          url: {
            href: safeDownloadUrl,
            title: `Cap. ${d.number}`,
          },
        },
      },
    });
  }

  const metaFooter: Record<string, unknown>[] =
    metaFooterKids.length > 0
      ? [
          {
            type: "Column",
            padding: 12,
            gap: 8,
            children: metaFooterKids,
          },
        ]
      : [];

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
      key: scaffoldKey,
      appBar: buildCompactAppBar(titleText, titleEn, false, actions),
      body: {
        type: "SingleChildScrollView",
        key: buildShortKinoKey("rd_nv", d.slug, sliceIndex),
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
                key: topAnchorKey,
                variant: "outlined",
                autofocus: true,
                padding: 12,
                onTap: { ui: [{ focus: topAnchorKey }] },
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
                key: buildShortKinoKey("np", d.slug, `${sliceIndex}_${idx}`),
                text: para,
                style: "p",
                canRequestFocus: true,
              })),
              navFooter,
              ...metaFooter,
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
      key: scaffoldKey,
      appBar: buildCompactAppBar(titleText, titleEn, false, actions),
      body: {
        type: "SingleChildScrollView",
        key: buildShortKinoKey("rd_em", d.slug, sliceIndex),
        children: [
          {
            type: "Column",
            padding: 16,
            gap: 12,
            children: [
              {
                type: "Card",
                key: topAnchorKey,
                variant: "outlined",
                autofocus: true,
                padding: 12,
                onTap: { ui: [{ focus: topAnchorKey }] },
                children: [
                  {
                    type: "Text",
                    text: `Cap. ${d.number}${d.title ? ` — ${d.title}` : ""}`,
                    textEn: `Ch. ${d.number}${d.title ? ` — ${d.title}` : ""}`,
                    style: "label",
                  },
                ],
              },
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
              ...metaFooter,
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
          key: pagesKey,
          flex: 1,
          reverse: rtl,
          progress: "bar",
          onPageChanged: "readerPageChanged",
          children: slicePages.map((url, i) => ({
            type: "SingleChildScrollView",
            key: buildShortKinoKey("pz", d.slug, `${sliceIndex}_${i}`),
            zoom: true,
            children: [
              safeImageProps(url, {
                type: "Image",
                key: buildShortKinoKey("pi", d.slug, `${sliceIndex}_${i}`),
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
      key: buildShortKinoKey("rd_st", d.slug, sliceIndex),
      flex: 1,
      zoom: true,
      onScroll: "readerScrolled",
      children: [
        {
          type: "Column",
          crossAxisAlignment: "center",
          gap: 4,
          children: [
            {
              type: "Card",
              key: topAnchorKey,
              variant: "outlined",
              autofocus: true,
              padding: 8,
              onTap: { ui: [{ focus: topAnchorKey }] },
              children: [
                {
                  type: "Row",
                  gap: 8,
                  children: [
                    { type: "Badge", text: `Cap. ${d.number}`, color: "primary" },
                    {
                      type: "Text",
                      text: `Pág. ${start + 1}–${start + slicePages.length} de ${allPages.length}`,
                      textEn: `Pages ${start + 1}–${start + slicePages.length} of ${allPages.length}`,
                      style: "caption",
                      color: "muted",
                    },
                  ],
                },
              ],
            },
            ...slicePages.map((url, i) =>
              safeImageProps(url, {
                type: "Image",
                key: buildShortKinoKey("sp", d.slug, `${sliceIndex}_${i}`),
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
            ...metaFooter,
            ...commentsBlock,
          ],
        },
      ],
    };
  }

  return {
    type: "Scaffold",
    key: scaffoldKey,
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
): Promise<{ statePatch: Record<string, unknown>; firstAddedSlug: string | null; toast?: string }> {
  const order = (state.order as MangaOrder) || "views_today";
  const lang = (state.lang as string) || getConfiguredCatalogLang();
  const genre = (state.genre as string) || "";
  const q = typeof state.q === "string" ? state.q.trim() : "";

  const shouldUseQuickSearch =
    Boolean(options.useQuickSearch && q && !genre && page === 1);
  const isAppend = page > 1;
  const shouldLoadExtras = !isAppend;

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
    shouldLoadExtras ? listReadingProgress() : Promise.resolve(null),
    shouldLoadExtras && !(Array.isArray(state.genresList) && state.genresList.length > 0)
      ? tmoClient.getGenres(lang)
      : Promise.resolve(null),
  ]);

  if (catalogResult.status === "rejected") {
    throw catalogResult.reason;
  }

  const rawResp = catalogResult.value;
  let rawItems = rawResp.data || [];
  let effectivePage = page;
  let hasNext = shouldUseQuickSearch ? false : resolveHasNextPage(rawResp, effectivePage);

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
    hasNext = resolveHasNextPage(fallbackList, 1);
  }

  const showAdult = isAdultEnabled();
  const prevItems = isAppend && Array.isArray(state.items) ? (state.items as MangaListItem[]) : [];
  let filtered = rawItems.filter((m) => showAdult || !m.adult);
  let merged = mergeCatalogItems(prevItems, filtered, isAppend, MAX_STORED_CATALOG_ITEMS);

  // Si al paginar todos los resultados de una página eran +18 ocultos o repetidos y hay más páginas, avanza hasta 2 páginas extra
  let extraAttempts = 0;
  while (isAppend && merged.addedCount === 0 && hasNext && extraAttempts < 2) {
    extraAttempts++;
    effectivePage += 1;
    const nextResp = await tmoClient.getMangas({
      order: q && order === "views_today" ? "date" : order,
      genre: genre || undefined,
      lang,
      page: effectivePage,
      perPage: 12,
      search: q || undefined,
    });
    const nextFiltered = (nextResp.data || []).filter((m) => showAdult || !m.adult);
    hasNext = resolveHasNextPage(nextResp, effectivePage);
    merged = mergeCatalogItems(prevItems, [...filtered, ...nextFiltered], true, MAX_STORED_CATALOG_ITEMS);
    filtered = [...filtered, ...nextFiltered];
  }

  const nextOffset = isAppend
    ? Math.max(0, merged.items.length - MAX_VISIBLE_CATALOG_CARDS)
    : 0;

  return {
    firstAddedSlug: merged.firstAddedSlug,
    statePatch: {
      loaded: true,
      cfRequired: false,
      errorMsg: "",
      page: effectivePage,
      catalogOffset: nextOffset,
      items: merged.items,
      hasNext,
      ...(shouldLoadExtras && reading.status === "fulfilled" && reading.value
        ? { reading: reading.value }
        : {}),
      ...(shouldLoadExtras && genresResult.status === "fulfilled" && genresResult.value
        ? { genresList: genresResult.value }
        : {}),
    },
  };
}

async function fetchMangaExtras(slug: string): Promise<Record<string, unknown>> {
  const [statsRes, reviewsRes, reactionsRes, readRes, commentsRes] = await Promise.allSettled([
    tmoClient.getMangaListStats(slug),
    tmoClient.getMangaReviews(slug),
    tmoClient.getMangaReactions(slug),
    tmoClient.getMangaReadChapters(slug),
    tmoClient.getMangaComments(slug),
  ]);
  return {
    detailStats: statsRes.status === "fulfilled" ? statsRes.value : null,
    detailReviews: reviewsRes.status === "fulfilled" ? reviewsRes.value : null,
    detailReactions: reactionsRes.status === "fulfilled" ? reactionsRes.value : null,
    detailReadSlugs:
      readRes.status === "fulfilled" ? extractReadSlugs(readRes.value) : [],
    detailComments:
      commentsRes.status === "fulfilled" && commentsRes.value
        ? (commentsRes.value.data || []).slice(0, 5)
        : [],
  };
}

async function loadMangaDetailBundle(
  slug: string,
  state: Record<string, unknown>,
): Promise<Record<string, unknown>> {
  const [detailResp, resume, extras] = await Promise.all([
    tmoClient.getMangaDetail(slug),
    getMangaProgress(slug),
    fetchMangaExtras(slug),
  ]);
  void tmoClient.trackView("manga", slug);

  const compactedDetail = compactMangaDetail(detailResp.data);
  const primaryGenre = compactedDetail.genres[0]?.slug || "";
  const lang = compactedDetail.lang || (state.lang as string) || getConfiguredCatalogLang();
  const showAdult = isAdultEnabled();
  const relatedRaw = primaryGenre
    ? await tmoClient.getRelatedMangas(primaryGenre, lang)
    : [];
  const related = relatedRaw
    .filter((m) => m.slug !== slug && (showAdult || !m.adult))
    .slice(0, 6)
    .map(compactMangaItem);

  return {
    detail: compactedDetail,
    detailResume: resume,
    detailRelated: related,
    chapPage: 0,
    ...extras,
  };
}

async function fetchCommunityBundle(lang: string): Promise<Record<string, unknown>> {
  const [groupsRes, rankingRes, uploadersRes, highlightsRes, notificationsRes] =
    await Promise.allSettled([
      tmoClient.getGroups(),
      tmoClient.getRanking(),
      tmoClient.getUploadersRanking(),
      tmoClient.getCommentHighlights({ tab: "top", limit: 6, lang }),
      tmoClient.getNotifications(),
    ]);
  const uploadersVal =
    uploadersRes.status === "fulfilled" && uploadersRes.value ? uploadersRes.value : null;
  return {
    groups: groupsRes.status === "fulfilled" ? (groupsRes.value.data || []).slice(0, 10) : [],
    ranking: rankingRes.status === "fulfilled" ? (rankingRes.value.data || []).slice(0, 10) : [],
    uploaderUsers: uploadersVal ? (uploadersVal.users || []).slice(0, 10) : [],
    uploaderGroups: uploadersVal ? (uploadersVal.groups || []).slice(0, 6) : [],
    highlights:
      highlightsRes.status === "fulfilled" && highlightsRes.value
        ? (highlightsRes.value.data || []).slice(0, 6)
        : [],
    notifications:
      notificationsRes.status === "fulfilled" && notificationsRes.value
        ? (notificationsRes.value.data || []).slice(0, 6)
        : [],
  };
}

async function fetchLatestForType(
  lang: string,
  latestType: LatestChapterType,
): Promise<LatestChapterItem[]> {
  const showAdult = isAdultEnabled();
  const latest = await tmoClient.getLatestChapters({
    lang,
    type: latestType,
    page: 1,
    perPage: 24,
  });
  let filtered = filterLatestByType(latest.data || [], latestType, showAdult);
  // Si lang === "all" y el endpoint filtró vacío por idioma ausente, reintenta con "es"
  if (filtered.length === 0 && latestType !== "all" && lang === "all") {
    const esRetry = await tmoClient.getLatestChapters({
      lang: "es",
      type: latestType,
      page: 1,
      perPage: 24,
    });
    filtered = filterLatestByType(esRetry.data || [], latestType, showAdult);
  }
  return filtered.slice(0, 20);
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
    const routeObj =
      ev?.route ??
      (context?.route as {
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
          const detailBundle = await loadMangaDetailBundle(deepSlug, state);
          return {
            state: {
              loaded: true,
              ...detailBundle,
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

      // 3. Cambio de pestañas en NavigationBar y Comunidad
      if (name === "switchTab") {
        const nextTab = resolveTabKey(event.value);
        const lang = (state.lang as string) || getConfiguredCatalogLang();
        const latestType = (state.latestType as LatestChapterType) || "all";
        const patch: Record<string, unknown> = { tab: nextTab };
        if (nextTab === "latest" && !Array.isArray(state.latest)) {
          patch.latest = await fetchLatestForType(lang, latestType);
          patch.latestType = latestType;
          patch.latestError = "";
        }
        if (nextTab === "community" && !Array.isArray(state.groups)) {
          Object.assign(patch, await fetchCommunityBundle(lang));
        }
        return {
          state: patch,
          ...(nextTab === "latest"
            ? { ui: [{ hide: "latest_loading" }, { show: "latest_list" }] }
            : {}),
        };
      }

      if (name === "loadLatest" || name === "setLatestType") {
        const latestType: LatestChapterType =
          name === "setLatestType"
            ? ((String(event.arg || "all") as LatestChapterType) || "all")
            : ((state.latestType as LatestChapterType) || "all");
        const lang = (state.lang as string) || getConfiguredCatalogLang();
        const filteredLatest = await fetchLatestForType(lang, latestType);
        return {
          state: {
            tab: "latest",
            latestType,
            latest: filteredLatest,
            latestError: "",
          },
          ui: [{ hide: "latest_loading" }, { show: "latest_list" }],
        };
      }

      if (name === "loadCommunity") {
        const lang = (state.lang as string) || getConfiguredCatalogLang();
        return {
          state: await fetchCommunityBundle(lang),
        };
      }

      if (name === "setRankingTab") {
        const rankingTab = event.arg === "uploaders" ? "uploaders" : "readers";
        return { state: { rankingTab } };
      }

      if (name === "openGroup") {
        const groupSlug = String(event.arg || "").trim();
        if (!groupSlug) return null;
        const resp = await tmoClient.getGroupDetail(groupSlug);
        return {
          state: {
            groupDetail: compactGroupDetail(resp.data, isAdultEnabled()),
          },
          ui: [{ open: "sheet_group_detail" }],
        };
      }

      // 4. Búsqueda, filtros e Índice A–Z
      if (name === "openAzIndex" || name === "loadAzLetter") {
        const letter = String(event.arg || state.azLetter || "A").slice(0, 2);
        const lang = (state.lang as string) || getConfiguredCatalogLang();
        const indexResp = await tmoClient.getMangaIndex(letter, lang);
        return {
          state: {
            azLetter: indexResp.letter || letter,
            azItems: compactAzItems(indexResp.data || []),
            azCount:
              typeof indexResp.count === "number"
                ? indexResp.count
                : (indexResp.data || []).length,
            azPage: 0,
          },
          ...(name === "openAzIndex" ? { ui: [{ open: "sheet_az_index" }] } : {}),
        };
      }

      if (name === "setAzPage") {
        return { state: { azPage: Math.max(0, Number(event.arg) || 0) } };
      }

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

      if (name === "browseGenre") {
        const genreSlug = String(event.arg || "").trim();
        const nextState = { ...state, tab: "explore", genre: genreSlug, q: "" };
        const loaded = await loadMainCatalog(nextState, 1);
        return {
          state: {
            tab: "explore",
            genre: genreSlug,
            q: "",
            ...loaded.statePatch,
          },
          route: { pop: true },
        };
      }

      if (name === "nextPage") {
        const nextPageNum = (typeof state.page === "number" ? state.page : 1) + 1;
        const loaded = await loadMainCatalog(state, nextPageNum);
        const device = ev?.device ?? context?.device ?? "phone";
        const firstNewKey = loaded.firstAddedSlug
          ? `card_${sanitizeKinoId(loaded.firstAddedSlug)}`
          : null;
        return {
          state: loaded.statePatch,
          ...(device === "tv" && firstNewKey ? { focus: firstNewKey } : {}),
        };
      }

      if (name === "shiftCatalogWindow") {
        const items = Array.isArray(state.items) ? (state.items as MangaListItem[]) : [];
        const delta = Number(event.arg) || 0;
        const currentOffset = Number(state.catalogOffset) || 0;
        const nextWin = computeCatalogWindow(
          items.length,
          currentOffset + delta,
          MAX_VISIBLE_CATALOG_CARDS,
        );
        return {
          state: { catalogOffset: nextWin.start },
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

      // 6. Abrir ficha de manga/novela o reanudar lectura
      if (name === "openManga") {
        const slug = String(event.arg || "");
        if (!slug) return null;
        const detailBundle = await loadMangaDetailBundle(slug, state);
        const isAlreadyDetail = routeObj?.name === "detail";
        const isLatestTab = resolveTabKey(state.tab) === "latest";
        return {
          state: {
            ...detailBundle,
            chapter: null,
            chapterComments: [],
            showComments: false,
            pageSlice: 0,
            currentPageIdx: 0,
            reportedChapterSlug: "",
            errorMsg: "",
          },
          ui: isLatestTab
            ? [{ hide: "latest_loading" }, { show: "latest_list" }]
            : [{ hide: "main_loading" }, { show: "main_catalog" }],
          ...(isAlreadyDetail ? {} : { route: { push: "detail", params: { slug } } }),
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
          const compacted = compactChapterResponse(chResp);
          const pageIdx = Math.max(0, (resume.pag || 1) - 1);
          const isNovel =
            (!compacted.data.pages || compacted.data.pages.length === 0) &&
            extractNovelParagraphs(compacted.data.text_content).length > 0;
          const unitSize = isNovel ? NOVEL_PARAGRAPHS_PER_SLICE : PAGE_SLICE_SIZE;
          const slice = Math.floor(pageIdx / unitSize);
          const localPage = pageIdx % unitSize;
          const mode = resolveEffectiveReaderMode({
            isNovel,
            sessionMode: resume.mode,
            configuredMode: getConfiguredReaderMode(),
            apiReaderType: compacted.data.reader_type,
          });
          const slicePagesCount = isNovel
            ? 0
            : compacted.data.pages.slice(slice * PAGE_SLICE_SIZE, (slice + 1) * PAGE_SLICE_SIZE).length;
          const rendersPaged = !isNovel && mode === "paged" && slicePagesCount >= 2;
          const sliceKey = buildShortKinoKey("rd_pg", compacted.data.slug, slice);
          const topAnchorKey = buildShortKinoKey("rd_top", compacted.data.slug, slice);
          return {
            state: {
              chapter: compacted,
              chapterComments: commentsResp?.data?.slice(0, 8) || [],
              showComments: false,
              readerMode: mode,
              pageSlice: slice,
              currentPageIdx: pageIdx,
              reportedChapterSlug: "",
              errorMsg: "",
            },
            ui: [
              { hide: "main_loading" },
              { show: "main_catalog" },
              ...(rendersPaged
                ? [{ set: { key: sliceKey, value: localPage } }]
                : [{ focus: topAnchorKey }]),
            ],
            ...(rendersPaged ? {} : { focus: topAnchorKey }),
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

        const compacted = compactChapterResponse(chResp);
        const isNovel =
          (!compacted.data.pages || compacted.data.pages.length === 0) &&
          extractNovelParagraphs(compacted.data.text_content).length > 0;
        const novelCount = isNovel
          ? extractNovelParagraphs(compacted.data.text_content).length
          : 0;

        const mode = resolveEffectiveReaderMode({
          isNovel,
          sessionMode: state.readerMode,
          configuredMode: getConfiguredReaderMode(),
          apiReaderType: compacted.data.reader_type,
        });

        await saveMangaProgress({
          slug: compacted.data.manga.slug,
          title: compacted.data.manga.title,
          cover: compacted.data.manga.cover,
          chapterNumber: compacted.data.number,
          chapterSlug: compacted.data.slug,
          pageIndex: 0,
          totalPages: isNovel
            ? novelCount
            : compacted.data.pages?.length || compacted.data.page_count || 1,
          mode,
          totalChapters: compacted.data.manga.total_chapters || 1,
        });

        const isAlreadyReader = routeObj?.name === "reader";
        const firstSliceCount = isNovel ? 0 : compacted.data.pages.slice(0, PAGE_SLICE_SIZE).length;
        const rendersPaged = !isNovel && mode === "paged" && firstSliceCount >= 2;
        const pagesKey = buildShortKinoKey("rd_pg", compacted.data.slug, 0);
        const topAnchorKey = buildShortKinoKey("rd_top", compacted.data.slug, 0);
        return {
          state: {
            chapter: compacted,
            chapterComments: commentsResp?.data?.slice(0, 8) || [],
            showComments: false,
            readerMode: mode,
            pageSlice: 0,
            currentPageIdx: 0,
            reportedChapterSlug: "",
            errorMsg: "",
          },
          ui: rendersPaged ? [{ set: { key: pagesKey, value: 0 } }] : [{ focus: topAnchorKey }],
          ...(rendersPaged ? {} : { focus: topAnchorKey }),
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
        const ch = state.chapter as ChapterDetailResponse | undefined;
        const cur = resolveEffectiveReaderMode({
          isNovel: false,
          sessionMode: state.readerMode,
          configuredMode: getConfiguredReaderMode(),
          apiReaderType: ch?.data?.reader_type,
        });
        const nextMode = cur === "strip" ? "paged" : "strip";
        const slice = typeof state.pageSlice === "number" ? state.pageSlice : 0;
        const slug = ch?.data?.slug || "ch";
        const topAnchorKey = buildShortKinoKey("rd_top", slug, slice);
        const pagesKey = buildShortKinoKey("rd_pg", slug, slice);
        const slicePagesCount = ch?.data?.pages
          ? ch.data.pages.slice(slice * PAGE_SLICE_SIZE, (slice + 1) * PAGE_SLICE_SIZE).length
          : 0;
        const rendersPaged = nextMode === "paged" && slicePagesCount >= 2;
        return {
          state: { readerMode: nextMode },
          ui: rendersPaged ? [{ set: { key: pagesKey, value: 0 } }] : [{ focus: topAnchorKey }],
          ...(rendersPaged ? {} : { focus: topAnchorKey }),
        };
      }

      if (name === "toggleRtl") {
        const cur = typeof state.rtl === "boolean" ? state.rtl : getDefaultRtl();
        return { state: { rtl: !cur } };
      }

      if (name === "setPageSlice") {
        const nextSlice = Math.max(0, Number(event.arg) || 0);
        const ch = state.chapter as ChapterDetailResponse | undefined;
        if (!ch?.data) return { state: { pageSlice: nextSlice, currentPageIdx: 0 } };
        const allPages = Array.isArray(ch.data.pages) ? ch.data.pages : [];
        const isNovel =
          allPages.length === 0 && extractNovelParagraphs(ch.data.text_content).length > 0;
        const mode = resolveEffectiveReaderMode({
          isNovel,
          sessionMode: state.readerMode,
          configuredMode: getConfiguredReaderMode(),
          apiReaderType: ch.data.reader_type,
        });
        const slicePagesCount = isNovel
          ? 0
          : allPages.slice(nextSlice * PAGE_SLICE_SIZE, (nextSlice + 1) * PAGE_SLICE_SIZE).length;
        const rendersPaged = !isNovel && mode === "paged" && slicePagesCount >= 2;
        const pagesKey = buildShortKinoKey("rd_pg", ch.data.slug, nextSlice);
        const topAnchorKey = buildShortKinoKey("rd_top", ch.data.slug, nextSlice);
        return {
          state: {
            pageSlice: nextSlice,
            currentPageIdx: nextSlice * (isNovel ? NOVEL_PARAGRAPHS_PER_SLICE : PAGE_SLICE_SIZE),
          },
          ui: rendersPaged ? [{ set: { key: pagesKey, value: 0 } }] : [{ focus: topAnchorKey }],
          ...(rendersPaged ? {} : { focus: topAnchorKey }),
        };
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
      const isLatestAction =
        name === "setLatestType" ||
        name === "loadLatest" ||
        (name === "switchTab" && event.value === "latest");
      const isNextPageAction = name === "nextPage";
      if (isNextPageAction && !normalized.isCloudflare) {
        return {
          toast: msg,
        };
      }
      return {
        state: {
          loaded: true,
          cfRequired: Boolean(normalized.isCloudflare),
          errorMsg: msg,
          ...(isLatestAction
            ? {
                ...(name === "setLatestType"
                  ? { latestType: (String(event.arg || "all") as LatestChapterType) || "all" }
                  : {}),
                latest: [],
                latestError: msg,
              }
            : {}),
        },
        ui: isLatestAction
          ? [{ hide: "latest_loading" }, { show: "latest_list" }]
          : [{ hide: "main_loading" }, { show: "main_catalog" }],
        toast: msg,
      };
    }
  },
);
