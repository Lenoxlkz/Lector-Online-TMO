/**
 * Contratos y validadores en runtime derivados del cliente API observado de LectorOnlineTMO.
 * Tolerante a campos opcionales/nulos en producción, estricto en estructura base.
 */

export type Shape =
  | null
  | "string"
  | "string?"
  | "number"
  | "number?"
  | "boolean"
  | "boolean?"
  | { __array: Shape }
  | { [k: string]: Shape };

export interface GenreRef {
  name: string;
  slug: string;
}

export interface LangInfo {
  slug?: string;
  name: string;
  code: string;
  flag: string;
  color: string;
  flag_url?: string | null;
}

export interface MangaListItem {
  slug: string;
  lang: string;
  title: string;
  cover: string | null;
  type: string;
  synopsis?: string | null;
  status?: string | null;
  score?: number | null;
  views?: number;
  views_today?: number;
  views_week?: number;
  views_month?: number;
  total_chapters: number;
  last_updated?: string;
  demography?: string | null;
  adult: boolean;
}

export interface SearchResponse {
  data: MangaListItem[];
}

export interface MangaIndexItem {
  slug: string;
  title: string;
}

export interface MangaIndexResponse {
  data: MangaIndexItem[];
  count: number;
  letter: string;
}

export interface GenreApiItem {
  name: string;
  slug: string;
  count: number;
}

export interface MangaListResponse {
  data: MangaListItem[];
  links: {
    first?: string | null;
    last?: string | null;
    prev?: string | null;
    next?: string | null;
  };
  meta: {
    current_page: number;
    from?: number | null;
    last_page: number;
    path?: string;
    per_page: number;
    to?: number | null;
    total: number;
  };
}

export interface LatestChapterItem {
  slug: string;
  title: string;
  cover: string | null;
  type: string;
  chapter: string;
  chapter_slug: string;
  published_at: string;
  demography?: string | null;
  adult: boolean;
  status?: string | null;
  total_chapters: number;
}

export interface LatestChaptersResponse {
  data: LatestChapterItem[];
  has_more: boolean;
  page: number;
}

export interface MangaChapterSummary {
  number: string;
  chapter_type: string;
  volume?: string | number | null;
  slug: string;
  title?: string | null;
  lang: string;
  views?: number;
  page_count?: number;
  published_at: string;
  group_credit?: string | null;
  translator_credit?: string | null;
}

export interface MangaDetailResponse {
  data: {
    slug: string;
    title: string;
    title_en?: string | null;
    title_ja?: string | null;
    lang: string;
    author?: string | null;
    artist?: string | null;
    release_year?: number | null;
    synopsis?: string | null;
    cover?: string | null;
    type: string;
    status?: string | null;
    score?: number | null;
    views?: number | null;
    source?: string | null;
    total_chapters: number;
    last_updated: string;
    adult: boolean;
    genres: GenreRef[];
    available_langs: LangInfo[];
    chapters: MangaChapterSummary[];
  };
}

export interface ChapterDetailResponse {
  data: {
    slug: string;
    number: string;
    chapter_type: string;
    volume?: string | number | null;
    title?: string | null;
    lang: string;
    lang_info?: LangInfo | null;
    reader_type: string;
    pages: string[];
    text_content?: string | null;
    page_count: number;
    views?: number;
    published_at: string;
    group_credit?: string | null;
    translator_credit?: string | null;
    download_url?: string | null;
    manga: {
      slug: string;
      title: string;
      cover?: string | null;
      type: string;
      status?: string | null;
      synopsis?: string | null;
      total_chapters: number;
      genres?: GenreRef[];
    };
  };
  adult: boolean;
  nav?: {
    prev?: { number: string; chapter_type: string; slug: string } | null;
    next?: { number: string; chapter_type: string; slug: string } | null;
  };
  available_langs?: LangInfo[];
  chapters?: MangaChapterSummary[];
}

export interface GroupItem {
  slug: string;
  name: string;
  description?: string | null;
  logo?: string | null;
  banner?: string | null;
  discord?: string | null;
  twitter?: string | null;
  website?: string | null;
  leader_id: number;
  member_count: number;
}

export interface GroupsResponse {
  data: GroupItem[];
}

export interface GroupMember {
  id: number;
  name: string;
  avatar?: string | null;
  role?: string | null;
}

