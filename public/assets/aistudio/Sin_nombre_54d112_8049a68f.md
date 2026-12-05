# Sin_nombre_54d112.zip — Cliente API TypeScript

Contenido completo del zip, un archivo por sección y en el mismo orden lógico.

## Estructura

```
Sin_nombre_54d112.zip
├── package.json
├── tsconfig.json
├── README.md
├── demo.ts
└── api_client.ts
```

## Índice

1. [package.json](#1-package-json) — 241 bytes
2. [tsconfig.json](#2-tsconfig-json) — 319 bytes
3. [README.md](#3-readme-md) — 3,206 bytes
4. [demo.ts](#4-demo-ts) — 5,256 bytes
5. [api_client.ts](#5-api-client-ts) — 57,854 bytes

---

## 1. package.json

````json
{
  "name": "sin_nombre",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "demo": "tsx demo.ts",
    "typecheck": "tsc --noEmit"
  },
  "devDependencies": {
    "tsx": "^4",
    "typescript": "^5",
    "@types/node": "^22"
  }
}
````

---

## 2. tsconfig.json

````json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "lib": [
      "ES2022",
      "DOM"
    ],
    "types": [
      "node"
    ],
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true
  },
  "include": [
    "api_client.ts",
    "demo.ts"
  ]
}
````

---

## 3. README.md

````markdown
# Cliente API · Sin nombre

Generado con **rae-web** (modo manual) en TypeScript.

## Endpoints

| # | Método | Ruta | Estado | Parámetros configurables |
|---|--------|------|--------|---------------------------|
| 1 | GET | /api/chapters/i-just-went-for-a-health-checkup-chapter-1-sgth | 200 | ruta: chapters |
| 2 | POST | /api/views | 204 | cuerpo JSON |
| 3 | GET | /api/chapters/latest?lang=en&type=all&page=1… | 200 | query: lang, type, page |
| 4 | GET | /api/mangas?order=views_today&per_page=12… | 200 | query: order, per_page, lang |
| 5 | GET | /api/mangas?order=views_week&per_page=12&… | 200 | query: order, per_page, lang |
| 6 | GET | /api/mangas?order=views_month&per_page=12… | 200 | query: order, per_page, lang |
| 7 | GET | /api/mangas?order=new&per_page=12&lang=en… | 200 | query: order, per_page, lang |
| 8 | GET | /api/groups | 200 | — |
| 9 | GET | /api/comments/highlights?tab=top&limit=6&lang=en… | 200 | query: tab, limit, lang |
| 10 | GET | /api/chapters/i-just-went-for-a-health-checkup-chapter-1-sgth | 200 | ruta: chapters |
| 11 | POST | /api/views | 204 | cuerpo JSON |
| 12 | GET | /api/chapters/latest?lang=en&type=all&page=1… | 200 | query: lang, type, page |
| 13 | GET | /api/mangas?order=views_today&per_page=12… | 200 | query: order, per_page, lang |
| 14 | GET | /api/mangas?order=views_week&per_page=12&… | 200 | query: order, per_page, lang |
| 15 | GET | /api/mangas?order=views_month&per_page=12… | 200 | query: order, per_page, lang |
| 16 | GET | /api/mangas?order=new&per_page=12&lang=en… | 200 | query: order, per_page, lang |
| 17 | GET | /api/groups | 200 | — |
| 18 | GET | /api/comments/highlights?tab=top&limit=6&lang=en… | 200 | query: tab, limit, lang |
| 19 | GET | /api/mangas/someone-stop-her | 200 | ruta: mangas |
| 20 | GET | /api/mangas/someone-stop-her/reactions | 200 | ruta: mangas |
| 21 | GET | /api/mangas?genre=en-drama&per_page=14&la… | 200 | query: genre, per_page, lang |
| 22 | GET | /api/mangas/someone-stop-her/list-stats | 200 | ruta: mangas, someone_stop_her |
| 23 | GET | /api/mangas/someone-stop-her/read-chapters | 200 | ruta: mangas, someone_stop_her |
| 24 | GET | /api/mangas/someone-stop-her/reviews | 200 | ruta: mangas |
| 25 | GET | /api/ranking | 200 | — |
| 26 | POST | /api/views | 204 | cuerpo JSON |
| 27 | GET | /api/chapters/someone-stop-her-chapter-0-ikPJ | 200 | ruta: chapters |
| 28 | POST | /api/views | 204 | cuerpo JSON |
| 29 | GET | /api/mangas?genre=en-drama&per_page=30&or… | 200 | query: genre, per_page, order, lang |
| 30 | GET | /api/chapters/someone-stop-her-chapter-0-ikPJ/comments | 200 | ruta: chapters |

## Autenticación detectada

- No se detectaron credenciales en el tráfico capturado.

## Notas

- Los valores observados (query, segmentos de ruta y cuerpo) van como **valores por defecto** de cada función: sobrescríbelos al llamar (p. ej. `get_v1_products(limit="10")`).
- Los endpoints con estado **204, 204, 204, 204** responden sin cuerpo: la función devuelve `None`/`null` sin intentar leer la respuesta.
- Si el sitio rediseña su frontend, este cliente **no se rompe**: consume la misma API que la web (la ventaja sobre un scraper).
````

---

## 4. demo.ts

````typescript
/**
 * Demo de integración: llama a todos los endpoints del cliente generado
 * y valida las respuestas en runtime (forma observada). Ejecutar:
 *   npm install && npm run demo
 */
import {
  ApiError,
  ApiValidationError,
  getChaptersIJustWentForAHealthCheckupChapter1Sgth,
  postApiViews,
  getChaptersLatest,
  getApiMangas,
  getApiMangas2,
  getApiMangas3,
  getApiMangas4,
  getApiGroups,
  getCommentsHighlights,
  getChaptersIJustWentForAHealthCheckupChapter1Sgth2,
  postApiViews2,
  getChaptersLatest2,
  getApiMangas5,
  getApiMangas6,
  getApiMangas7,
  getApiMangas8,
  getApiGroups2,
  getCommentsHighlights2,
  getMangasSomeoneStopHer,
  getSomeoneStopHerReactions,
  getApiMangas9,
  getSomeoneStopHerListStats,
  getSomeoneStopHerReadChapters,
  getSomeoneStopHerReviews,
  getApiRanking,
  postApiViews3,
  getChaptersSomeoneStopHerChapter0IkPJ,
  postApiViews4,
  getApiMangas10,
  getSomeoneStopHerChapter0IkPJComments,
} from "./api_client.js";

async function main(): Promise<void> {
  const endpoints: Array<[string, () => Promise<unknown>]> = [
  ["GET /api/chapters/i-just-went-for-a-health-checkup-chapter-1-sgth", () => getChaptersIJustWentForAHealthCheckupChapter1Sgth({ chapters: "i-just-went-for-a-health-checkup-chapter-1-sgth" })],
  ["POST /api/views", () => postApiViews({ type: "chapter", slug: "i-just-went-for-a-health-checkup-chapter-1-sgth" })],
  ["GET /api/chapters/latest", () => getChaptersLatest({ lang: "en", type: "all", page: "1" })],
  ["GET /api/mangas", () => getApiMangas({ order: "views_today", perPage: "12", lang: "en" })],
  ["GET /api/mangas", () => getApiMangas2({ order: "views_week", perPage: "12", lang: "en" })],
  ["GET /api/mangas", () => getApiMangas3({ order: "views_month", perPage: "12", lang: "en" })],
  ["GET /api/mangas", () => getApiMangas4({ order: "new", perPage: "12", lang: "en" })],
  ["GET /api/groups", () => getApiGroups()],
  ["GET /api/comments/highlights", () => getCommentsHighlights({ tab: "top", limit: "6", lang: "en" })],
  ["GET /api/chapters/i-just-went-for-a-health-checkup-chapter-1-sgth", () => getChaptersIJustWentForAHealthCheckupChapter1Sgth2({ chapters: "i-just-went-for-a-health-checkup-chapter-1-sgth" })],
  ["POST /api/views", () => postApiViews2({ type: "chapter", slug: "i-just-went-for-a-health-checkup-chapter-1-sgth" })],
  ["GET /api/chapters/latest", () => getChaptersLatest2({ lang: "en", type: "all", page: "1" })],
  ["GET /api/mangas", () => getApiMangas5({ order: "views_today", perPage: "12", lang: "en" })],
  ["GET /api/mangas", () => getApiMangas6({ order: "views_week", perPage: "12", lang: "en" })],
  ["GET /api/mangas", () => getApiMangas7({ order: "views_month", perPage: "12", lang: "en" })],
  ["GET /api/mangas", () => getApiMangas8({ order: "new", perPage: "12", lang: "en" })],
  ["GET /api/groups", () => getApiGroups2()],
  ["GET /api/comments/highlights", () => getCommentsHighlights2({ tab: "top", limit: "6", lang: "en" })],
  ["GET /api/mangas/someone-stop-her", () => getMangasSomeoneStopHer({ mangas: "someone-stop-her" })],
  ["GET /api/mangas/someone-stop-her/reactions", () => getSomeoneStopHerReactions({ mangas: "someone-stop-her" })],
  ["GET /api/mangas", () => getApiMangas9({ genre: "en-drama", perPage: "14", lang: "en" })],
  ["GET /api/mangas/someone-stop-her/list-stats", () => getSomeoneStopHerListStats({ mangas: "someone-stop-her", someoneStopHer: "list-stats" })],
  ["GET /api/mangas/someone-stop-her/read-chapters", () => getSomeoneStopHerReadChapters({ mangas: "someone-stop-her", someoneStopHer: "read-chapters" })],
  ["GET /api/mangas/someone-stop-her/reviews", () => getSomeoneStopHerReviews({ mangas: "someone-stop-her" })],
  ["GET /api/ranking", () => getApiRanking()],
  ["POST /api/views", () => postApiViews3({ type: "manga", slug: "someone-stop-her" })],
  ["GET /api/chapters/someone-stop-her-chapter-0-ikPJ", () => getChaptersSomeoneStopHerChapter0IkPJ({ chapters: "someone-stop-her-chapter-0-ikPJ" })],
  ["POST /api/views", () => postApiViews4({ type: "chapter", slug: "someone-stop-her-chapter-0-ikPJ" })],
  ["GET /api/mangas", () => getApiMangas10({ genre: "en-drama", perPage: "30", order: "views", lang: "en" })],
  ["GET /api/chapters/someone-stop-her-chapter-0-ikPJ/comments", () => getSomeoneStopHerChapter0IkPJComments({ chapters: "someone-stop-her-chapter-0-ikPJ" })],
  ];
  let ok = 0;
  let fail = 0;
  for (const [label, invoke] of endpoints) {
    try {
      const data = await invoke();
      const resumen = data === null ? "204/304 → null" : JSON.stringify(data).slice(0, 120);
      console.log(`OK   ${label} → ${resumen}`);
      ok++;
    } catch (e) {
      if (e instanceof ApiError) {
        console.error(`FAIL ${label} → HTTP ${e.status}: ${e.body.slice(0, 120)}`);
      } else if (e instanceof ApiValidationError) {
        console.error(`FAIL ${label} → contrato: ${e.issues.slice(0, 2).join("; ")}`);
      } else {
        console.error(`FAIL ${label} → ${(e as Error).message}`);
      }
      fail++;
    }
  }
  console.log(`\n${ok} OK, ${fail} FAIL de ${endpoints.length} endpoints`);
  if (fail > 0) throw new Error(`${fail} endpoint(s) fallaron`);
}

main().catch((e) => {
  console.error("Error fatal del demo:", e);
  throw e;
});
````

---

## 5. api_client.ts

````typescript
/**
 * Cliente API generado con rae-web (modo manual).
 * Proyecto: Sin nombre
 * Endpoints: 30
 *
 * Cada función replica una llamada observada en el tráfico. Los valores
 * observados van como valores por defecto: pasa los tuyos al llamar.
 * Las respuestas sin cuerpo (204/205/304) devuelven null. Los errores
 * HTTP (ApiError) incluyen estado, ruta y cuerpo de la respuesta.
 * Cada respuesta JSON se VALIDA en runtime contra la forma observada
 * (ApiValidationError si el servidor cambia el contrato).
 */

export let BASE_URL: string = "https://lectortmo.online";

/** Cambia la URL base (p. ej. para apuntar a staging o a un proxy). */
export function setBaseUrl(url: string): void {
  BASE_URL = url.replace(/\/$/, "");
}

/** Error HTTP: incluye estado, ruta y el cuerpo de la respuesta. */
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly path: string,
    public readonly body: string,
  ) {
    super(`HTTP ${status} en ${path}${body ? `: ${body.slice(0, 300)}` : ""}`);
    this.name = "ApiError";
  }
}

