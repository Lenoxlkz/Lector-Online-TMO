/**
 * Fixtures y simulador HTTP determinista de LectorOnlineTMO para tests offline y banco de pruebas.
 */

export const MOCK_GENRES = [
  { name: "Romance", slug: "romance", count: 420 },
  { name: "Drama", slug: "drama", count: 380 },
  { name: "Acción", slug: "accion", count: 340 },
  { name: "Shonen", slug: "shonen", count: 290 },
  { name: "Shoujo", slug: "shoujo", count: 210 },
  { name: "Seinen", slug: "seinen", count: 195 },
  { name: "Josei", slug: "josei", count: 140 },
  { name: "+18", slug: "18", count: 85 },
];

export const MOCK_MANGA_LIST = {
  data: [
    {
      slug: "solo-leveling-arise",
      lang: "es",
      title: "Solo Leveling: Arise",
      cover: "https://lectortmo.online/covers/solo-leveling.webp",
      type: "Manhwa",
      synopsis:
        "Diez años atrás se abrió el portal que conectó nuestro mundo con un reino de monstruos y cazadores.",
      status: "En curso",
      score: 9.4,
      views: 1840200,
      views_today: 42500,
      views_week: 210400,
      views_month: 840000,
      total_chapters: 180,
      last_updated: "2026-12-01T14:20:00Z",
      demography: "Shounen",
      adult: false,
    },
    {
      slug: "frieren-mas-alla-del-viaje",
      lang: "es",
      title: "Frieren: Más allá del viaje",
      cover: "https://lectortmo.online/covers/frieren.webp",
      type: "Manga",
      synopsis:
        "Tras derrotar al Rey Demonio, la elfa maga Frieren emprende un nuevo viaje para comprender a los humanos.",
      status: "En curso",
      score: 9.6,
      views: 920000,
      views_today: 28900,
      views_week: 145000,
      views_month: 510000,
      total_chapters: 136,
      last_updated: "2026-11-29T10:00:00Z",
      demography: "Shounen",
      adult: false,
    },
    {
      slug: "hilos-del-destino-novela",
      lang: "es",
      title: "Hilos del Destino (Novela)",
      cover: "https://lectortmo.online/covers/hilos.webp",
      type: "Novela",
      synopsis: "Novela web de fantasía y destino con capítulos en texto completo.",
      status: "En curso",
      score: null,
      views: 88000,
      views_today: 3100,
      views_week: 14200,
      views_month: 51000,
      total_chapters: 24,
      last_updated: "2026-12-02T08:00:00Z",
      demography: null,
      adult: false,
    },
    {
      slug: "omniscient-reader",
      lang: "es",
      title: "Lector Omnisciente",
      cover: null,
      type: "Manhwa",
      synopsis: "La novela web que solo Dokja leyó hasta el final se convierte en realidad.",
      status: "En curso",
      score: 9.2,
      views: 1120000,
      views_today: 19400,
      views_week: 98000,
      views_month: 410000,
      total_chapters: 224,
      last_updated: "2026-11-30T19:00:00Z",
      demography: "Seinen",
      adult: false,
    },
    {
      slug: "titulo-restringido-adult",
      lang: "es",
      title: "Crónicas Nocturnas +18",
      cover: "https://lectortmo.online/covers/adult.webp",
      type: "Manhwa",
      synopsis: "Título marcado para adultos.",
      status: "Finalizado",
      score: 7.5,
      views: 50000,
      views_today: 500,
      views_week: 2000,
      views_month: 9000,
      total_chapters: 40,
      last_updated: "2026-10-10T10:00:00Z",
      demography: "Seinen",
      adult: true,
    },
  ],
  links: {
    first: "https://lectortmo.online/api/mangas?page=1",
    last: "https://lectortmo.online/api/mangas?page=2",
    prev: null,
    next: "https://lectortmo.online/api/mangas?page=2",
  },
  meta: {
    current_page: 1,
    from: 1,
    last_page: 2,
    path: "https://lectortmo.online/api/mangas",
    per_page: 12,
    to: 5,
    total: 24,
  },
};