export interface GroupDetail {
  slug: string;
  name: string;
  description?: string | null;
  logo?: string | null;
  banner?: string | null;
  discord?: string | null;
  twitter?: string | null;
  website?: string | null;
  leader_id: number;
  member_count: number;
  members?: GroupMember[];
  chapters_count?: number;
  projects?: MangaListItem[];
}

export interface GroupDetailResponse {
  data: GroupDetail;
}

export interface RankingUser {
  position: number;
  id: number;
  name: string;
  avatar?: string | null;
  xp: number;
  level: number;
  title?: string | null;
  rarity?: string | null;
  achievements_count: number;
}

export interface RankingResponse {
  data: RankingUser[];
  total_achievements: number;
}

export interface UploadersRankingUser {
  id: number;
  name: string;
  avatar?: string | null;
  mangas_count: number;
  chapters_count: number;
  total: number;
  vip?: {
    active?: boolean;
  } | null;
}

export interface UploadersRankingGroup {
  name: string;
  chapters_count: number;
}

export interface UploadersRankingResponse {
  users: UploadersRankingUser[];
  groups: UploadersRankingGroup[];
}

export interface CommentHighlightItem {
  id: number;
  body: string;
  author: string;
  author_id?: number;
  author_avatar?: string | null;
  author_level?: number;
  author_vip?: boolean;
  reactions?: number;
  replies?: number;
  created_at: string;
  manga: {
    slug: string;
    title: string;
    cover?: string | null;
    type?: string | null;
  };
  chapter?: {
    number: string;
    slug: string;
  } | null;
}

export interface CommentsHighlightsResponse {
  tab: string;
  data: CommentHighlightItem[];
}

export interface NotificationItem {
  manga_title: string;
  manga_slug: string;
  cover?: string | null;
  chapter_number: string;
  chapter_slug: string;
  published_at: string;
}

export interface NotificationsResponse {
  data: NotificationItem[];
}

export interface ChapterCommentItem {
  id: number;
  author: string;
  author_avatar?: string | null;
  author_level?: number;
  body: string;
  pinned?: boolean;
  author_vip?: boolean;
  score?: number;
  reactions?: number;
  replies?: number;
  created_at: string;
}

export interface ChapterCommentsResponse {
  data: ChapterCommentItem[];
}

export interface ReactionsResponse {
  reactions: Record<string, number> | unknown[];
  my?: unknown[];
}

export interface ReadChaptersResponse {
  data: Array<string | { slug?: string; chapter_slug?: string; number?: string }>;
}

export interface ChapterReportResponse {
  ok: boolean;
  id: number;
  hits: number;
}

export interface ListStatsResponse {
  counts: {
    leido: number;
    leyendo: number;
    pendiente: number;
    siguiendo: number;
    favorito: number;
    lo_tengo: number;
    abandonado: number;
  };
}

export interface ReviewsResponse {
  count: number;
  average?: number | null;
  data: unknown[];
}

const MANGA_ITEM_SHAPE: Shape = {
  slug: "string",
  lang: "string?",
  title: "string",
  cover: "string?",
  type: "string?",
  synopsis: "string?",
  status: "string?",
  score: "number?",
  views: "number?",
  total_chapters: "number?",
  adult: "boolean?",
};

export const SHAPE_MANGA_LIST: Shape = {
  data: {
    __array: MANGA_ITEM_SHAPE,
  },
  meta: {
    current_page: "number",
    last_page: "number",
    per_page: "number",
    total: "number",
  },
};

export const SHAPE_SEARCH_LIST: Shape = {
  data: {
    __array: MANGA_ITEM_SHAPE,
  },
};

export const SHAPE_MANGA_INDEX: Shape = {
  data: {
    __array: {
      slug: "string",
      title: "string",
    },
  },
  count: "number?",
  letter: "string?",
};

export const SHAPE_GENRES: Shape = {
  __array: {
    name: "string",
    slug: "string",
    count: "number?",
  },
};

export const SHAPE_LATEST_CHAPTERS: Shape = {
  data: {
    __array: {
      slug: "string",
      title: "string",
      cover: "string?",
      type: "string?",
      chapter: "string",
      chapter_slug: "string",
      published_at: "string",
      adult: "boolean?",
      status: "string?",
      total_chapters: "number?",
    },
  },
  has_more: "boolean",
  page: "number",
};