/** La respuesta no tiene la forma observada cuando se capturó el tráfico. */
export class ApiValidationError extends Error {
  constructor(
    public readonly path: string,
    public readonly issues: string[],
  ) {
    super(`Respuesta de ${path} no coincide con el contrato observado: ${issues.join("; ")}`);
    this.name = "ApiValidationError";
  }
}

type Shape = null | "string" | "number" | "boolean" | { __array: Shape } | { [k: string]: Shape };

/** Valida en runtime que la respuesta tenga la forma observada. */
function validate(value: unknown, shape: Shape, path: string, issues: string[]): void {
  if (shape === null || shape === undefined) return;
  if (typeof shape === "string") {
    if (typeof value !== shape) issues.push(`${path}: esperaba ${shape}, llegó ${value === null ? "null" : typeof value}`);
    return;
  }
  if ("__array" in shape) {
    if (!Array.isArray(value)) {
      issues.push(`${path}: esperaba array, llegó ${value === null ? "null" : typeof value}`);
      return;
    }
    value.forEach((item, i) => validate(item, shape.__array, `${path}[${i}]`, issues));
    return;
  }
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    issues.push(`${path}: esperaba objeto, llegó ${value === null ? "null" : typeof value}`);
    return;
  }
  const obj = value as Record<string, unknown>;
  for (const key of Object.keys(shape)) {
    if (!(key in obj)) issues.push(`${path}.${key}: falta en la respuesta`);
    else validate(obj[key], (shape as Record<string, Shape>)[key], `${path}.${key}`, issues);
  }
}