export const MOCK_LATEST_CHAPTERS = {
  data: [
    {
      slug: "solo-leveling-arise",
      title: "Solo Leveling: Arise",
      cover: "https://lectortmo.online/covers/solo-leveling.webp",
      type: "Manhwa",
      chapter: "180",
      chapter_slug: "solo-leveling-arise-cap-180",
      published_at: "Hace 2 horas",
      demography: "Shounen",
      adult: false,
      status: "En curso",
      total_chapters: 180,
    },
    {
      slug: "frieren-mas-alla-del-viaje",
      title: "Frieren: Más allá del viaje",
      cover: "https://lectortmo.online/covers/frieren.webp",
      type: "Manga",
      chapter: "136",
      chapter_slug: "frieren-cap-136",
      published_at: "Hace 5 horas",
      demography: "Shounen",
      adult: false,
      status: "En curso",
      total_chapters: 136,
    },
    {
      slug: "nova-manhua",
      title: "Nova Celestial",
      cover: "https://lectortmo.online/covers/nova.webp",
      type: "Manhua",
      chapter: "1",
      chapter_slug: "nova-capitulo-1-CNav",
      published_at: "Hace 6 horas",
      demography: "Shounen",
      adult: false,
      status: "En curso",
      total_chapters: 12,
    },
    {
      slug: "hilos-del-destino-novela",
      title: "Hilos del Destino (Novela)",
      cover: "https://lectortmo.online/covers/hilos.webp",
      type: "Novela",
      chapter: "0",
      chapter_slug: "hilos-del-destino-novela-capitulo-0-m852",
      published_at: "Hace 7 horas",
      demography: null,
      adult: false,
      status: "En curso",
      total_chapters: 24,
    },
  ],
  has_more: false,
  page: 1,
};

export const MOCK_MANGA_DETAIL = {
  data: {
    slug: "solo-leveling-arise",
    title: "Solo Leveling: Arise",
    title_en: "Solo Leveling: Arise",
    title_ja: "俺だけレベルアップな件",
    lang: "es",
    author: "Chugong",
    artist: "DUBU (REDICE Studio)",
    release_year: 2018,
    synopsis:
      "Sung Jinwoo, el cazador más débil de toda la humanidad, despierta una segunda capacidad secreta tras sobrevivir a una mazmorra doble.",
    cover: "https://lectortmo.online/covers/solo-leveling.webp",
    type: "Manhwa",
    status: "En curso",
    score: 9.4,
    views: 1840200,
    source: "TMO",
    total_chapters: 180,
    last_updated: "2026-12-01T14:20:00Z",
    adult: false,
    genres: [
      { name: "Acción", slug: "accion" },
      { name: "Fantasía", slug: "fantasia" },
    ],
    available_langs: [
      { slug: "solo-leveling-arise", name: "Español", code: "es", flag: "🇪🇸", color: "#c81e3a" },
      { slug: "solo-leveling-arise-en", name: "English", code: "en", flag: "🇺🇸", color: "#2563eb" },
    ],
    chapters: [
      {
        number: "180",
        chapter_type: "chapter",
        slug: "solo-leveling-arise-cap-180",
        title: "El monarca de las sombras",
        lang: "es",
        page_count: 4,
        published_at: "2026-12-01",
        group_credit: "Redice Fansub",
        translator_credit: "KiraTL",
      },
      {
        number: "179",
        chapter_type: "chapter",
        slug: "solo-leveling-arise-cap-179",
        title: "El despertar",
        lang: "es",
        page_count: 4,
        published_at: "2026-11-24",
        group_credit: "Redice Fansub",
      },
    ],
  },
};