export const SHAPE_MANGA_DETAIL: Shape = {
  data: {
    slug: "string",
    title: "string",
    cover: "string?",
    type: "string?",
    status: "string?",
    synopsis: "string?",
    total_chapters: "number?",
    adult: "boolean?",
    genres: { __array: { name: "string", slug: "string" } },
    chapters: {
      __array: {
        number: "string",
        chapter_type: "string?",
        slug: "string",
        title: "string?",
        lang: "string?",
        published_at: "string?",
        group_credit: "string?",
        translator_credit: "string?",
      },
    },
  },
};

export const SHAPE_CHAPTER_DETAIL: Shape = {
  data: {
    slug: "string",
    number: "string",
    chapter_type: "string?",
    title: "string?",
    lang: "string?",
    reader_type: "string?",
    pages: { __array: "string" },
    text_content: "string?",
    page_count: "number?",
    group_credit: "string?",
    translator_credit: "string?",
    download_url: "string?",
    manga: {
      slug: "string",
      title: "string",
      cover: "string?",
    },
  },
  adult: "boolean?",
};

export const SHAPE_GROUPS: Shape = {
  data: {
    __array: {
      slug: "string",
      name: "string",
      description: "string?",
      logo: "string?",
      banner: "string?",
      member_count: "number?",
    },
  },
};

export const SHAPE_GROUP_DETAIL: Shape = {
  data: {
    slug: "string",
    name: "string",
    description: "string?",
    logo: "string?",
    banner: "string?",
    discord: "string?",
    twitter: "string?",
    website: "string?",
    member_count: "number?",
    chapters_count: "number?",
  },
};

export const SHAPE_RANKING: Shape = {
  data: {
    __array: {
      position: "number",
      id: "number",
      name: "string",
      xp: "number",
      level: "number",
    },
  },
};

export const SHAPE_UPLOADERS_RANKING: Shape = {
  users: {
    __array: {
      id: "number",
      name: "string",
      avatar: "string?",
      mangas_count: "number",
      chapters_count: "number",
      total: "number",
    },
  },
  groups: {
    __array: {
      name: "string",
      chapters_count: "number",
    },
  },
};

export const SHAPE_COMMENTS_HIGHLIGHTS: Shape = {
  tab: "string?",
  data: {
    __array: {
      id: "number",
      body: "string",
      author: "string",
      manga: {
        slug: "string",
        title: "string",
        cover: "string?",
        type: "string?",
      },
    },
  },
};

export const SHAPE_NOTIFICATIONS: Shape = {
  data: {
    __array: {
      manga_title: "string",
      manga_slug: "string",
      cover: "string?",
      chapter_number: "string",
      chapter_slug: "string",
      published_at: "string?",
    },
  },
};

export const SHAPE_CHAPTER_COMMENTS: Shape = {
  data: {
    __array: {
      id: "number",
      author: "string",
      body: "string",
      created_at: "string?",
    },
  },
};

/**
 * Valida en runtime que la respuesta JSON coincida con el contrato observado.
 */
export function validateShape(
  value: unknown,
  shape: Shape,
  path: string,
  issues: string[],
): void {
  if (shape === null || shape === undefined) return;
  if (typeof shape === "string") {
    const optional = shape.endsWith("?");
    const expected = optional ? shape.slice(0, -1) : shape;
    if (value === null || value === undefined) {
      if (!optional) issues.push(`${path}: esperaba ${expected}, llegó null`);
      return;
    }
    if (typeof value !== expected) {
      issues.push(`${path}: esperaba ${expected}, llegó ${typeof value}`);
    }
    return;
  }
  if ("__array" in shape) {
    if (!Array.isArray(value)) {
      issues.push(`${path}: esperaba array, llegó ${value === null ? "null" : typeof value}`);
      return;
    }
    // Limita validación detallada a los primeros 50 elementos para cuidar CPU/tiempo en QuickJS
    const limit = Math.min(value.length, 50);
    for (let i = 0; i < limit; i++) {
      validateShape(value[i], shape.__array, `${path}[${i}]`, issues);
      if (issues.length >= 5) return;
    }
    return;
  }
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    issues.push(`${path}: esperaba objeto, llegó ${value === null ? "null" : typeof value}`);
    return;
  }
  const obj = value as Record<string, unknown>;
  for (const key of Object.keys(shape)) {
    const propShape = shape[key];
    if (!(key in obj)) {
      if (typeof propShape === "string" && propShape.endsWith("?")) continue;
      issues.push(`${path}.${key}: falta en la respuesta`);
    } else {
      validateShape(obj[key], propShape, `${path}.${key}`, issues);
    }
    if (issues.length >= 5) return;
  }
}
