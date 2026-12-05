# Sin_nombre__1_.zip — Cliente API TypeScript

Contenido completo del zip, un archivo por sección y en el mismo orden lógico.

## Estructura

```
Sin_nombre__1_.zip
├── package.json
├── tsconfig.json
├── README.md
├── demo.ts
└── api_client.ts
```

## Índice

1. [package.json](#1-package-json) — 241 bytes
2. [tsconfig.json](#2-tsconfig-json) — 319 bytes
3. [README.md](#3-readme-md) — 3,478 bytes
4. [demo.ts](#4-demo-ts) — 6,572 bytes
5. [api_client.ts](#5-api-client-ts) — 63,744 bytes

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
| 1 | GET | /api/mangas?genre=shoujo&order=views&per_… | 200 | query: genre, order, per_page, page, lang |
| 2 | GET | /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud | 200 | ruta: mangas |
| 3 | GET | /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reactions | 200 | ruta: mangas |
| 4 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 5 | GET | /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/list-stats | 200 | ruta: mangas, el_protagonista_masculino_esta_obsesionado_con_mi_salud |
| 6 | GET | /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/read-chapters | 200 | ruta: mangas, el_protagonista_masculino_esta_obsesionado_con_mi_salud |
| 7 | GET | /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reviews | 200 | ruta: mangas |
| 8 | GET | /api/ranking | 200 | — |
| 9 | POST | /api/views | 204 | cuerpo JSON |
| 10 | GET | /api/chapters/el-protagonista-masculino-esta-obsesionado-con-mi-salud-capitulo-1 | 200 | ruta: chapters |
| 11 | POST | /api/views | 204 | cuerpo JSON |
| 12 | GET | /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud | 200 | ruta: mangas |
| 13 | GET | /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reactions | 200 | ruta: mangas |
| 14 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 15 | GET | /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/list-stats | 200 | ruta: mangas, el_protagonista_masculino_esta_obsesionado_con_mi_salud |
| 16 | GET | /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/read-chapters | 200 | ruta: mangas, el_protagonista_masculino_esta_obsesionado_con_mi_salud |
| 17 | GET | /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reviews | 200 | ruta: mangas |
| 18 | GET | /api/ranking | 200 | — |
| 19 | POST | /api/views | 204 | cuerpo JSON |
| 20 | GET | /api/mangas?genre=shoujo&order=views&per_… | 200 | query: genre, order, per_page, page, lang |
| 21 | GET | /api/chapters/latest?lang=es&type=all&page=1… | 200 | query: lang, type, page |
| 22 | GET | /api/mangas?order=views_today&per_page=12… | 200 | query: order, per_page, lang |
| 23 | GET | /api/mangas?order=views_week&per_page=12&… | 200 | query: order, per_page, lang |
| 24 | GET | /api/mangas?order=views_month&per_page=12… | 200 | query: order, per_page, lang |
| 25 | GET | /api/mangas?order=new&per_page=12&lang=es… | 200 | query: order, per_page, lang |
| 26 | GET | /api/groups | 200 | — |
| 27 | GET | /api/comments/highlights?tab=top&limit=6&lang=es… | 200 | query: tab, limit, lang |

## Autenticación detectada

- No se detectaron credenciales en el tráfico capturado.

## Notas

- Los valores observados (query, segmentos de ruta y cuerpo) van como **valores por defecto** de cada función: sobrescríbelos al llamar (p. ej. `get_v1_products(limit="10")`).
- Los endpoints con estado **204, 204, 204** responden sin cuerpo: la función devuelve `None`/`null` sin intentar leer la respuesta.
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
  getApiMangas,
  getMangasElProtagonistaMasculinoEstaObsesionadoConMiSalud,
  getElProtagonistaMasculinoEstaObsesionadoConMiSaludReactions,
  getApiMangas2,
  getElProtagonistaMasculinoEstaObsesionadoConMiSaludListStats,
  getElProtagonistaMasculinoEstaObsesionadoConMiSaludReadChapters,
  getElProtagonistaMasculinoEstaObsesionadoConMiSaludReviews,
  getApiRanking,
  postApiViews,
  getChaptersElProtagonistaMasculinoEstaObsesionadoConMiSaludCapitulo,
  postApiViews2,
  getMangasElProtagonistaMasculinoEstaObsesionadoConMiSalud2,
  getElProtagonistaMasculinoEstaObsesionadoConMiSaludReactions2,
  getApiMangas3,
  getElProtagonistaMasculinoEstaObsesionadoConMiSaludListStats2,
  getElProtagonistaMasculinoEstaObsesionadoConMiSaludReadChapters2,
  getElProtagonistaMasculinoEstaObsesionadoConMiSaludReviews2,
  getApiRanking2,
  postApiViews3,
  getApiMangas4,
  getChaptersLatest,
  getApiMangas5,
  getApiMangas6,
  getApiMangas7,
  getApiMangas8,
  getApiGroups,
  getCommentsHighlights,
} from "./api_client.js";

async function main(): Promise<void> {
  const endpoints: Array<[string, () => Promise<unknown>]> = [
  ["GET /api/mangas", () => getApiMangas({ genre: "shoujo", order: "views", perPage: "36", page: "1", lang: "es" })],
  ["GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud", () => getMangasElProtagonistaMasculinoEstaObsesionadoConMiSalud({ mangas: "el-protagonista-masculino-esta-obsesionado-con-mi-salud" })],
  ["GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reactions", () => getElProtagonistaMasculinoEstaObsesionadoConMiSaludReactions({ mangas: "el-protagonista-masculino-esta-obsesionado-con-mi-salud" })],
  ["GET /api/mangas", () => getApiMangas2({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/list-stats", () => getElProtagonistaMasculinoEstaObsesionadoConMiSaludListStats({ mangas: "el-protagonista-masculino-esta-obsesionado-con-mi-salud", elProtagonistaMasculinoEstaObsesionadoConMiSalud: "list-stats" })],
  ["GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/read-chapters", () => getElProtagonistaMasculinoEstaObsesionadoConMiSaludReadChapters({ mangas: "el-protagonista-masculino-esta-obsesionado-con-mi-salud", elProtagonistaMasculinoEstaObsesionadoConMiSalud: "read-chapters" })],
  ["GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reviews", () => getElProtagonistaMasculinoEstaObsesionadoConMiSaludReviews({ mangas: "el-protagonista-masculino-esta-obsesionado-con-mi-salud" })],
  ["GET /api/ranking", () => getApiRanking()],
  ["POST /api/views", () => postApiViews({ type: "manga", slug: "el-protagonista-masculino-esta-obsesionado-con-mi-salud" })],
  ["GET /api/chapters/el-protagonista-masculino-esta-obsesionado-con-mi-salud-capitulo-1", () => getChaptersElProtagonistaMasculinoEstaObsesionadoConMiSaludCapitulo({ chapters: "el-protagonista-masculino-esta-obsesionado-con-mi-salud-capitulo-1" })],
  ["POST /api/views", () => postApiViews2({ type: "chapter", slug: "el-protagonista-masculino-esta-obsesionado-con-mi-salud-capitulo-1" })],
  ["GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud", () => getMangasElProtagonistaMasculinoEstaObsesionadoConMiSalud2({ mangas: "el-protagonista-masculino-esta-obsesionado-con-mi-salud" })],
  ["GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reactions", () => getElProtagonistaMasculinoEstaObsesionadoConMiSaludReactions2({ mangas: "el-protagonista-masculino-esta-obsesionado-con-mi-salud" })],
  ["GET /api/mangas", () => getApiMangas3({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/list-stats", () => getElProtagonistaMasculinoEstaObsesionadoConMiSaludListStats2({ mangas: "el-protagonista-masculino-esta-obsesionado-con-mi-salud", elProtagonistaMasculinoEstaObsesionadoConMiSalud: "list-stats" })],
  ["GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/read-chapters", () => getElProtagonistaMasculinoEstaObsesionadoConMiSaludReadChapters2({ mangas: "el-protagonista-masculino-esta-obsesionado-con-mi-salud", elProtagonistaMasculinoEstaObsesionadoConMiSalud: "read-chapters" })],
  ["GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reviews", () => getElProtagonistaMasculinoEstaObsesionadoConMiSaludReviews2({ mangas: "el-protagonista-masculino-esta-obsesionado-con-mi-salud" })],
  ["GET /api/ranking", () => getApiRanking2()],
  ["POST /api/views", () => postApiViews3({ type: "manga", slug: "el-protagonista-masculino-esta-obsesionado-con-mi-salud" })],
  ["GET /api/mangas", () => getApiMangas4({ genre: "shoujo", order: "views", perPage: "36", page: "1", lang: "es" })],
  ["GET /api/chapters/latest", () => getChaptersLatest({ lang: "es", type: "all", page: "1" })],
  ["GET /api/mangas", () => getApiMangas5({ order: "views_today", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas6({ order: "views_week", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas7({ order: "views_month", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas8({ order: "new", perPage: "12", lang: "es" })],
  ["GET /api/groups", () => getApiGroups()],
  ["GET /api/comments/highlights", () => getCommentsHighlights({ tab: "top", limit: "6", lang: "es" })],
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
 * Endpoints: 27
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
/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangasResponse: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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
    "demography": string;
    "adult": boolean;
  } | {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": unknown;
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
    "demography": string;
    "adult": boolean;
  } | {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": unknown;
    "type": string;
    "synopsis": unknown;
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
    "cover": string;
    "type": string;
    "synopsis": unknown;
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

/** Forma observada de la respuesta de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud. */
const SHAPE_GetMangasElProtagonistaMasculinoEstaObsesionadoConMiSaludResponse: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","score":"number","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud (null observado → unknown). */
export interface GetMangasElProtagonistaMasculinoEstaObsesionadoConMiSaludResponse {
    "data": {
    "slug": string;
    "title": string;
    "title_en": string;
    "title_ja": string;
    "lang": string;
    "author": unknown;
    "artist": unknown;
    "release_year": unknown;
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

/** Forma observada de la respuesta de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reactions. */
const SHAPE_GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reactions (null observado → unknown). */
export interface GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReactionsResponse {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas2Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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
    "demography": string;
    "adult": boolean;
  } | {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": unknown;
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
    "score": unknown;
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

/** Forma observada de la respuesta de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/list-stats. */
const SHAPE_GetElProtagonistaMasculinoEstaObsesionadoConMiSaludListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/list-stats (null observado → unknown). */
export interface GetElProtagonistaMasculinoEstaObsesionadoConMiSaludListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/read-chapters. */
const SHAPE_GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/read-chapters (null observado → unknown). */
export interface GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reviews. */
const SHAPE_GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReviewsResponse: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reviews (null observado → unknown). */
export interface GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReviewsResponse {
    "count": number;
    "average": number;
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

/** Forma observada de la respuesta de GET /api/chapters/el-protagonista-masculino-esta-obsesionado-con-mi-salud-capitulo-1. */
const SHAPE_GetChaptersElProtagonistaMasculinoEstaObsesionadoConMiSaludCapituloResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}},"download_url":"string"};

/** Respuesta observada de GET /api/chapters/el-protagonista-masculino-esta-obsesionado-con-mi-salud-capitulo-1 (null observado → unknown). */
export interface GetChaptersElProtagonistaMasculinoEstaObsesionadoConMiSaludCapituloResponse {
    "data": {
    "slug": string;
    "number": string;
    "chapter_type": string;
    "volume": unknown;
    "title": string;
    "lang": string;
    "lang_info": unknown;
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
    "download_url": string;
  };

/** Forma observada de la respuesta de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud. */
const SHAPE_GetMangasElProtagonistaMasculinoEstaObsesionadoConMiSalud2Response: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","score":"number","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud (null observado → unknown). */
export interface GetMangasElProtagonistaMasculinoEstaObsesionadoConMiSalud2Response {
    "data": {
    "slug": string;
    "title": string;
    "title_en": string;
    "title_ja": string;
    "lang": string;
    "author": unknown;
    "artist": unknown;
    "release_year": unknown;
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

/** Forma observada de la respuesta de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reactions. */
const SHAPE_GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReactions2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reactions (null observado → unknown). */
export interface GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReactions2Response {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas3Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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
    "demography": string;
    "adult": boolean;
  } | {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": unknown;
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
    "score": unknown;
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

/** Forma observada de la respuesta de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/list-stats. */
const SHAPE_GetElProtagonistaMasculinoEstaObsesionadoConMiSaludListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/list-stats (null observado → unknown). */
export interface GetElProtagonistaMasculinoEstaObsesionadoConMiSaludListStats2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/read-chapters. */
const SHAPE_GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/read-chapters (null observado → unknown). */
export interface GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reviews. */
const SHAPE_GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReviews2Response: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reviews (null observado → unknown). */
export interface GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReviews2Response {
    "count": number;
    "average": number;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRanking2Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking2Response {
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

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas4Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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
    "demography": string;
    "adult": boolean;
  } | {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": unknown;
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
    "demography": string;
    "adult": boolean;
  } | {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": unknown;
    "type": string;
    "synopsis": unknown;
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
    "cover": string;
    "type": string;
    "synopsis": unknown;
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

/** Forma observada de la respuesta de GET /api/chapters/latest. */
const SHAPE_GetChaptersLatestResponse: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","demography":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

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
    "demography": string;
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
    "demography": unknown;
    "adult": boolean;
    "status": string;
    "total_chapters": number;
  })[];
    "has_more": boolean;
    "page": number;
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas5Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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
    "score": unknown;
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
    "synopsis": unknown;
    "status": string;
    "score": unknown;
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
    "score": unknown;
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

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas6Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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
    "score": unknown;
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
    "synopsis": unknown;
    "status": string;
    "score": unknown;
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
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": unknown;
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
const SHAPE_GetApiMangas7Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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
    "score": unknown;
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
    "synopsis": unknown;
    "status": string;
    "score": unknown;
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
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": string;
    "score": unknown;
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
const SHAPE_GetApiMangas8Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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
    "score": unknown;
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
    "synopsis": unknown;
    "status": string;
    "score": unknown;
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
    "score": unknown;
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
    "cover": string;
    "type": string;
    "synopsis": unknown;
    "status": string;
    "score": unknown;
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
const SHAPE_GetCommentsHighlightsResponse: Shape = {"tab":"string","data":{"__array":{"id":"number","body":"string","author":"string","author_id":"number","author_avatar":"string","author_level":"number","author_vip":"boolean","reactions":"number","emojis":{"❤️":"number","👍":"number"},"replies":"number","has_image":"boolean","has_gif":"boolean","created_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string"},"chapter":{"number":"string","slug":"string"}}}};

/** Respuesta observada de GET /api/comments/highlights (null observado → unknown). */
export interface GetCommentsHighlightsResponse {
    "tab": string;
    "data": ({
    "id": number;
    "body": string;
    "author": string;
    "author_id": number;
    "author_avatar": string;
    "author_level": number;
    "author_vip": boolean;
    "author_color": unknown;
    "author_effect": unknown;
    "author_frame": unknown;
    "reactions": number;
    "emojis": {
    "❤️": number;
    "👍": number;
  };
    "replies": number;
    "has_image": boolean;
    "has_gif": boolean;
    "created_at": string;
    "manga": {
    "slug": string;
    "title": string;
    "cover": string;
    "type": string;
  };
    "chapter": {
    "number": string;
    "slug": string;
  };
  } | {
    "id": number;
    "body": string;
    "author": string;
    "author_id": number;
    "author_avatar": string;
    "author_level": number;
    "author_vip": boolean;
    "author_color": unknown;
    "author_effect": unknown;
    "author_frame": unknown;
    "reactions": number;
    "emojis": {
    "❤️": number;
  };
    "replies": number;
    "has_image": boolean;
    "has_gif": boolean;
    "created_at": string;
    "manga": {
    "slug": string;
    "title": string;
    "cover": string;
    "type": string;
  };
    "chapter": unknown;
  } | {
    "id": number;
    "body": string;
    "author": string;
    "author_id": number;
    "author_avatar": string;
    "author_level": number;
    "author_vip": boolean;
    "author_color": unknown;
    "author_effect": unknown;
    "author_frame": unknown;
    "reactions": number;
    "emojis": {
    "❤️": number;
    "👍": number;
  };
    "replies": number;
    "has_image": boolean;
    "has_gif": boolean;
    "created_at": string;
    "manga": {
    "slug": string;
    "title": string;
    "cover": unknown;
    "type": string;
  };
    "chapter": {
    "number": string;
    "slug": string;
  };
  } | {
    "id": number;
    "body": string;
    "author": string;
    "author_id": number;
    "author_avatar": string;
    "author_level": number;
    "author_vip": boolean;
    "author_color": unknown;
    "author_effect": unknown;
    "author_frame": unknown;
    "reactions": number;
    "emojis": {
    "❤️": number;
    "👍": number;
  };
    "replies": number;
    "has_image": boolean;
    "has_gif": boolean;
    "created_at": string;
    "manga": {
    "slug": string;
    "title": string;
    "cover": string;
    "type": string;
  };
    "chapter": unknown;
  })[];
  };

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas({ genre = "shoujo", order = "views", perPage = "36", page = "1", lang = "es" }: { genre?: string; order?: string; perPage?: string; page?: string; lang?: string } = {}): Promise<GetApiMangasResponse> {
  const qs = new URLSearchParams({ "genre": String(genre), "order": String(order), "per_page": String(perPage), "page": String(page), "lang": String(lang) }).toString();
  return request<GetApiMangasResponse>(`/api/mangas?${qs}`, SHAPE_GetApiMangasResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud — estado observado 200. */
export async function getMangasElProtagonistaMasculinoEstaObsesionadoConMiSalud({ mangas = "el-protagonista-masculino-esta-obsesionado-con-mi-salud" }: { mangas?: string } = {}): Promise<GetMangasElProtagonistaMasculinoEstaObsesionadoConMiSaludResponse> {
  return request<GetMangasElProtagonistaMasculinoEstaObsesionadoConMiSaludResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasElProtagonistaMasculinoEstaObsesionadoConMiSaludResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reactions — estado observado 200. */
export async function getElProtagonistaMasculinoEstaObsesionadoConMiSaludReactions({ mangas = "el-protagonista-masculino-esta-obsesionado-con-mi-salud" }: { mangas?: string } = {}): Promise<GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReactionsResponse> {
  return request<GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas2({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas2Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas2Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/list-stats — estado observado 200. */
export async function getElProtagonistaMasculinoEstaObsesionadoConMiSaludListStats({ mangas = "el-protagonista-masculino-esta-obsesionado-con-mi-salud", elProtagonistaMasculinoEstaObsesionadoConMiSalud = "list-stats" }: { mangas?: string; elProtagonistaMasculinoEstaObsesionadoConMiSalud?: string } = {}): Promise<GetElProtagonistaMasculinoEstaObsesionadoConMiSaludListStatsResponse> {
  return request<GetElProtagonistaMasculinoEstaObsesionadoConMiSaludListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(elProtagonistaMasculinoEstaObsesionadoConMiSalud))}`, SHAPE_GetElProtagonistaMasculinoEstaObsesionadoConMiSaludListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/read-chapters — estado observado 200. */
export async function getElProtagonistaMasculinoEstaObsesionadoConMiSaludReadChapters({ mangas = "el-protagonista-masculino-esta-obsesionado-con-mi-salud", elProtagonistaMasculinoEstaObsesionadoConMiSalud = "read-chapters" }: { mangas?: string; elProtagonistaMasculinoEstaObsesionadoConMiSalud?: string } = {}): Promise<GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReadChaptersResponse> {
  return request<GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(elProtagonistaMasculinoEstaObsesionadoConMiSalud))}`, SHAPE_GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reviews — estado observado 200. */
export async function getElProtagonistaMasculinoEstaObsesionadoConMiSaludReviews({ mangas = "el-protagonista-masculino-esta-obsesionado-con-mi-salud" }: { mangas?: string } = {}): Promise<GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReviewsResponse> {
  return request<GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReviewsResponse, {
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
export async function postApiViews({ type = "manga", slug = "el-protagonista-masculino-esta-obsesionado-con-mi-salud" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/el-protagonista-masculino-esta-obsesionado-con-mi-salud-capitulo-1 — estado observado 200. */
export async function getChaptersElProtagonistaMasculinoEstaObsesionadoConMiSaludCapitulo({ chapters = "el-protagonista-masculino-esta-obsesionado-con-mi-salud-capitulo-1" }: { chapters?: string } = {}): Promise<GetChaptersElProtagonistaMasculinoEstaObsesionadoConMiSaludCapituloResponse> {
  return request<GetChaptersElProtagonistaMasculinoEstaObsesionadoConMiSaludCapituloResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersElProtagonistaMasculinoEstaObsesionadoConMiSaludCapituloResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews2({ type = "chapter", slug = "el-protagonista-masculino-esta-obsesionado-con-mi-salud-capitulo-1" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud — estado observado 200. */
export async function getMangasElProtagonistaMasculinoEstaObsesionadoConMiSalud2({ mangas = "el-protagonista-masculino-esta-obsesionado-con-mi-salud" }: { mangas?: string } = {}): Promise<GetMangasElProtagonistaMasculinoEstaObsesionadoConMiSalud2Response> {
  return request<GetMangasElProtagonistaMasculinoEstaObsesionadoConMiSalud2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasElProtagonistaMasculinoEstaObsesionadoConMiSalud2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reactions — estado observado 200. */
export async function getElProtagonistaMasculinoEstaObsesionadoConMiSaludReactions2({ mangas = "el-protagonista-masculino-esta-obsesionado-con-mi-salud" }: { mangas?: string } = {}): Promise<GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReactions2Response> {
  return request<GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReactions2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReactions2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas3({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas3Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas3Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas3Response, {
    method: "GET",
  });
}

/** GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/list-stats — estado observado 200. */
export async function getElProtagonistaMasculinoEstaObsesionadoConMiSaludListStats2({ mangas = "el-protagonista-masculino-esta-obsesionado-con-mi-salud", elProtagonistaMasculinoEstaObsesionadoConMiSalud = "list-stats" }: { mangas?: string; elProtagonistaMasculinoEstaObsesionadoConMiSalud?: string } = {}): Promise<GetElProtagonistaMasculinoEstaObsesionadoConMiSaludListStats2Response> {
  return request<GetElProtagonistaMasculinoEstaObsesionadoConMiSaludListStats2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(elProtagonistaMasculinoEstaObsesionadoConMiSalud))}`, SHAPE_GetElProtagonistaMasculinoEstaObsesionadoConMiSaludListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/read-chapters — estado observado 200. */
export async function getElProtagonistaMasculinoEstaObsesionadoConMiSaludReadChapters2({ mangas = "el-protagonista-masculino-esta-obsesionado-con-mi-salud", elProtagonistaMasculinoEstaObsesionadoConMiSalud = "read-chapters" }: { mangas?: string; elProtagonistaMasculinoEstaObsesionadoConMiSalud?: string } = {}): Promise<GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReadChapters2Response> {
  return request<GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReadChapters2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(elProtagonistaMasculinoEstaObsesionadoConMiSalud))}`, SHAPE_GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/el-protagonista-masculino-esta-obsesionado-con-mi-salud/reviews — estado observado 200. */
export async function getElProtagonistaMasculinoEstaObsesionadoConMiSaludReviews2({ mangas = "el-protagonista-masculino-esta-obsesionado-con-mi-salud" }: { mangas?: string } = {}): Promise<GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReviews2Response> {
  return request<GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReviews2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetElProtagonistaMasculinoEstaObsesionadoConMiSaludReviews2Response, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking2(): Promise<GetApiRanking2Response> {
  return request<GetApiRanking2Response>("/api/ranking", SHAPE_GetApiRanking2Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews3({ type = "manga", slug = "el-protagonista-masculino-esta-obsesionado-con-mi-salud" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas4({ genre = "shoujo", order = "views", perPage = "36", page = "1", lang = "es" }: { genre?: string; order?: string; perPage?: string; page?: string; lang?: string } = {}): Promise<GetApiMangas4Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "order": String(order), "per_page": String(perPage), "page": String(page), "lang": String(lang) }).toString();
  return request<GetApiMangas4Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas4Response, {
    method: "GET",
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest({ lang = "es", type = "all", page = "1" }: { lang?: string; type?: string; page?: string } = {}): Promise<GetChaptersLatestResponse> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page) }).toString();
  return request<GetChaptersLatestResponse>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatestResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas5({ order = "views_today", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas5Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas5Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas5Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas6({ order = "views_week", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas6Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas6Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas6Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas7({ order = "views_month", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas7Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas7Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas7Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas8({ order = "new", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas8Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas8Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas8Response, {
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
export async function getCommentsHighlights({ tab = "top", limit = "6", lang = "es" }: { tab?: string; limit?: string; lang?: string } = {}): Promise<GetCommentsHighlightsResponse> {
  const qs = new URLSearchParams({ "tab": String(tab), "limit": String(limit), "lang": String(lang) }).toString();
  return request<GetCommentsHighlightsResponse>(`/api/comments/highlights?${qs}`, SHAPE_GetCommentsHighlightsResponse, {
    method: "GET",
  });
}
````