export const MOCK_MANGA_DETAIL_EN = {
  data: {
    ...MOCK_MANGA_DETAIL.data,
    slug: "solo-leveling-arise-en",
    title: "Solo Leveling: Arise (EN)",
    lang: "en",
    chapters: [
      {
        number: "180",
        chapter_type: "chapter",
        slug: "solo-leveling-arise-en-cap-180",
        title: "Monarch of Shadows",
        lang: "en",
        page_count: 4,
        published_at: "2026-12-01",
        group_credit: "Shadow Scan",
      },
    ],
  },
};

export const MOCK_NULLABLE_MANGA_DETAIL = {
  data: {
    slug: "esfuerzo-de-los-profesores",
    title: "Esfuerzo de los profesores",
    lang: "es",
    author: null,
    artist: null,
    release_year: null,
    synopsis: null,
    cover: "https://lectortmo.online/covers/profesores.webp",
    type: "Manga",
    status: "En curso",
    score: null,
    views: 1500,
    source: "TMO",
    total_chapters: 1,
    last_updated: "2026-12-03T10:00:00Z",
    adult: false,
    genres: [],
    available_langs: [
      { slug: "esfuerzo-de-los-profesores", name: "Español", code: "es", flag: "🇪🇸", color: "#c81e3a" },
    ],
    chapters: [
      {
        number: "1",
        chapter_type: "chapter",
        slug: "esfuerzo-de-los-profesores-cap-1",
        title: null,
        lang: "es",
        page_count: 18,
        published_at: "2026-12-03",
        group_credit: "Shadow Scan",
        translator_credit: null,
      },
    ],
  },
};

export const MOCK_NOVEL_DETAIL = {
  data: {
    slug: "hilos-del-destino-novela",
    title: "Hilos del Destino (Novela)",
    lang: "es",
    author: "Lira Vance",
    synopsis: "Cuando los hilos plateados del destino se cruzan, ningún reino permanece intacto.",
    cover: "https://lectortmo.online/covers/hilos.webp",
    type: "Novela",
    status: "En curso",
    score: null,
    views: 88000,
    source: "TMO",
    total_chapters: 24,
    last_updated: "2026-12-02T08:00:00Z",
    adult: false,
    genres: [{ name: "Romance", slug: "romance" }],
    available_langs: [
      { slug: "hilos-del-destino-novela", name: "Español", code: "es", flag: "🇪🇸", color: "#c81e3a" },
    ],
    chapters: [
      {
        number: "0",
        chapter_type: "chapter",
        slug: "hilos-del-destino-novela-capitulo-0-m852",
        title: "Prólogo: La aguja de plata",
        lang: "es",
        page_count: 0,
        published_at: "2026-12-02",
      },
    ],
  },
};

export const MOCK_CHAPTER_DETAIL = {
  data: {
    slug: "solo-leveling-arise-cap-180",
    number: "180",
    chapter_type: "chapter",
    title: "El monarca de las sombras",
    lang: "es",
    reader_type: "webtoon",
    pages: [
      "https://lectortmo.online/pages/solo-leveling/180/01.webp",
      "https://lectortmo.online/pages/solo-leveling/180/02.webp",
      "https://lectortmo.online/pages/solo-leveling/180/03.webp",
      "https://lectortmo.online/pages/solo-leveling/180/04.webp",
    ],
    text_content: null,
    page_count: 4,
    views: 14200,
    published_at: "2026-12-01",
    group_credit: "Redice Fansub",
    translator_credit: "KiraTL",
    download_url: "https://lectortmo.online/downloads/solo-180.cbz",
    manga: {
      slug: "solo-leveling-arise",
      title: "Solo Leveling: Arise",
      cover: "https://lectortmo.online/covers/solo-leveling.webp",
      type: "Manhwa",
      status: "En curso",
      synopsis: "Sung Jinwoo despierta el sistema.",
      total_chapters: 180,
      genres: [{ name: "Acción", slug: "accion" }],
    },
  },
  adult: false,
  nav: {
    prev: { number: "179", chapter_type: "chapter", slug: "solo-leveling-arise-cap-179" },
    next: { number: "181", chapter_type: "chapter", slug: "solo-leveling-arise-cap-181" },
  },
  available_langs: [
    { slug: "solo-leveling-arise-cap-180", name: "Español", code: "es", flag: "🇪🇸", color: "#c81e3a" },
    { slug: "solo-leveling-arise-en-cap-180", name: "English", code: "en", flag: "🇺🇸", color: "#2563eb" },
  ],
};