/** Petición central: 204/205/304 → null; ApiError con detalle; JSON validado. */
async function request<T>(path: string, shape: Shape, init: RequestInit = {}): Promise<T> {
  const resp = await fetch(BASE_URL + path, {
    ...init,
    headers: {
      ...(init.headers as Record<string, string> | undefined),
    },
  });
  // 304 no es "ok" para fetch pero SÍ es una respuesta sin cuerpo válida:
  // comprobarlo ANTES de lanzar ApiError
  if (resp.status === 304 || resp.status === 204 || resp.status === 205) return null as T;
  if (!resp.ok) {
    let detail = "";
    try { detail = await resp.text(); } catch { /* cuerpo ilegible */ }
    throw new ApiError(resp.status, path, detail);
  }
  if (resp.headers.get("content-length") === "0") return null as T;
  const ct = resp.headers.get("content-type") ?? "";
  if (!ct.includes("json")) return await resp.text() as T;
  const data: unknown = await resp.json();
  const issues: string[] = [];
  validate(data, shape, "$", issues);
  if (issues.length) throw new ApiValidationError(path, issues.slice(0, 5));
  return data as T; // ya validado: la forma coincide con el contrato observado
}

/* Formas observadas (validación runtime) y tipos por endpoint. */
/** Forma observada de la respuesta de GET /api/chapters/i-just-went-for-a-health-checkup-chapter-1-sgth. */
const SHAPE_GetChaptersIJustWentForAHealthCheckupChapter1SgthResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","lang_info":{"name":"string","code":"string","flag":"string","color":"string"},"reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/i-just-went-for-a-health-checkup-chapter-1-sgth (null observado → unknown). */
export interface GetChaptersIJustWentForAHealthCheckupChapter1SgthResponse {
    "data": {
    "slug": string;
    "number": string;
    "chapter_type": string;
    "volume": unknown;
    "title": string;
    "lang": string;
    "lang_info": {
    "name": string;
    "code": string;
    "flag": string;
    "color": string;
  };
    "reader_type": string;
    "mangadex_id": unknown;
    "pages": string[];
    "text_content": unknown;
    "page_count": number;
    "views": number;
    "published_at": string;
    "group_credit": unknown;
    "translator_credit": unknown;
    "submitted_by": unknown;
    "manga": {
    "slug": string;
    "title": string;
    "cover": string;
    "type": string;
    "status": string;
    "synopsis": string;
    "total_chapters": number;
    "genres": {
    "name": string;
    "slug": string;
  }[];
  };
  };
    "adult": boolean;
    "nav": {
    "prev": unknown;
    "next": {
    "number": string;
    "chapter_type": string;
    "slug": string;
  };
  };
    "available_langs": {
    "slug": string;
    "name": string;
    "code": string;
    "flag": string;
    "color": string;
    "flag_url": string;
  }[];
    "chapters": {
    "number": string;
    "chapter_type": string;
    "volume": unknown;
    "slug": string;
    "lang": string;
    "published_at": string;
  }[];
    "download_url": unknown;
  };

