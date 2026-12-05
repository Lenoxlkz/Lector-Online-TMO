/**
 * Fixtures y simulador HTTP determinista de LectorTMO para tests offline y banco de pruebas.
 */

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
    to: 4,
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
      },
      {
        number: "179",
        chapter_type: "chapter",
        slug: "solo-leveling-arise-cap-179",
        title: "El despertar",
        lang: "es",
        page_count: 4,
        published_at: "2026-11-24",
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
    page_count: 4,
    views: 14200,
    published_at: "2026-12-01",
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
    next: null,
  },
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
  ],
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

    if (path === "/api/mangas") {
      if (scenario === "schema_drift_soft") {
        const drifted = {
          data: MOCK_MANGA_LIST.data.slice(0, 2),
          links: MOCK_MANGA_LIST.links,
          meta: { current_page: 1, last_page: 1, per_page: 12 }, // falta `total` -> softValidation
        };
        return jsonResponse(drifted);
      }
      const q = (parsed.searchParams.get("search") || "").toLowerCase();
      if (q) {
        const filtered = MOCK_MANGA_LIST.data.filter((m) =>
          m.title.toLowerCase().includes(q),
        );
        return jsonResponse({
          ...MOCK_MANGA_LIST,
          data: filtered,
          meta: { ...MOCK_MANGA_LIST.meta, total: filtered.length, last_page: 1 },
        });
      }
      return jsonResponse(MOCK_MANGA_LIST);
    }

    if (path === "/api/chapters/latest" || path === "/api/latest-chapters") {
      return jsonResponse(MOCK_LATEST_CHAPTERS);
    }

    if (path.startsWith("/api/mangas/")) {
      return jsonResponse(MOCK_MANGA_DETAIL);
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

    if (path === "/api/ranking") {
      return jsonResponse(MOCK_RANKING);
    }

    if (path === "/api/views" || path === "/api/views/track") {
      return new Response(null, { status: 204 });
    }

    return jsonResponse({ error: "Not found" }, 404);
  };
}