export const MOCK_CHAPTER_DETAIL_NEXT = {
  ...MOCK_CHAPTER_DETAIL,
  data: {
    ...MOCK_CHAPTER_DETAIL.data,
    slug: "solo-leveling-arise-cap-181",
    number: "181",
    title: "Nuevo amanecer",
    pages: [
      "https://lectortmo.online/pages/solo-leveling/181/01.webp",
      "https://lectortmo.online/pages/solo-leveling/181/02.webp",
      "https://lectortmo.online/pages/solo-leveling/181/03.webp",
      "https://lectortmo.online/pages/solo-leveling/181/04.webp",
    ],
  },
  nav: {
    prev: { number: "180", chapter_type: "chapter", slug: "solo-leveling-arise-cap-180" },
    next: null,
  },
};

export const MOCK_NOVEL_CHAPTER_DETAIL = {
  data: {
    slug: "hilos-del-destino-novela-capitulo-0-m852",
    number: "0",
    chapter_type: "chapter",
    title: "Prólogo: La aguja de plata",
    lang: "es",
    reader_type: "novel",
    pages: [],
    text_content: [
      "La lluvia golpeaba los vitrales del observatorio mientras Valeria sostenía la carta sellada con lacre carmesí.",
      "Nadie en la capital recordaba la última vez que los hilos del destino brillaron con tanta intensidad sobre la torre norte.",
      "Respiró hondo, guardó el pergamino en su abrigo y dio el primer paso hacia el puente colgante.",
    ].join("\n\n"),
    page_count: 0,
    views: 1920,
    published_at: "2026-12-02",
    manga: {
      slug: "hilos-del-destino-novela",
      title: "Hilos del Destino (Novela)",
      cover: "https://lectortmo.online/covers/hilos.webp",
      type: "Novela",
      status: "En curso",
      synopsis: "Novela web de fantasía y destino.",
      total_chapters: 24,
      genres: [{ name: "Romance", slug: "romance" }],
    },
  },
  adult: false,
  nav: {
    prev: null,
    next: { number: "1", chapter_type: "chapter", slug: "hilos-del-destino-novela-capitulo-1" },
  },
};

export const MOCK_NOVEL_CHAPTER_NEXT = {
  ...MOCK_NOVEL_CHAPTER_DETAIL,
  data: {
    ...MOCK_NOVEL_CHAPTER_DETAIL.data,
    slug: "hilos-del-destino-novela-capitulo-1",
    number: "1",
    title: "Capítulo 1: El puente colgante",
    text_content: [
      "El viento nocturno sacudía las cadenas del puente cuando Valeria avanzó con la lámpara.",
      "Al otro lado del abismo, la torre de marfil esperaba en silencio.",
    ].join("\n\n"),
  },
  nav: {
    prev: { number: "0", chapter_type: "chapter", slug: "hilos-del-destino-novela-capitulo-0-m852" },
    next: null,
  },
};