/** Forma observada de la respuesta de GET /api/chapters/latest. */
const SHAPE_GetChaptersLatestResponse: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

/** Respuesta observada de GET /api/chapters/latest (null observado → unknown). */
export interface GetChaptersLatestResponse {
    "data": ({
    "slug": string;
    "title": string;
    "cover": string;
    "type": string;
    "chapter": string;
    "chapter_slug": string;
    "published_at": string;
    "demography": unknown;
    "adult": boolean;
    "status": string;
    "total_chapters": number;
  } | {
    "slug": string;
    "title": string;
    "cover": string;
    "type": string;
    "chapter": string;
    "chapter_slug": string;
    "published_at": string;
    "demography": string;
    "adult": boolean;
    "status": string;
    "total_chapters": number;
  })[];
    "has_more": boolean;
    "page": number;
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangasResponse: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangasResponse {
    "data": ({
    "slug": string;
    "lang": string;
    "title": string;
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": unknown;
    "adult": boolean;
  } | {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": unknown;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": unknown;
    "adult": boolean;
  })[];
    "links": {
    "first": string;
    "last": string;
    "prev": unknown;
    "next": string;
  };
    "meta": {
    "current_page": number;
    "from": number;
    "last_page": number;
    "links": ({
    "url": unknown;
    "label": string;
    "page": unknown;
    "active": boolean;
  } | {
    "url": string;
    "label": string;
    "page": number;
    "active": boolean;
  } | {
    "url": unknown;
    "label": string;
    "active": boolean;
  })[];
    "path": string;
    "per_page": number;
    "to": number;
    "total": number;
  };
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas2Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas2Response {
    "data": ({
    "slug": string;
    "lang": string;
    "title": string;
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": unknown;
    "adult": boolean;
  } | {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": unknown;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": unknown;
    "adult": boolean;
  })[];
    "links": {
    "first": string;
    "last": string;
    "prev": unknown;
    "next": string;
  };
    "meta": {
    "current_page": number;
    "from": number;
    "last_page": number;
    "links": ({
    "url": unknown;
    "label": string;
    "page": unknown;
    "active": boolean;
  } | {
    "url": string;
    "label": string;
    "page": number;
    "active": boolean;
  } | {
    "url": unknown;
    "label": string;
    "active": boolean;
  })[];
    "path": string;
    "per_page": number;
    "to": number;
    "total": number;
  };
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas3Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas3Response {
    "data": ({
    "slug": string;
    "lang": string;
    "title": string;
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": unknown;
    "adult": boolean;
  } | {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": unknown;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": unknown;
    "adult": boolean;
  })[];
    "links": {
    "first": string;
    "last": string;
    "prev": unknown;
    "next": string;
  };
    "meta": {
    "current_page": number;
    "from": number;
    "last_page": number;
    "links": ({
    "url": unknown;
    "label": string;
    "page": unknown;
    "active": boolean;
  } | {
    "url": string;
    "label": string;
    "page": number;
    "active": boolean;
  } | {
    "url": unknown;
    "label": string;
    "active": boolean;
  })[];
    "path": string;
    "per_page": number;
    "to": number;
    "total": number;
  };
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas4Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas4Response {
    "data": ({
    "slug": string;
    "lang": string;
    "title": string;
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": unknown;
    "adult": boolean;
  } | {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": string;
    "adult": boolean;
  } | {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": unknown;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": unknown;
    "adult": boolean;
  })[];
    "links": {
    "first": string;
    "last": string;
    "prev": unknown;
    "next": string;
  };
    "meta": {
    "current_page": number;
    "from": number;
    "last_page": number;
    "links": ({
    "url": unknown;
    "label": string;
    "page": unknown;
    "active": boolean;
  } | {
    "url": string;
    "label": string;
    "page": number;
    "active": boolean;
  } | {
    "url": unknown;
    "label": string;
    "active": boolean;
  })[];
    "path": string;
    "per_page": number;
    "to": number;
    "total": number;
  };
  };

/** Forma observada de la respuesta de GET /api/groups. */
const SHAPE_GetApiGroupsResponse: Shape = {"data":{"__array":{"slug":"string","name":"string","description":"string","logo":"string","banner":"string","leader_id":"number","member_count":"number"}}};

/** Respuesta observada de GET /api/groups (null observado → unknown). */
export interface GetApiGroupsResponse {
    "data": ({
    "slug": string;
    "name": string;
    "description": string;
    "logo": string;
    "banner": string;
    "discord": unknown;
    "twitter": unknown;
    "website": unknown;
    "tags": unknown;
    "leader_id": number;
    "member_count": number;
  } | {
    "slug": string;
    "name": string;
    "description": string;
    "logo": string;
    "banner": unknown;
    "discord": unknown;
    "twitter": unknown;
    "website": unknown;
    "tags": unknown;
    "leader_id": number;
    "member_count": number;
  } | {
    "slug": string;
    "name": string;
    "description": string;
    "logo": unknown;
    "banner": unknown;
    "discord": unknown;
    "twitter": unknown;
    "website": unknown;
    "tags": unknown;
    "leader_id": number;
    "member_count": number;
  } | {
    "slug": string;
    "name": string;
    "description": unknown;
    "logo": unknown;
    "banner": unknown;
    "discord": unknown;
    "twitter": unknown;
    "website": unknown;
    "tags": unknown;
    "leader_id": number;
    "member_count": number;
  } | {
    "slug": string;
    "name": string;
    "description": unknown;
    "logo": string;
    "banner": string;
    "discord": unknown;
    "twitter": unknown;
    "website": unknown;
    "tags": unknown;
    "leader_id": number;
    "member_count": number;
  })[];
  };

/** Forma observada de la respuesta de GET /api/comments/highlights. */
const SHAPE_GetCommentsHighlightsResponse: Shape = {"tab":"string"};

/** Respuesta observada de GET /api/comments/highlights (null observado → unknown). */
export interface GetCommentsHighlightsResponse {
    "tab": string;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/chapters/i-just-went-for-a-health-checkup-chapter-1-sgth. */
const SHAPE_GetChaptersIJustWentForAHealthCheckupChapter1Sgth2Response: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","lang_info":{"name":"string","code":"string","flag":"string","color":"string"},"reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/i-just-went-for-a-health-checkup-chapter-1-sgth (null observado → unknown). */
export interface GetChaptersIJustWentForAHealthCheckupChapter1Sgth2Response {
    "data": {
    "slug": string;
    "number": string;
    "chapter_type": string;
    "volume": unknown;
    "title": string;
    "lang": string;
    "lang_info": {
    "name": string;
    "code": string;
    "flag": string;
    "color": string;
  };
    "reader_type": string;
    "mangadex_id": unknown;
    "pages": string[];
    "text_content": unknown;
    "page_count": number;
    "views": number;
    "published_at": string;
    "group_credit": unknown;
    "translator_credit": unknown;
    "submitted_by": unknown;
    "manga": {
    "slug": string;
    "title": string;
    "cover": string;
    "type": string;
    "status": string;
    "synopsis": string;
    "total_chapters": number;
    "genres": {
    "name": string;
    "slug": string;
  }[];
  };
  };
    "adult": boolean;
    "nav": {
    "prev": unknown;
    "next": {
    "number": string;
    "chapter_type": string;
    "slug": string;
  };
  };
    "available_langs": {
    "slug": string;
    "name": string;
    "code": string;
    "flag": string;
    "color": string;
    "flag_url": string;
  }[];
    "chapters": {
    "number": string;
    "chapter_type": string;
    "volume": unknown;
    "slug": string;
    "lang": string;
    "published_at": string;
  }[];
    "download_url": unknown;
  };

/** Forma observada de la respuesta de GET /api/chapters/latest. */
const SHAPE_GetChaptersLatest2Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

/** Respuesta observada de GET /api/chapters/latest (null observado → unknown). */
export interface GetChaptersLatest2Response {
    "data": ({
    "slug": string;
    "title": string;
    "cover": string;
    "type": string;
    "chapter": string;
    "chapter_slug": string;
    "published_at": string;
    "demography": unknown;
    "adult": boolean;
    "status": string;
    "total_chapters": number;
  } | {
    "slug": string;
    "title": string;
    "cover": string;
    "type": string;
    "chapter": string;
    "chapter_slug": string;
    "published_at": string;
    "demography": string;
    "adult": boolean;
    "status": string;
    "total_chapters": number;
  })[];
    "has_more": boolean;
    "page": number;
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas5Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas5Response {
    "data": ({
    "slug": string;
    "lang": string;
    "title": string;
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": unknown;
    "adult": boolean;
  } | {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": unknown;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": unknown;
    "adult": boolean;
  })[];
    "links": {
    "first": string;
    "last": string;
    "prev": unknown;
    "next": string;
  };
    "meta": {
    "current_page": number;
    "from": number;
    "last_page": number;
    "links": ({
    "url": unknown;
    "label": string;
    "page": unknown;
    "active": boolean;
  } | {
    "url": string;
    "label": string;
    "page": number;
    "active": boolean;
  } | {
    "url": unknown;
    "label": string;
    "active": boolean;
  })[];
    "path": string;
    "per_page": number;
    "to": number;
    "total": number;
  };
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas6Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas6Response {
    "data": ({
    "slug": string;
    "lang": string;
    "title": string;
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": unknown;
    "adult": boolean;
  } | {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": unknown;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": unknown;
    "adult": boolean;
  })[];
    "links": {
    "first": string;
    "last": string;
    "prev": unknown;
    "next": string;
  };
    "meta": {
    "current_page": number;
    "from": number;
    "last_page": number;
    "links": ({
    "url": unknown;
    "label": string;
    "page": unknown;
    "active": boolean;
  } | {
    "url": string;
    "label": string;
    "page": number;
    "active": boolean;
  } | {
    "url": unknown;
    "label": string;
    "active": boolean;
  })[];
    "path": string;
    "per_page": number;
    "to": number;
    "total": number;
  };
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas7Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas7Response {
    "data": ({
    "slug": string;
    "lang": string;
    "title": string;
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": unknown;
    "adult": boolean;
  } | {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": unknown;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": unknown;
    "adult": boolean;
  })[];
    "links": {
    "first": string;
    "last": string;
    "prev": unknown;
    "next": string;
  };
    "meta": {
    "current_page": number;
    "from": number;
    "last_page": number;
    "links": ({
    "url": unknown;
    "label": string;
    "page": unknown;
    "active": boolean;
  } | {
    "url": string;
    "label": string;
    "page": number;
    "active": boolean;
  } | {
    "url": unknown;
    "label": string;
    "active": boolean;
  })[];
    "path": string;
    "per_page": number;
    "to": number;
    "total": number;
  };
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas8Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas8Response {
    "data": ({
    "slug": string;
    "lang": string;
    "title": string;
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": unknown;
    "adult": boolean;
  } | {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": string;
    "adult": boolean;
  } | {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": unknown;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": unknown;
    "adult": boolean;
  })[];
    "links": {
    "first": string;
    "last": string;
    "prev": unknown;
    "next": string;
  };
    "meta": {
    "current_page": number;
    "from": number;
    "last_page": number;
    "links": ({
    "url": unknown;
    "label": string;
    "page": unknown;
    "active": boolean;
  } | {
    "url": string;
    "label": string;
    "page": number;
    "active": boolean;
  } | {
    "url": unknown;
    "label": string;
    "active": boolean;
  })[];
    "path": string;
    "per_page": number;
    "to": number;
    "total": number;
  };
  };

/** Forma observada de la respuesta de GET /api/groups. */
const SHAPE_GetApiGroups2Response: Shape = {"data":{"__array":{"slug":"string","name":"string","description":"string","logo":"string","banner":"string","leader_id":"number","member_count":"number"}}};

/** Respuesta observada de GET /api/groups (null observado → unknown). */
export interface GetApiGroups2Response {
    "data": ({
    "slug": string;
    "name": string;
    "description": string;
    "logo": string;
    "banner": string;
    "discord": unknown;
    "twitter": unknown;
    "website": unknown;
    "tags": unknown;
    "leader_id": number;
    "member_count": number;
  } | {
    "slug": string;
    "name": string;
    "description": string;
    "logo": string;
    "banner": unknown;
    "discord": unknown;
    "twitter": unknown;
    "website": unknown;
    "tags": unknown;
    "leader_id": number;
    "member_count": number;
  } | {
    "slug": string;
    "name": string;
    "description": string;
    "logo": unknown;
    "banner": unknown;
    "discord": unknown;
    "twitter": unknown;
    "website": unknown;
    "tags": unknown;
    "leader_id": number;
    "member_count": number;
  } | {
    "slug": string;
    "name": string;
    "description": unknown;
    "logo": unknown;
    "banner": unknown;
    "discord": unknown;
    "twitter": unknown;
    "website": unknown;
    "tags": unknown;
    "leader_id": number;
    "member_count": number;
  } | {
    "slug": string;
    "name": string;
    "description": unknown;
    "logo": string;
    "banner": string;
    "discord": unknown;
    "twitter": unknown;
    "website": unknown;
    "tags": unknown;
    "leader_id": number;
    "member_count": number;
  })[];
  };

/** Forma observada de la respuesta de GET /api/comments/highlights. */
const SHAPE_GetCommentsHighlights2Response: Shape = {"tab":"string"};

/** Respuesta observada de GET /api/comments/highlights (null observado → unknown). */
export interface GetCommentsHighlights2Response {
    "tab": string;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/someone-stop-her. */
const SHAPE_GetMangasSomeoneStopHerResponse: Shape = {"data":{"slug":"string","title":"string","title_en":"string","lang":"string","author":"string","artist":"string","release_year":"number","synopsis":"string","cover":"string","type":"string","status":"string","score":"number","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/someone-stop-her (null observado → unknown). */
export interface GetMangasSomeoneStopHerResponse {
    "data": {
    "slug": string;
    "title": string;
    "title_en": string;
    "title_ja": unknown;
    "lang": string;
    "author": string;
    "artist": string;
    "release_year": number;
    "synopsis": string;
    "cover": string;
    "type": string;
    "status": string;
    "score": number;
    "views": number;
    "source": string;
    "submitted_by": unknown;
    "total_chapters": number;
    "last_updated": string;
    "adult": boolean;
    "genres": {
    "name": string;
    "slug": string;
  }[];
    "available_langs": {
    "slug": string;
    "name": string;
    "code": string;
    "flag": string;
    "color": string;
    "flag_url": string;
  }[];
    "chapters": {
    "number": string;
    "chapter_type": string;
    "volume": unknown;
    "slug": string;
    "title": string;
    "lang": string;
    "views": number;
    "page_count": number;
    "published_at": string;
    "group_credit": unknown;
    "translator_credit": unknown;
    "submitted_by": unknown;
  }[];
  };
  };

/** Forma observada de la respuesta de GET /api/mangas/someone-stop-her/reactions. */
const SHAPE_GetSomeoneStopHerReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/someone-stop-her/reactions (null observado → unknown). */
export interface GetSomeoneStopHerReactionsResponse {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas9Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas9Response {
    "data": {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": unknown;
    "adult": boolean;
  }[];
    "links": {
    "first": string;
    "last": string;
    "prev": unknown;
    "next": string;
  };
    "meta": {
    "current_page": number;
    "from": number;
    "last_page": number;
    "links": ({
    "url": unknown;
    "label": string;
    "page": unknown;
    "active": boolean;
  } | {
    "url": string;
    "label": string;
    "page": number;
    "active": boolean;
  } | {
    "url": unknown;
    "label": string;
    "active": boolean;
  })[];
    "path": string;
    "per_page": number;
    "to": number;
    "total": number;
  };
  };

/** Forma observada de la respuesta de GET /api/mangas/someone-stop-her/list-stats. */
const SHAPE_GetSomeoneStopHerListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/someone-stop-her/list-stats (null observado → unknown). */
export interface GetSomeoneStopHerListStatsResponse {
    "counts": {
    "leido": number;
    "leyendo": number;
    "pendiente": number;
    "siguiendo": number;
    "favorito": number;
    "lo_tengo": number;
    "abandonado": number;
  };
    "mine": unknown;
  };

/** Forma observada de la respuesta de GET /api/mangas/someone-stop-her/read-chapters. */
const SHAPE_GetSomeoneStopHerReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/someone-stop-her/read-chapters (null observado → unknown). */
export interface GetSomeoneStopHerReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/someone-stop-her/reviews. */
const SHAPE_GetSomeoneStopHerReviewsResponse: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/someone-stop-her/reviews (null observado → unknown). */
export interface GetSomeoneStopHerReviewsResponse {
    "count": number;
    "average": unknown;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRankingResponse: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRankingResponse {
    "data": {
    "position": number;
    "id": number;
    "name": string;
    "avatar": string;
    "xp": number;
    "level": number;
    "title": string;
    "rarity": string;
    "achievements_count": number;
    "vip": {
    "active": boolean;
    "color": unknown;
    "effect": unknown;
    "frame": unknown;
  };
  }[];
    "me": unknown;
    "total_achievements": number;
  };

/** Forma observada de la respuesta de GET /api/chapters/someone-stop-her-chapter-0-ikPJ. */
const SHAPE_GetChaptersSomeoneStopHerChapter0IkPJResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","lang_info":{"name":"string","code":"string","flag":"string","color":"string"},"reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/someone-stop-her-chapter-0-ikPJ (null observado → unknown). */
export interface GetChaptersSomeoneStopHerChapter0IkPJResponse {
    "data": {
    "slug": string;
    "number": string;
    "chapter_type": string;
    "volume": unknown;
    "title": string;
    "lang": string;
    "lang_info": {
    "name": string;
    "code": string;
    "flag": string;
    "color": string;
  };
    "reader_type": string;
    "mangadex_id": unknown;
    "pages": string[];
    "text_content": unknown;
    "page_count": number;
    "views": number;
    "published_at": string;
    "group_credit": unknown;
    "translator_credit": unknown;
    "submitted_by": unknown;
    "manga": {
    "slug": string;
    "title": string;
    "cover": string;
    "type": string;
    "status": string;
    "synopsis": string;
    "total_chapters": number;
    "genres": {
    "name": string;
    "slug": string;
  }[];
  };
  };
    "adult": boolean;
    "nav": {
    "prev": unknown;
    "next": unknown;
  };
    "available_langs": {
    "slug": string;
    "name": string;
    "code": string;
    "flag": string;
    "color": string;
    "flag_url": string;
  }[];
    "chapters": {
    "number": string;
    "chapter_type": string;
    "volume": unknown;
    "slug": string;
    "lang": string;
    "published_at": string;
  }[];
    "download_url": unknown;
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas10Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas10Response {
    "data": ({
    "slug": string;
    "lang": string;
    "title": string;
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": unknown;
    "adult": boolean;
  } | {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": number;
    "views": number;
    "views_today": number;
    "views_week": number;
    "views_month": number;
    "total_chapters": number;
    "last_updated": string;
    "demography": string;
    "adult": boolean;
  })[];
    "links": {
    "first": string;
    "last": string;
    "prev": unknown;
    "next": string;
  };
    "meta": {
    "current_page": number;
    "from": number;
    "last_page": number;
    "links": ({
    "url": unknown;
    "label": string;
    "page": unknown;
    "active": boolean;
  } | {
    "url": string;
    "label": string;
    "page": number;
    "active": boolean;
  } | {
    "url": unknown;
    "label": string;
    "active": boolean;
  })[];
    "path": string;
    "per_page": number;
    "to": number;
    "total": number;
  };
  };

/** Forma observada de la respuesta de GET /api/chapters/someone-stop-her-chapter-0-ikPJ/comments. */
const SHAPE_GetSomeoneStopHerChapter0IkPJCommentsResponse: Shape = null;

/** Respuesta observada de GET /api/chapters/someone-stop-her-chapter-0-ikPJ/comments (null observado → unknown). */
export interface GetSomeoneStopHerChapter0IkPJCommentsResponse {
    "data": unknown[];
  };

/** GET /api/chapters/i-just-went-for-a-health-checkup-chapter-1-sgth — estado observado 200. */
export async function getChaptersIJustWentForAHealthCheckupChapter1Sgth({ chapters = "i-just-went-for-a-health-checkup-chapter-1-sgth" }: { chapters?: string } = {}): Promise<GetChaptersIJustWentForAHealthCheckupChapter1SgthResponse> {
  return request<GetChaptersIJustWentForAHealthCheckupChapter1SgthResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersIJustWentForAHealthCheckupChapter1SgthResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews({ type = "chapter", slug = "i-just-went-for-a-health-checkup-chapter-1-sgth" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest({ lang = "en", type = "all", page = "1" }: { lang?: string; type?: string; page?: string } = {}): Promise<GetChaptersLatestResponse> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page) }).toString();
  return request<GetChaptersLatestResponse>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatestResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas({ order = "views_today", perPage = "12", lang = "en" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangasResponse> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangasResponse>(`/api/mangas?${qs}`, SHAPE_GetApiMangasResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas2({ order = "views_week", perPage = "12", lang = "en" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas2Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas2Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas3({ order = "views_month", perPage = "12", lang = "en" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas3Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas3Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas3Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas4({ order = "new", perPage = "12", lang = "en" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas4Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas4Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas4Response, {
    method: "GET",
  });
}

/** GET /api/groups — estado observado 200. */
export async function getApiGroups(): Promise<GetApiGroupsResponse> {
  return request<GetApiGroupsResponse>("/api/groups", SHAPE_GetApiGroupsResponse, {
    method: "GET",
  });
}

/** GET /api/comments/highlights — estado observado 200. */
export async function getCommentsHighlights({ tab = "top", limit = "6", lang = "en" }: { tab?: string; limit?: string; lang?: string } = {}): Promise<GetCommentsHighlightsResponse> {
  const qs = new URLSearchParams({ "tab": String(tab), "limit": String(limit), "lang": String(lang) }).toString();
  return request<GetCommentsHighlightsResponse>(`/api/comments/highlights?${qs}`, SHAPE_GetCommentsHighlightsResponse, {
    method: "GET",
  });
}

/** GET /api/chapters/i-just-went-for-a-health-checkup-chapter-1-sgth — estado observado 200. */
export async function getChaptersIJustWentForAHealthCheckupChapter1Sgth2({ chapters = "i-just-went-for-a-health-checkup-chapter-1-sgth" }: { chapters?: string } = {}): Promise<GetChaptersIJustWentForAHealthCheckupChapter1Sgth2Response> {
  return request<GetChaptersIJustWentForAHealthCheckupChapter1Sgth2Response>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersIJustWentForAHealthCheckupChapter1Sgth2Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews2({ type = "chapter", slug = "i-just-went-for-a-health-checkup-chapter-1-sgth" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest2({ lang = "en", type = "all", page = "1" }: { lang?: string; type?: string; page?: string } = {}): Promise<GetChaptersLatest2Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page) }).toString();
  return request<GetChaptersLatest2Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas5({ order = "views_today", perPage = "12", lang = "en" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas5Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas5Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas5Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas6({ order = "views_week", perPage = "12", lang = "en" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas6Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas6Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas6Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas7({ order = "views_month", perPage = "12", lang = "en" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas7Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas7Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas7Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas8({ order = "new", perPage = "12", lang = "en" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas8Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas8Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas8Response, {
    method: "GET",
  });
}

/** GET /api/groups — estado observado 200. */
export async function getApiGroups2(): Promise<GetApiGroups2Response> {
  return request<GetApiGroups2Response>("/api/groups", SHAPE_GetApiGroups2Response, {
    method: "GET",
  });
}

/** GET /api/comments/highlights — estado observado 200. */
export async function getCommentsHighlights2({ tab = "top", limit = "6", lang = "en" }: { tab?: string; limit?: string; lang?: string } = {}): Promise<GetCommentsHighlights2Response> {
  const qs = new URLSearchParams({ "tab": String(tab), "limit": String(limit), "lang": String(lang) }).toString();
  return request<GetCommentsHighlights2Response>(`/api/comments/highlights?${qs}`, SHAPE_GetCommentsHighlights2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/someone-stop-her — estado observado 200. */
export async function getMangasSomeoneStopHer({ mangas = "someone-stop-her" }: { mangas?: string } = {}): Promise<GetMangasSomeoneStopHerResponse> {
  return request<GetMangasSomeoneStopHerResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasSomeoneStopHerResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/someone-stop-her/reactions — estado observado 200. */
export async function getSomeoneStopHerReactions({ mangas = "someone-stop-her" }: { mangas?: string } = {}): Promise<GetSomeoneStopHerReactionsResponse> {
  return request<GetSomeoneStopHerReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetSomeoneStopHerReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas9({ genre = "en-drama", perPage = "14", lang = "en" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas9Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas9Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas9Response, {
    method: "GET",
  });
}

/** GET /api/mangas/someone-stop-her/list-stats — estado observado 200. */
export async function getSomeoneStopHerListStats({ mangas = "someone-stop-her", someoneStopHer = "list-stats" }: { mangas?: string; someoneStopHer?: string } = {}): Promise<GetSomeoneStopHerListStatsResponse> {
  return request<GetSomeoneStopHerListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(someoneStopHer))}`, SHAPE_GetSomeoneStopHerListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/someone-stop-her/read-chapters — estado observado 200. */
export async function getSomeoneStopHerReadChapters({ mangas = "someone-stop-her", someoneStopHer = "read-chapters" }: { mangas?: string; someoneStopHer?: string } = {}): Promise<GetSomeoneStopHerReadChaptersResponse> {
  return request<GetSomeoneStopHerReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(someoneStopHer))}`, SHAPE_GetSomeoneStopHerReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/someone-stop-her/reviews — estado observado 200. */
export async function getSomeoneStopHerReviews({ mangas = "someone-stop-her" }: { mangas?: string } = {}): Promise<GetSomeoneStopHerReviewsResponse> {
  return request<GetSomeoneStopHerReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetSomeoneStopHerReviewsResponse, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking(): Promise<GetApiRankingResponse> {
  return request<GetApiRankingResponse>("/api/ranking", SHAPE_GetApiRankingResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews3({ type = "manga", slug = "someone-stop-her" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/someone-stop-her-chapter-0-ikPJ — estado observado 200. */
export async function getChaptersSomeoneStopHerChapter0IkPJ({ chapters = "someone-stop-her-chapter-0-ikPJ" }: { chapters?: string } = {}): Promise<GetChaptersSomeoneStopHerChapter0IkPJResponse> {
  return request<GetChaptersSomeoneStopHerChapter0IkPJResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersSomeoneStopHerChapter0IkPJResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews4({ type = "chapter", slug = "someone-stop-her-chapter-0-ikPJ" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas10({ genre = "en-drama", perPage = "30", order = "views", lang = "en" }: { genre?: string; perPage?: string; order?: string; lang?: string } = {}): Promise<GetApiMangas10Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "order": String(order), "lang": String(lang) }).toString();
  return request<GetApiMangas10Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas10Response, {
    method: "GET",
  });
}

/** GET /api/chapters/someone-stop-her-chapter-0-ikPJ/comments — estado observado 200. */
export async function getSomeoneStopHerChapter0IkPJComments({ chapters = "someone-stop-her-chapter-0-ikPJ" }: { chapters?: string } = {}): Promise<GetSomeoneStopHerChapter0IkPJCommentsResponse> {
  return request<GetSomeoneStopHerChapter0IkPJCommentsResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}/comments`, SHAPE_GetSomeoneStopHerChapter0IkPJCommentsResponse, {
    method: "GET",
  });
}
````