export const MOCK_BROKEN_CHAPTER_DETAIL = {
  data: {
    slug: "mi-esposa-es-una-chica-magica-capitulo-0",
    number: "0",
    chapter_type: "chapter",
    title: "Prólogo",
    lang: "es",
    reader_type: "webtoon",
    pages: [],
    text_content: null,
    page_count: 0,
    views: 310,
    published_at: "2026-11-28",
    manga: {
      slug: "mi-esposa-es-una-chica-magica",
      title: "Mi esposa es una chica mágica",
      cover: null,
      type: "Manhwa",
      status: "En curso",
      synopsis: "Comedia romántica.",
      total_chapters: 10,
      genres: [{ name: "Romance", slug: "romance" }],
    },
  },
  adult: false,
  nav: { prev: null, next: null },
};

export const MOCK_GROUPS = {
  data: [
    {
      slug: "redice-fansub",
      name: "Redice Fansub",
      description: "Traducciones semanales al español latino.",
      logo: "https://lectortmo.online/groups/redice.webp",
      leader_id: 101,
      member_count: 14,
    },
    {
      slug: "shadow-scan",
      name: "Shadow Scan",
      description: null,
      logo: null,
      banner: null,
      leader_id: 102,
      member_count: 5,
    },
  ],
};

export const MOCK_GROUP_DETAIL = {
  data: {
    slug: "redice-fansub",
    name: "Redice Fansub",
    description: "Equipo dedicado a manhwas de acción y fantasía.",
    logo: "https://lectortmo.online/groups/redice.webp",
    banner: null,
    discord: null,
    twitter: null,
    website: null,
    leader_id: 101,
    member_count: 14,
    chapters_count: 342,
    members: [
      { id: 101, name: "KiraTL", avatar: null, role: "Líder / Traductor" },
      { id: 103, name: "MinaRed", avatar: null, role: "Cleaner" },
    ],
    projects: [
      MOCK_MANGA_LIST.data[0],
      MOCK_MANGA_LIST.data[4],
    ],
  },
};

export const MOCK_RANKING = {
  data: [
    {
      position: 1,
      id: 5001,
      name: "CamilaLectura",
      avatar: null,
      xp: 9850,
      level: 42,
      title: "Lectora Legendaria",
      rarity: "gold",
      achievements_count: 31,
    },
  ],
  total_achievements: 50,
};

export const MOCK_UPLOADERS_RANKING = {
  users: [
    {
      id: 801,
      name: "KiraUploader",
      avatar: null,
      mangas_count: 18,
      chapters_count: 420,
      total: 438,
      vip: { active: true },
    },
  ],
  groups: [
    {
      name: "Redice Fansub",
      chapters_count: 342,
    },
  ],
};

export const MOCK_HIGHLIGHTS = {
  tab: "top",
  data: [
    {
      id: 901,
      body: "Ese giro al final del capítulo 180 me dejó sin palabras, increíble dibujo.",
      author: "MateoScan",
      author_level: 19,
      author_vip: true,
      reactions: 48,
      replies: 4,
      created_at: "2026-12-02T10:00:00Z",
      manga: {
        slug: "solo-leveling-arise",
        title: "Solo Leveling: Arise",
        cover: "https://lectortmo.online/covers/solo-leveling.webp",
        type: "Manhwa",
      },
      chapter: {
        number: "180",
        slug: "solo-leveling-arise-cap-180",
      },
    },
  ],
};

export const MOCK_NOTIFICATIONS = {
  data: [
    {
      manga_title: "Hilos del Destino (Novela)",
      manga_slug: "hilos-del-destino-novela",
      cover: "https://lectortmo.online/covers/hilos.webp",
      chapter_number: "0",
      chapter_slug: "hilos-del-destino-novela-capitulo-0-m852",
      published_at: "Hace 10 min",
    },
  ],
};

export const MOCK_CHAPTER_COMMENTS = {
  data: [
    {
      id: 301,
      author: "SofíaN",
      author_avatar: null,
      body: "Excelente traducción, muy fluida de leer en modo novela.",
      pinned: true,
      author_vip: false,
      score: 14,
      created_at: "2026-12-02T11:00:00Z",
    },
  ],
};

export const MOCK_MANGA_COMMENTS = {
  data: [
    {
      id: 401,
      author: "DiegoR",
      author_avatar: null,
      body: "Una de las mejores adaptaciones de acción en el catálogo.",
      pinned: false,
      author_vip: true,
      score: 21,
      created_at: "2026-12-03T09:30:00Z",
    },
  ],
};

function jsonResponse(payload, status = 200, headers = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      ...headers,
    },
  });
}

/**
 * Crea un fetchImpl compatible con sdk/kino-shim.mjs para probar distintos escenarios.
 */
export function createScenarioFetch(scenario = "ok", logBucket = []) {
  const attempts = new Map();

  return async function scenarioFetch(url, init = {}) {
    const parsed = new URL(String(url));
    const path = parsed.pathname;
    const n = (attempts.get(path) || 0) + 1;
    attempts.set(path, n);

    logBucket.push({
      url: parsed.pathname + parsed.search,
      method: init.method || "GET",
      attempt: n,
      headers: init.headers || {},
    });

    if (scenario === "cloudflare_403") {
      return new Response(
        "<!DOCTYPE html><html><title>Just a moment...</title><body>cf-turnstile challenge</body></html>",
        {
          status: 403,
          headers: {
            "content-type": "text/html; charset=utf-8",
            "cf-mitigated": "challenge",
          },
        },
      );
    }

    if ((scenario === "rate_limit_429_then_ok" || scenario === "server_503_then_ok") && n === 1) {
      const status = scenario === "rate_limit_429_then_ok" ? 429 : 503;
      return new Response(JSON.stringify({ message: "Temporalmente saturado" }), {
        status,
        headers: { "content-type": "application/json" },
      });
    }

    if (path === "/api/search") {
      const q = (parsed.searchParams.get("q") || "").toLowerCase();
      const filtered = MOCK_MANGA_LIST.data.filter(
        (m) => !q || m.title.toLowerCase().includes(q) || m.slug.toLowerCase().includes(q),
      );
      return jsonResponse({ data: filtered });
    }

    if (path === "/api/mangas-index") {
      const letter = (parsed.searchParams.get("letter") || "A").toUpperCase();
      const entries =
        letter === "S"
          ? [{ slug: "solo-leveling-arise", title: "Solo Leveling: Arise" }]
          : letter === "F"
            ? [{ slug: "frieren-mas-alla-del-viaje", title: "Frieren: Más allá del viaje" }]
            : [
                { slug: "solo-leveling-arise", title: "Solo Leveling: Arise" },
                { slug: "frieren-mas-alla-del-viaje", title: "Frieren: Más allá del viaje" },
                { slug: "hilos-del-destino-novela", title: "Hilos del Destino (Novela)" },
              ];
      return jsonResponse({ data: entries, count: entries.length, letter });
    }

    if (path === "/api/genres") {
      return jsonResponse(MOCK_GENRES);
    }

    if (path === "/api/mangas") {
      if (scenario === "schema_drift_soft") {
        const drifted = {
          data: MOCK_MANGA_LIST.data.slice(0, 2),
          links: MOCK_MANGA_LIST.links,
          meta: { current_page: 1, last_page: 1, per_page: 12 }, // falta `total` -> softValidation
        };
        return jsonResponse(drifted);
      }
      const pageNum = Math.max(1, Number(parsed.searchParams.get("page") || "1") || 1);
      const order = parsed.searchParams.get("order") || "views_today";
      if (scenario === "next_page_error_once" && pageNum === 2) {
        const errKey = "err_page_2";
        const errCount = (attempts.get(errKey) || 0) + 1;
        attempts.set(errKey, errCount);
        if (errCount === 1) {
          return new Response(JSON.stringify({ message: "Error temporal al cargar página 2" }), {
            status: 500,
            headers: { "content-type": "application/json" },
          });
        }
      }
      if (scenario === "multi_page_catalog" || scenario === "next_page_error_once") {
        const lastPage = 7;
        const perPage = 12;
        const pageItems = Array.from({ length: perPage }, (_, idx) => {
          // Simula un ítem solapado entre página 1 y 2 en tendencias para probar deduplicación
          if (pageNum === 2 && idx === 0) {
            return {
              ...MOCK_MANGA_LIST.data[0],
              slug: `${order}-p1-item-11`,
              title: `${order} Manga P1-11`,
              cover: `https://lectortmo.online/covers/${order}-1-11.webp`,
              type: "Manhwa",
              total_chapters: 50,
              adult: false,
            };
          }
          const num = idx + 1;
          return {
            slug: `${order}-p${pageNum}-item-${num}`,
            lang: "es",
            title: `${order} Manga P${pageNum}-${num}`,
            cover: `https://lectortmo.online/covers/${order}-${pageNum}-${num}.webp`,
            type: num % 3 === 0 ? "Manga" : "Manhwa",
            synopsis: "Sinopsis breve.",
            status: "En curso",
            score: 8.9,
            views: 100000 - pageNum * 1000 - num,
            views_today: 5000 - pageNum * 100 - num,
            views_week: 20000 - pageNum * 200 - num,
            views_month: 80000 - pageNum * 500 - num,
            total_chapters: 40 + num,
            last_updated: "2026-12-01T14:20:00Z",
            demography: "Shounen",
            adult: false,
          };
        });
        return jsonResponse({
          data: pageItems,
          links: {
            first: `https://lectortmo.online/api/mangas?order=${order}&page=1`,
            last: `https://lectortmo.online/api/mangas?order=${order}&page=${lastPage}`,
            prev: pageNum > 1 ? `https://lectortmo.online/api/mangas?order=${order}&page=${pageNum - 1}` : null,
            next: pageNum < lastPage ? `https://lectortmo.online/api/mangas?order=${order}&page=${pageNum + 1}` : null,
          },
          meta: {
            current_page: pageNum,
            from: (pageNum - 1) * perPage + 1,
            last_page: lastPage,
            path: "https://lectortmo.online/api/mangas",
            per_page: perPage,
            to: pageNum * perPage,
            total: lastPage * perPage,
          },
        });
      }
      const q = (parsed.searchParams.get("q") || parsed.searchParams.get("search") || "").toLowerCase();
      const genre = (parsed.searchParams.get("genre") || "").toLowerCase();
      if (q) {
        const filtered = MOCK_MANGA_LIST.data.filter(
          (m) => m.title.toLowerCase().includes(q) || m.slug.toLowerCase().includes(q),
        );
        return jsonResponse({
          ...MOCK_MANGA_LIST,
          data: filtered,
          meta: { ...MOCK_MANGA_LIST.meta, total: filtered.length, last_page: 1 },
        });
      }
      if (genre === "accion" || genre === "romance") {
        const subset =
          genre === "romance"
            ? [MOCK_MANGA_LIST.data[2], MOCK_MANGA_LIST.data[1]]
            : [MOCK_MANGA_LIST.data[1], MOCK_MANGA_LIST.data[3]];
        return jsonResponse({
          ...MOCK_MANGA_LIST,
          data: subset,
          meta: { ...MOCK_MANGA_LIST.meta, total: subset.length, last_page: 1 },
        });
      }
      return jsonResponse(MOCK_MANGA_LIST);
    }

    if (path === "/api/chapters/latest" || path === "/api/latest-chapters") {
      const type = (parsed.searchParams.get("type") || "all").toLowerCase();
      if (scenario === "latest_mixed_novels") {
        return jsonResponse({
          ...MOCK_LATEST_CHAPTERS,
          data: MOCK_LATEST_CHAPTERS.data,
        });
      }
      const items =
        type === "all"
          ? MOCK_LATEST_CHAPTERS.data
          : MOCK_LATEST_CHAPTERS.data.filter((c) => (c.type || "").toLowerCase() === type);
      return jsonResponse({
        ...MOCK_LATEST_CHAPTERS,
        data: items,
      });
    }

    if (path.endsWith("/reactions")) {
      return jsonResponse({ reactions: { r1: 5, r3: 2 }, my: [] });
    }
    if (path.endsWith("/list-stats")) {
      return jsonResponse({
        counts: {
          leido: 410,
          leyendo: 980,
          pendiente: 320,
          siguiendo: 1240,
          favorito: 675,
          lo_tengo: 12,
          abandonado: 8,
        },
      });
    }
    if (path.endsWith("/read-chapters")) {
      return jsonResponse({ data: ["solo-leveling-arise-cap-179"] });
    }
    if (path.endsWith("/reviews")) {
      return jsonResponse({ count: 42, average: 9.4, data: [] });
    }
    if (path.startsWith("/api/mangas/") && path.endsWith("/comments")) {
      if (path.includes("esfuerzo-de-los-profesores")) {
        return jsonResponse({ data: [] });
      }
      return jsonResponse(MOCK_MANGA_COMMENTS);
    }

    if (path === "/api/mangas/hilos-del-destino-novela") {
      return jsonResponse(MOCK_NOVEL_DETAIL);
    }
    if (path === "/api/mangas/esfuerzo-de-los-profesores") {
      return jsonResponse(MOCK_NULLABLE_MANGA_DETAIL);
    }
    if (path === "/api/mangas/solo-leveling-arise-en") {
      return jsonResponse(MOCK_MANGA_DETAIL_EN);
    }

    if (path.startsWith("/api/mangas/")) {
      return jsonResponse(MOCK_MANGA_DETAIL);
    }

    if (path.endsWith("/comments")) {
      return jsonResponse(MOCK_CHAPTER_COMMENTS);
    }

    if (path === "/api/chapters/hilos-del-destino-novela-capitulo-0-m852") {
      return jsonResponse(MOCK_NOVEL_CHAPTER_DETAIL);
    }

    if (path === "/api/chapters/hilos-del-destino-novela-capitulo-1") {
      return jsonResponse(MOCK_NOVEL_CHAPTER_NEXT);
    }

    if (path === "/api/chapters/solo-leveling-arise-cap-181") {
      return jsonResponse(MOCK_CHAPTER_DETAIL_NEXT);
    }

    if (path === "/api/chapters/mi-esposa-es-una-chica-magica-capitulo-0") {
      return jsonResponse(MOCK_BROKEN_CHAPTER_DETAIL);
    }

    if (path.startsWith("/api/chapters/")) {
      if (scenario === "schema_invalid_strict") {
        return jsonResponse({ data: { slug: "solo-leveling-arise-cap-180", number: "180" } });
      }
      return jsonResponse(MOCK_CHAPTER_DETAIL);
    }

    if (path === "/api/groups") {
      return jsonResponse(MOCK_GROUPS);
    }

    if (path.startsWith("/api/groups/")) {
      return jsonResponse(MOCK_GROUP_DETAIL);
    }

    if (path === "/api/ranking/uploaders") {
      return jsonResponse(MOCK_UPLOADERS_RANKING);
    }

    if (path === "/api/ranking") {
      return jsonResponse(MOCK_RANKING);
    }

    if (path === "/api/comments/highlights") {
      return jsonResponse(MOCK_HIGHLIGHTS);
    }

    if (path === "/api/notifications") {
      return jsonResponse(MOCK_NOTIFICATIONS);
    }

    if (path === "/api/chapter-reports/public") {
      return jsonResponse({ ok: true, id: 77, hits: 1 });
    }

    if (path === "/api/views" || path === "/api/views/track") {
      return new Response(null, { status: 204 });
    }

    return jsonResponse({ error: "Not found" }, 404);
  };
}
