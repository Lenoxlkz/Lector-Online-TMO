# Sin_nombre_6e58f5.zip — Cliente API TypeScript

Contenido completo del zip, un archivo por sección y en el mismo orden lógico.

## Estructura

```
Sin_nombre_6e58f5.zip
├── package.json
├── tsconfig.json
├── README.md
├── demo.ts
└── api_client.ts
```

## Índice

1. [package.json](#1-package-json) — 241 bytes
2. [tsconfig.json](#2-tsconfig-json) — 319 bytes
3. [README.md](#3-readme-md) — 7,160 bytes
4. [demo.ts](#4-demo-ts) — 14,365 bytes
5. [api_client.ts](#5-api-client-ts) — 114,941 bytes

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
| 1 | GET | /api/chapters/latest?lang=es&type=novela&page=1&pe… | 200 | query: lang, type, page, per_page |
| 2 | GET | /api/chapters/latest?lang=es&type=manhua&page=1&pe… | 200 | query: lang, type, page, per_page |
| 3 | GET | /api/chapters/latest?lang=es&type=novela&page=1&pe… | 200 | query: lang, type, page, per_page |
| 4 | GET | /api/mangas/you-ling-jiu-dian-novela | 200 | ruta: mangas |
| 5 | GET | /api/mangas/you-ling-jiu-dian-novela/reactions | 200 | ruta: mangas |
| 6 | GET | /api/mangas?genre=fantasia&per_page=14&la… | 200 | query: genre, per_page, lang |
| 7 | GET | /api/mangas/you-ling-jiu-dian-novela/list-stats | 200 | ruta: mangas, you_ling_jiu_dian_novela |
| 8 | GET | /api/mangas/you-ling-jiu-dian-novela/read-chapters | 200 | ruta: mangas, you_ling_jiu_dian_novela |
| 9 | GET | /api/mangas/you-ling-jiu-dian-novela/reviews | 200 | ruta: mangas |
| 10 | GET | /api/ranking | 200 | — |
| 11 | POST | /api/views | 204 | cuerpo JSON |
| 12 | GET | /api/chapters/latest?lang=es&type=novela&page=1&pe… | 200 | query: lang, type, page, per_page |
| 13 | GET | /api/mangas/regreso-de-la-esposa-abandonada-novela | 200 | ruta: mangas |
| 14 | GET | /api/mangas/regreso-de-la-esposa-abandonada-novela/reactions | 200 | ruta: mangas |
| 15 | GET | /api/mangas?genre=aventura&per_page=14&la… | 200 | query: genre, per_page, lang |
| 16 | GET | /api/mangas/regreso-de-la-esposa-abandonada-novela/list-stats | 200 | ruta: mangas, regreso_de_la_esposa_abandonada_novela |
| 17 | GET | /api/mangas/regreso-de-la-esposa-abandonada-novela/read-chapters | 200 | ruta: mangas, regreso_de_la_esposa_abandonada_novela |
| 18 | GET | /api/mangas/regreso-de-la-esposa-abandonada-novela/reviews | 200 | ruta: mangas |
| 19 | GET | /api/ranking | 200 | — |
| 20 | POST | /api/views | 204 | cuerpo JSON |
| 21 | GET | /api/chapters/latest?lang=es&type=novela&page=1&pe… | 200 | query: lang, type, page, per_page |
| 22 | GET | /api/mangas/hilos-del-destino-novela | 200 | ruta: mangas |
| 23 | GET | /api/mangas/hilos-del-destino-novela/reactions | 200 | ruta: mangas |
| 24 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 25 | GET | /api/mangas/hilos-del-destino-novela/list-stats | 200 | ruta: mangas, hilos_del_destino_novela |
| 26 | GET | /api/mangas/hilos-del-destino-novela/read-chapters | 200 | ruta: mangas, hilos_del_destino_novela |
| 27 | GET | /api/mangas/hilos-del-destino-novela/reviews | 200 | ruta: mangas |
| 28 | GET | /api/ranking | 200 | — |
| 29 | POST | /api/views | 204 | cuerpo JSON |
| 30 | GET | /api/chapters/latest?lang=es&type=novela&page=1&pe… | 200 | query: lang, type, page, per_page |
| 31 | GET | /api/mangas/era-de-los-adeptos-novela | 200 | ruta: mangas |
| 32 | GET | /api/mangas/era-de-los-adeptos-novela/reactions | 200 | ruta: mangas |
| 33 | GET | /api/mangas?genre=seinen&per_page=14&lang… | 200 | query: genre, per_page, lang |
| 34 | GET | /api/mangas/era-de-los-adeptos-novela/list-stats | 200 | ruta: mangas, era_de_los_adeptos_novela |
| 35 | GET | /api/mangas/era-de-los-adeptos-novela/read-chapters | 200 | ruta: mangas, era_de_los_adeptos_novela |
| 36 | GET | /api/mangas/era-de-los-adeptos-novela/reviews | 200 | ruta: mangas |
| 37 | GET | /api/ranking | 200 | — |
| 38 | POST | /api/views | 204 | cuerpo JSON |
| 39 | GET | /api/chapters/latest?lang=es&type=novela&page=1&pe… | 200 | query: lang, type, page, per_page |
| 40 | GET | /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela | 200 | ruta: mangas |
| 41 | GET | /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reactions | 200 | ruta: mangas |
| 42 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 43 | GET | /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/list-stats | 200 | ruta: mangas, doctora_divina_hija_de_la_primera_esposa_novela |
| 44 | GET | /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/read-chapters | 200 | ruta: mangas, doctora_divina_hija_de_la_primera_esposa_novela |
| 45 | GET | /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reviews | 200 | ruta: mangas |
| 46 | GET | /api/ranking | 200 | — |
| 47 | POST | /api/views | 204 | cuerpo JSON |
| 48 | GET | /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-1-7bEB | 200 | ruta: chapters |
| 49 | POST | /api/views | 204 | cuerpo JSON |
| 50 | GET | /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-2-TwKS | 200 | ruta: chapters |
| 51 | POST | /api/views | 204 | cuerpo JSON |
| 52 | GET | /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-3-Cp9O | 200 | ruta: chapters |
| 53 | POST | /api/views | 204 | cuerpo JSON |
| 54 | GET | /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-4-5lID | 200 | ruta: chapters |
| 55 | POST | /api/views | 204 | cuerpo JSON |
| 56 | GET | /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-5-fJrs | 200 | ruta: chapters |
| 57 | POST | /api/views | 204 | cuerpo JSON |
| 58 | GET | /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-6-Ii0e | 200 | ruta: chapters |
| 59 | POST | /api/views | 204 | cuerpo JSON |
| 60 | GET | /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-7-nkNV | 200 | ruta: chapters |
| 61 | POST | /api/views | 204 | cuerpo JSON |
| 62 | GET | /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela | 200 | ruta: mangas |
| 63 | GET | /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reactions | 200 | ruta: mangas |
| 64 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 65 | GET | /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/list-stats | 200 | ruta: mangas, doctora_divina_hija_de_la_primera_esposa_novela |
| 66 | GET | /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/read-chapters | 200 | ruta: mangas, doctora_divina_hija_de_la_primera_esposa_novela |
| 67 | GET | /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reviews | 200 | ruta: mangas |
| 68 | GET | /api/ranking | 200 | — |
| 69 | POST | /api/views | 204 | cuerpo JSON |
| 70 | GET | /api/mangas-index?letter=A&lang=es… | 200 | query: letter, lang · ruta: api |
| 71 | GET | /api/genres?lang=es… | 200 | query: lang |

## Autenticación detectada

- No se detectaron credenciales en el tráfico capturado.

## Notas

- Los valores observados (query, segmentos de ruta y cuerpo) van como **valores por defecto** de cada función: sobrescríbelos al llamar (p. ej. `get_v1_products(limit="10")`).
- Los endpoints con estado **204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204** responden sin cuerpo: la función devuelve `None`/`null` sin intentar leer la respuesta.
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
  getChaptersLatest,
  getChaptersLatest2,
  getChaptersLatest3,
  getMangasYouLingJiuDianNovela,
  getYouLingJiuDianNovelaReactions,
  getApiMangas,
  getYouLingJiuDianNovelaListStats,
  getYouLingJiuDianNovelaReadChapters,
  getYouLingJiuDianNovelaReviews,
  getApiRanking,
  postApiViews,
  getChaptersLatest4,
  getMangasRegresoDeLaEsposaAbandonadaNovela,
  getRegresoDeLaEsposaAbandonadaNovelaReactions,
  getApiMangas2,
  getRegresoDeLaEsposaAbandonadaNovelaListStats,
  getRegresoDeLaEsposaAbandonadaNovelaReadChapters,
  getRegresoDeLaEsposaAbandonadaNovelaReviews,
  getApiRanking2,
  postApiViews2,
  getChaptersLatest5,
  getMangasHilosDelDestinoNovela,
  getHilosDelDestinoNovelaReactions,
  getApiMangas3,
  getHilosDelDestinoNovelaListStats,
  getHilosDelDestinoNovelaReadChapters,
  getHilosDelDestinoNovelaReviews,
  getApiRanking3,
  postApiViews3,
  getChaptersLatest6,
  getMangasEraDeLosAdeptosNovela,
  getEraDeLosAdeptosNovelaReactions,
  getApiMangas4,
  getEraDeLosAdeptosNovelaListStats,
  getEraDeLosAdeptosNovelaReadChapters,
  getEraDeLosAdeptosNovelaReviews,
  getApiRanking4,
  postApiViews4,
  getChaptersLatest7,
  getMangasDoctoraDivinaHijaDeLaPrimeraEsposaNovela,
  getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReactions,
  getApiMangas5,
  getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaListStats,
  getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReadChapters,
  getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReviews,
  getApiRanking5,
  postApiViews5,
  getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo17bEB,
  postApiViews6,
  getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo2TwKS,
  postApiViews7,
  getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo3Cp9O,
  postApiViews8,
  getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo45lID,
  postApiViews9,
  getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo5FJrs,
  postApiViews10,
  getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo6Ii0e,
  postApiViews11,
  getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo7NkNV,
  postApiViews12,
  getMangasDoctoraDivinaHijaDeLaPrimeraEsposaNovela2,
  getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReactions2,
  getApiMangas6,
  getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaListStats2,
  getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReadChapters2,
  getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReviews2,
  getApiRanking6,
  postApiViews13,
  getApiMangasIndex,
  getApiGenres,
} from "./api_client.js";

async function main(): Promise<void> {
  const endpoints: Array<[string, () => Promise<unknown>]> = [
  ["GET /api/chapters/latest", () => getChaptersLatest({ lang: "es", type: "novela", page: "1", perPage: "24" })],
  ["GET /api/chapters/latest", () => getChaptersLatest2({ lang: "es", type: "manhua", page: "1", perPage: "24" })],
  ["GET /api/chapters/latest", () => getChaptersLatest3({ lang: "es", type: "novela", page: "1", perPage: "24" })],
  ["GET /api/mangas/you-ling-jiu-dian-novela", () => getMangasYouLingJiuDianNovela({ mangas: "you-ling-jiu-dian-novela" })],
  ["GET /api/mangas/you-ling-jiu-dian-novela/reactions", () => getYouLingJiuDianNovelaReactions({ mangas: "you-ling-jiu-dian-novela" })],
  ["GET /api/mangas", () => getApiMangas({ genre: "fantasia", perPage: "14", lang: "es" })],
  ["GET /api/mangas/you-ling-jiu-dian-novela/list-stats", () => getYouLingJiuDianNovelaListStats({ mangas: "you-ling-jiu-dian-novela", youLingJiuDianNovela: "list-stats" })],
  ["GET /api/mangas/you-ling-jiu-dian-novela/read-chapters", () => getYouLingJiuDianNovelaReadChapters({ mangas: "you-ling-jiu-dian-novela", youLingJiuDianNovela: "read-chapters" })],
  ["GET /api/mangas/you-ling-jiu-dian-novela/reviews", () => getYouLingJiuDianNovelaReviews({ mangas: "you-ling-jiu-dian-novela" })],
  ["GET /api/ranking", () => getApiRanking()],
  ["POST /api/views", () => postApiViews({ type: "manga", slug: "you-ling-jiu-dian-novela" })],
  ["GET /api/chapters/latest", () => getChaptersLatest4({ lang: "es", type: "novela", page: "1", perPage: "24" })],
  ["GET /api/mangas/regreso-de-la-esposa-abandonada-novela", () => getMangasRegresoDeLaEsposaAbandonadaNovela({ mangas: "regreso-de-la-esposa-abandonada-novela" })],
  ["GET /api/mangas/regreso-de-la-esposa-abandonada-novela/reactions", () => getRegresoDeLaEsposaAbandonadaNovelaReactions({ mangas: "regreso-de-la-esposa-abandonada-novela" })],
  ["GET /api/mangas", () => getApiMangas2({ genre: "aventura", perPage: "14", lang: "es" })],
  ["GET /api/mangas/regreso-de-la-esposa-abandonada-novela/list-stats", () => getRegresoDeLaEsposaAbandonadaNovelaListStats({ mangas: "regreso-de-la-esposa-abandonada-novela", regresoDeLaEsposaAbandonadaNovela: "list-stats" })],
  ["GET /api/mangas/regreso-de-la-esposa-abandonada-novela/read-chapters", () => getRegresoDeLaEsposaAbandonadaNovelaReadChapters({ mangas: "regreso-de-la-esposa-abandonada-novela", regresoDeLaEsposaAbandonadaNovela: "read-chapters" })],
  ["GET /api/mangas/regreso-de-la-esposa-abandonada-novela/reviews", () => getRegresoDeLaEsposaAbandonadaNovelaReviews({ mangas: "regreso-de-la-esposa-abandonada-novela" })],
  ["GET /api/ranking", () => getApiRanking2()],
  ["POST /api/views", () => postApiViews2({ type: "manga", slug: "regreso-de-la-esposa-abandonada-novela" })],
  ["GET /api/chapters/latest", () => getChaptersLatest5({ lang: "es", type: "novela", page: "1", perPage: "24" })],
  ["GET /api/mangas/hilos-del-destino-novela", () => getMangasHilosDelDestinoNovela({ mangas: "hilos-del-destino-novela" })],
  ["GET /api/mangas/hilos-del-destino-novela/reactions", () => getHilosDelDestinoNovelaReactions({ mangas: "hilos-del-destino-novela" })],
  ["GET /api/mangas", () => getApiMangas3({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/hilos-del-destino-novela/list-stats", () => getHilosDelDestinoNovelaListStats({ mangas: "hilos-del-destino-novela", hilosDelDestinoNovela: "list-stats" })],
  ["GET /api/mangas/hilos-del-destino-novela/read-chapters", () => getHilosDelDestinoNovelaReadChapters({ mangas: "hilos-del-destino-novela", hilosDelDestinoNovela: "read-chapters" })],
  ["GET /api/mangas/hilos-del-destino-novela/reviews", () => getHilosDelDestinoNovelaReviews({ mangas: "hilos-del-destino-novela" })],
  ["GET /api/ranking", () => getApiRanking3()],
  ["POST /api/views", () => postApiViews3({ type: "manga", slug: "hilos-del-destino-novela" })],
  ["GET /api/chapters/latest", () => getChaptersLatest6({ lang: "es", type: "novela", page: "1", perPage: "24" })],
  ["GET /api/mangas/era-de-los-adeptos-novela", () => getMangasEraDeLosAdeptosNovela({ mangas: "era-de-los-adeptos-novela" })],
  ["GET /api/mangas/era-de-los-adeptos-novela/reactions", () => getEraDeLosAdeptosNovelaReactions({ mangas: "era-de-los-adeptos-novela" })],
  ["GET /api/mangas", () => getApiMangas4({ genre: "seinen", perPage: "14", lang: "es" })],
  ["GET /api/mangas/era-de-los-adeptos-novela/list-stats", () => getEraDeLosAdeptosNovelaListStats({ mangas: "era-de-los-adeptos-novela", eraDeLosAdeptosNovela: "list-stats" })],
  ["GET /api/mangas/era-de-los-adeptos-novela/read-chapters", () => getEraDeLosAdeptosNovelaReadChapters({ mangas: "era-de-los-adeptos-novela", eraDeLosAdeptosNovela: "read-chapters" })],
  ["GET /api/mangas/era-de-los-adeptos-novela/reviews", () => getEraDeLosAdeptosNovelaReviews({ mangas: "era-de-los-adeptos-novela" })],
  ["GET /api/ranking", () => getApiRanking4()],
  ["POST /api/views", () => postApiViews4({ type: "manga", slug: "era-de-los-adeptos-novela" })],
  ["GET /api/chapters/latest", () => getChaptersLatest7({ lang: "es", type: "novela", page: "1", perPage: "24" })],
  ["GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela", () => getMangasDoctoraDivinaHijaDeLaPrimeraEsposaNovela({ mangas: "doctora-divina-hija-de-la-primera-esposa-novela" })],
  ["GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reactions", () => getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReactions({ mangas: "doctora-divina-hija-de-la-primera-esposa-novela" })],
  ["GET /api/mangas", () => getApiMangas5({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/list-stats", () => getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaListStats({ mangas: "doctora-divina-hija-de-la-primera-esposa-novela", doctoraDivinaHijaDeLaPrimeraEsposaNovela: "list-stats" })],
  ["GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/read-chapters", () => getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReadChapters({ mangas: "doctora-divina-hija-de-la-primera-esposa-novela", doctoraDivinaHijaDeLaPrimeraEsposaNovela: "read-chapters" })],
  ["GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reviews", () => getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReviews({ mangas: "doctora-divina-hija-de-la-primera-esposa-novela" })],
  ["GET /api/ranking", () => getApiRanking5()],
  ["POST /api/views", () => postApiViews5({ type: "manga", slug: "doctora-divina-hija-de-la-primera-esposa-novela" })],
  ["GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-1-7bEB", () => getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo17bEB({ chapters: "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-1-7bEB" })],
  ["POST /api/views", () => postApiViews6({ type: "chapter", slug: "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-1-7bEB" })],
  ["GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-2-TwKS", () => getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo2TwKS({ chapters: "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-2-TwKS" })],
  ["POST /api/views", () => postApiViews7({ type: "chapter", slug: "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-2-TwKS" })],
  ["GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-3-Cp9O", () => getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo3Cp9O({ chapters: "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-3-Cp9O" })],
  ["POST /api/views", () => postApiViews8({ type: "chapter", slug: "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-3-Cp9O" })],
  ["GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-4-5lID", () => getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo45lID({ chapters: "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-4-5lID" })],
  ["POST /api/views", () => postApiViews9({ type: "chapter", slug: "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-4-5lID" })],
  ["GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-5-fJrs", () => getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo5FJrs({ chapters: "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-5-fJrs" })],
  ["POST /api/views", () => postApiViews10({ type: "chapter", slug: "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-5-fJrs" })],
  ["GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-6-Ii0e", () => getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo6Ii0e({ chapters: "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-6-Ii0e" })],
  ["POST /api/views", () => postApiViews11({ type: "chapter", slug: "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-6-Ii0e" })],
  ["GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-7-nkNV", () => getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo7NkNV({ chapters: "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-7-nkNV" })],
  ["POST /api/views", () => postApiViews12({ type: "chapter", slug: "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-7-nkNV" })],
  ["GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela", () => getMangasDoctoraDivinaHijaDeLaPrimeraEsposaNovela2({ mangas: "doctora-divina-hija-de-la-primera-esposa-novela" })],
  ["GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reactions", () => getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReactions2({ mangas: "doctora-divina-hija-de-la-primera-esposa-novela" })],
  ["GET /api/mangas", () => getApiMangas6({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/list-stats", () => getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaListStats2({ mangas: "doctora-divina-hija-de-la-primera-esposa-novela", doctoraDivinaHijaDeLaPrimeraEsposaNovela: "list-stats" })],
  ["GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/read-chapters", () => getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReadChapters2({ mangas: "doctora-divina-hija-de-la-primera-esposa-novela", doctoraDivinaHijaDeLaPrimeraEsposaNovela: "read-chapters" })],
  ["GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reviews", () => getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReviews2({ mangas: "doctora-divina-hija-de-la-primera-esposa-novela" })],
  ["GET /api/ranking", () => getApiRanking6()],
  ["POST /api/views", () => postApiViews13({ type: "manga", slug: "doctora-divina-hija-de-la-primera-esposa-novela" })],
  ["GET /api/mangas-index", () => getApiMangasIndex({ letter: "A", lang: "es", api: "mangas-index" })],
  ["GET /api/genres", () => getApiGenres({ lang: "es" })],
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
 * Endpoints: 71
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
  } | {
    "slug": string;
    "title": string;
    "cover": unknown;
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

/** Forma observada de la respuesta de GET /api/chapters/latest. */
const SHAPE_GetChaptersLatest3Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

/** Respuesta observada de GET /api/chapters/latest (null observado → unknown). */
export interface GetChaptersLatest3Response {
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

/** Forma observada de la respuesta de GET /api/mangas/you-ling-jiu-dian-novela. */
const SHAPE_GetMangasYouLingJiuDianNovelaResponse: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string","group_credit":"string","translator_credit":"string"}}}};

/** Respuesta observada de GET /api/mangas/you-ling-jiu-dian-novela (null observado → unknown). */
export interface GetMangasYouLingJiuDianNovelaResponse {
    "data": {
    "slug": string;
    "title": string;
    "title_en": unknown;
    "title_ja": unknown;
    "lang": string;
    "author": unknown;
    "artist": unknown;
    "release_year": unknown;
    "synopsis": string;
    "cover": string;
    "type": string;
    "status": string;
    "score": unknown;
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
    "group_credit": string;
    "translator_credit": string;
    "submitted_by": unknown;
  }[];
  };
  };

/** Forma observada de la respuesta de GET /api/mangas/you-ling-jiu-dian-novela/reactions. */
const SHAPE_GetYouLingJiuDianNovelaReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/you-ling-jiu-dian-novela/reactions (null observado → unknown). */
export interface GetYouLingJiuDianNovelaReactionsResponse {
    "reactions": unknown[];
    "my": unknown[];
  };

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

/** Forma observada de la respuesta de GET /api/mangas/you-ling-jiu-dian-novela/list-stats. */
const SHAPE_GetYouLingJiuDianNovelaListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/you-ling-jiu-dian-novela/list-stats (null observado → unknown). */
export interface GetYouLingJiuDianNovelaListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/you-ling-jiu-dian-novela/read-chapters. */
const SHAPE_GetYouLingJiuDianNovelaReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/you-ling-jiu-dian-novela/read-chapters (null observado → unknown). */
export interface GetYouLingJiuDianNovelaReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/you-ling-jiu-dian-novela/reviews. */
const SHAPE_GetYouLingJiuDianNovelaReviewsResponse: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/you-ling-jiu-dian-novela/reviews (null observado → unknown). */
export interface GetYouLingJiuDianNovelaReviewsResponse {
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

/** Forma observada de la respuesta de GET /api/chapters/latest. */
const SHAPE_GetChaptersLatest4Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

/** Respuesta observada de GET /api/chapters/latest (null observado → unknown). */
export interface GetChaptersLatest4Response {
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

/** Forma observada de la respuesta de GET /api/mangas/regreso-de-la-esposa-abandonada-novela. */
const SHAPE_GetMangasRegresoDeLaEsposaAbandonadaNovelaResponse: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string","group_credit":"string","translator_credit":"string"}}}};

/** Respuesta observada de GET /api/mangas/regreso-de-la-esposa-abandonada-novela (null observado → unknown). */
export interface GetMangasRegresoDeLaEsposaAbandonadaNovelaResponse {
    "data": {
    "slug": string;
    "title": string;
    "title_en": unknown;
    "title_ja": unknown;
    "lang": string;
    "author": unknown;
    "artist": unknown;
    "release_year": unknown;
    "synopsis": string;
    "cover": string;
    "type": string;
    "status": string;
    "score": unknown;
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
    "group_credit": string;
    "translator_credit": string;
    "submitted_by": unknown;
  }[];
  };
  };

/** Forma observada de la respuesta de GET /api/mangas/regreso-de-la-esposa-abandonada-novela/reactions. */
const SHAPE_GetRegresoDeLaEsposaAbandonadaNovelaReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/regreso-de-la-esposa-abandonada-novela/reactions (null observado → unknown). */
export interface GetRegresoDeLaEsposaAbandonadaNovelaReactionsResponse {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas2Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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

/** Forma observada de la respuesta de GET /api/mangas/regreso-de-la-esposa-abandonada-novela/list-stats. */
const SHAPE_GetRegresoDeLaEsposaAbandonadaNovelaListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/regreso-de-la-esposa-abandonada-novela/list-stats (null observado → unknown). */
export interface GetRegresoDeLaEsposaAbandonadaNovelaListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/regreso-de-la-esposa-abandonada-novela/read-chapters. */
const SHAPE_GetRegresoDeLaEsposaAbandonadaNovelaReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/regreso-de-la-esposa-abandonada-novela/read-chapters (null observado → unknown). */
export interface GetRegresoDeLaEsposaAbandonadaNovelaReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/regreso-de-la-esposa-abandonada-novela/reviews. */
const SHAPE_GetRegresoDeLaEsposaAbandonadaNovelaReviewsResponse: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/regreso-de-la-esposa-abandonada-novela/reviews (null observado → unknown). */
export interface GetRegresoDeLaEsposaAbandonadaNovelaReviewsResponse {
    "count": number;
    "average": unknown;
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

/** Forma observada de la respuesta de GET /api/chapters/latest. */
const SHAPE_GetChaptersLatest5Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

/** Respuesta observada de GET /api/chapters/latest (null observado → unknown). */
export interface GetChaptersLatest5Response {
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

/** Forma observada de la respuesta de GET /api/mangas/hilos-del-destino-novela. */
const SHAPE_GetMangasHilosDelDestinoNovelaResponse: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/hilos-del-destino-novela (null observado → unknown). */
export interface GetMangasHilosDelDestinoNovelaResponse {
    "data": {
    "slug": string;
    "title": string;
    "title_en": unknown;
    "title_ja": unknown;
    "lang": string;
    "author": unknown;
    "artist": unknown;
    "release_year": unknown;
    "synopsis": string;
    "cover": string;
    "type": string;
    "status": string;
    "score": unknown;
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

/** Forma observada de la respuesta de GET /api/mangas/hilos-del-destino-novela/reactions. */
const SHAPE_GetHilosDelDestinoNovelaReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/hilos-del-destino-novela/reactions (null observado → unknown). */
export interface GetHilosDelDestinoNovelaReactionsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/hilos-del-destino-novela/list-stats. */
const SHAPE_GetHilosDelDestinoNovelaListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/hilos-del-destino-novela/list-stats (null observado → unknown). */
export interface GetHilosDelDestinoNovelaListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/hilos-del-destino-novela/read-chapters. */
const SHAPE_GetHilosDelDestinoNovelaReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/hilos-del-destino-novela/read-chapters (null observado → unknown). */
export interface GetHilosDelDestinoNovelaReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/hilos-del-destino-novela/reviews. */
const SHAPE_GetHilosDelDestinoNovelaReviewsResponse: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/hilos-del-destino-novela/reviews (null observado → unknown). */
export interface GetHilosDelDestinoNovelaReviewsResponse {
    "count": number;
    "average": unknown;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRanking3Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking3Response {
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

/** Forma observada de la respuesta de GET /api/chapters/latest. */
const SHAPE_GetChaptersLatest6Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

/** Respuesta observada de GET /api/chapters/latest (null observado → unknown). */
export interface GetChaptersLatest6Response {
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

/** Forma observada de la respuesta de GET /api/mangas/era-de-los-adeptos-novela. */
const SHAPE_GetMangasEraDeLosAdeptosNovelaResponse: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string","group_credit":"string","translator_credit":"string"}}}};

/** Respuesta observada de GET /api/mangas/era-de-los-adeptos-novela (null observado → unknown). */
export interface GetMangasEraDeLosAdeptosNovelaResponse {
    "data": {
    "slug": string;
    "title": string;
    "title_en": unknown;
    "title_ja": unknown;
    "lang": string;
    "author": unknown;
    "artist": unknown;
    "release_year": unknown;
    "synopsis": string;
    "cover": string;
    "type": string;
    "status": string;
    "score": unknown;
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
    "group_credit": string;
    "translator_credit": string;
    "submitted_by": unknown;
  }[];
  };
  };

/** Forma observada de la respuesta de GET /api/mangas/era-de-los-adeptos-novela/reactions. */
const SHAPE_GetEraDeLosAdeptosNovelaReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/era-de-los-adeptos-novela/reactions (null observado → unknown). */
export interface GetEraDeLosAdeptosNovelaReactionsResponse {
    "reactions": unknown[];
    "my": unknown[];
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

/** Forma observada de la respuesta de GET /api/mangas/era-de-los-adeptos-novela/list-stats. */
const SHAPE_GetEraDeLosAdeptosNovelaListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/era-de-los-adeptos-novela/list-stats (null observado → unknown). */
export interface GetEraDeLosAdeptosNovelaListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/era-de-los-adeptos-novela/read-chapters. */
const SHAPE_GetEraDeLosAdeptosNovelaReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/era-de-los-adeptos-novela/read-chapters (null observado → unknown). */
export interface GetEraDeLosAdeptosNovelaReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/era-de-los-adeptos-novela/reviews. */
const SHAPE_GetEraDeLosAdeptosNovelaReviewsResponse: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/era-de-los-adeptos-novela/reviews (null observado → unknown). */
export interface GetEraDeLosAdeptosNovelaReviewsResponse {
    "count": number;
    "average": unknown;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRanking4Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking4Response {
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

/** Forma observada de la respuesta de GET /api/chapters/latest. */
const SHAPE_GetChaptersLatest7Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

/** Respuesta observada de GET /api/chapters/latest (null observado → unknown). */
export interface GetChaptersLatest7Response {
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

/** Forma observada de la respuesta de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela. */
const SHAPE_GetMangasDoctoraDivinaHijaDeLaPrimeraEsposaNovelaResponse: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela (null observado → unknown). */
export interface GetMangasDoctoraDivinaHijaDeLaPrimeraEsposaNovelaResponse {
    "data": {
    "slug": string;
    "title": string;
    "title_en": unknown;
    "title_ja": unknown;
    "lang": string;
    "author": unknown;
    "artist": unknown;
    "release_year": unknown;
    "synopsis": string;
    "cover": string;
    "type": string;
    "status": string;
    "score": unknown;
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

/** Forma observada de la respuesta de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reactions. */
const SHAPE_GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reactions (null observado → unknown). */
export interface GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReactionsResponse {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas5Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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

/** Forma observada de la respuesta de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/list-stats. */
const SHAPE_GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/list-stats (null observado → unknown). */
export interface GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/read-chapters. */
const SHAPE_GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/read-chapters (null observado → unknown). */
export interface GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reviews. */
const SHAPE_GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReviewsResponse: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reviews (null observado → unknown). */
export interface GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReviewsResponse {
    "count": number;
    "average": unknown;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRanking5Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking5Response {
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

/** Forma observada de la respuesta de GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-1-7bEB. */
const SHAPE_GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo17bEBResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-1-7bEB (null observado → unknown). */
export interface GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo17bEBResponse {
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
    "pages": unknown[];
    "text_content": string;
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

/** Forma observada de la respuesta de GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-2-TwKS. */
const SHAPE_GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo2TwKSResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"prev":{"number":"string","chapter_type":"string","slug":"string"},"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-2-TwKS (null observado → unknown). */
export interface GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo2TwKSResponse {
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
    "pages": unknown[];
    "text_content": string;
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
    "prev": {
    "number": string;
    "chapter_type": string;
    "slug": string;
  };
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

/** Forma observada de la respuesta de GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-3-Cp9O. */
const SHAPE_GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo3Cp9OResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"prev":{"number":"string","chapter_type":"string","slug":"string"},"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-3-Cp9O (null observado → unknown). */
export interface GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo3Cp9OResponse {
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
    "pages": unknown[];
    "text_content": string;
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
    "prev": {
    "number": string;
    "chapter_type": string;
    "slug": string;
  };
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

/** Forma observada de la respuesta de GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-4-5lID. */
const SHAPE_GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo45lIDResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"prev":{"number":"string","chapter_type":"string","slug":"string"},"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-4-5lID (null observado → unknown). */
export interface GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo45lIDResponse {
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
    "pages": unknown[];
    "text_content": string;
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
    "prev": {
    "number": string;
    "chapter_type": string;
    "slug": string;
  };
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

/** Forma observada de la respuesta de GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-5-fJrs. */
const SHAPE_GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo5FJrsResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"prev":{"number":"string","chapter_type":"string","slug":"string"},"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-5-fJrs (null observado → unknown). */
export interface GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo5FJrsResponse {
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
    "pages": unknown[];
    "text_content": string;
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
    "prev": {
    "number": string;
    "chapter_type": string;
    "slug": string;
  };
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

/** Forma observada de la respuesta de GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-6-Ii0e. */
const SHAPE_GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo6Ii0eResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"prev":{"number":"string","chapter_type":"string","slug":"string"},"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-6-Ii0e (null observado → unknown). */
export interface GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo6Ii0eResponse {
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
    "pages": unknown[];
    "text_content": string;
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
    "prev": {
    "number": string;
    "chapter_type": string;
    "slug": string;
  };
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

/** Forma observada de la respuesta de GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-7-nkNV. */
const SHAPE_GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo7NkNVResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"prev":{"number":"string","chapter_type":"string","slug":"string"},"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-7-nkNV (null observado → unknown). */
export interface GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo7NkNVResponse {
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
    "pages": unknown[];
    "text_content": string;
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
    "prev": {
    "number": string;
    "chapter_type": string;
    "slug": string;
  };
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

/** Forma observada de la respuesta de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela. */
const SHAPE_GetMangasDoctoraDivinaHijaDeLaPrimeraEsposaNovela2Response: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela (null observado → unknown). */
export interface GetMangasDoctoraDivinaHijaDeLaPrimeraEsposaNovela2Response {
    "data": {
    "slug": string;
    "title": string;
    "title_en": unknown;
    "title_ja": unknown;
    "lang": string;
    "author": unknown;
    "artist": unknown;
    "release_year": unknown;
    "synopsis": string;
    "cover": string;
    "type": string;
    "status": string;
    "score": unknown;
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

/** Forma observada de la respuesta de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reactions. */
const SHAPE_GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReactions2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reactions (null observado → unknown). */
export interface GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReactions2Response {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas6Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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

/** Forma observada de la respuesta de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/list-stats. */
const SHAPE_GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/list-stats (null observado → unknown). */
export interface GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaListStats2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/read-chapters. */
const SHAPE_GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/read-chapters (null observado → unknown). */
export interface GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reviews. */
const SHAPE_GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReviews2Response: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reviews (null observado → unknown). */
export interface GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReviews2Response {
    "count": number;
    "average": unknown;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRanking6Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking6Response {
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

/** Forma observada de la respuesta de GET /api/mangas-index. */
const SHAPE_GetApiMangasIndexResponse: Shape = {"data":{"__array":{"slug":"string","title":"string"}},"count":"number","letter":"string"};

/** Respuesta observada de GET /api/mangas-index (null observado → unknown). */
export interface GetApiMangasIndexResponse {
    "data": {
    "slug": string;
    "title": string;
  }[];
    "count": number;
    "letter": string;
  };

/** Forma observada de la respuesta de GET /api/genres. */
const SHAPE_GetApiGenresResponse: Shape = {"__array":{"name":"string","slug":"string","count":"number"}};

/** Respuesta observada de GET /api/genres (null observado → unknown). */
export interface GetApiGenresResponse {
    "name": string;
    "slug": string;
    "count": number;
  }[];

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest({ lang = "es", type = "novela", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatestResponse> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatestResponse>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatestResponse, {
    method: "GET",
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest2({ lang = "es", type = "manhua", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest2Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest2Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest2Response, {
    method: "GET",
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest3({ lang = "es", type = "novela", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest3Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest3Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest3Response, {
    method: "GET",
  });
}

/** GET /api/mangas/you-ling-jiu-dian-novela — estado observado 200. */
export async function getMangasYouLingJiuDianNovela({ mangas = "you-ling-jiu-dian-novela" }: { mangas?: string } = {}): Promise<GetMangasYouLingJiuDianNovelaResponse> {
  return request<GetMangasYouLingJiuDianNovelaResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasYouLingJiuDianNovelaResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/you-ling-jiu-dian-novela/reactions — estado observado 200. */
export async function getYouLingJiuDianNovelaReactions({ mangas = "you-ling-jiu-dian-novela" }: { mangas?: string } = {}): Promise<GetYouLingJiuDianNovelaReactionsResponse> {
  return request<GetYouLingJiuDianNovelaReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetYouLingJiuDianNovelaReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas({ genre = "fantasia", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangasResponse> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangasResponse>(`/api/mangas?${qs}`, SHAPE_GetApiMangasResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/you-ling-jiu-dian-novela/list-stats — estado observado 200. */
export async function getYouLingJiuDianNovelaListStats({ mangas = "you-ling-jiu-dian-novela", youLingJiuDianNovela = "list-stats" }: { mangas?: string; youLingJiuDianNovela?: string } = {}): Promise<GetYouLingJiuDianNovelaListStatsResponse> {
  return request<GetYouLingJiuDianNovelaListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(youLingJiuDianNovela))}`, SHAPE_GetYouLingJiuDianNovelaListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/you-ling-jiu-dian-novela/read-chapters — estado observado 200. */
export async function getYouLingJiuDianNovelaReadChapters({ mangas = "you-ling-jiu-dian-novela", youLingJiuDianNovela = "read-chapters" }: { mangas?: string; youLingJiuDianNovela?: string } = {}): Promise<GetYouLingJiuDianNovelaReadChaptersResponse> {
  return request<GetYouLingJiuDianNovelaReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(youLingJiuDianNovela))}`, SHAPE_GetYouLingJiuDianNovelaReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/you-ling-jiu-dian-novela/reviews — estado observado 200. */
export async function getYouLingJiuDianNovelaReviews({ mangas = "you-ling-jiu-dian-novela" }: { mangas?: string } = {}): Promise<GetYouLingJiuDianNovelaReviewsResponse> {
  return request<GetYouLingJiuDianNovelaReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetYouLingJiuDianNovelaReviewsResponse, {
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
export async function postApiViews({ type = "manga", slug = "you-ling-jiu-dian-novela" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest4({ lang = "es", type = "novela", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest4Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest4Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest4Response, {
    method: "GET",
  });
}

/** GET /api/mangas/regreso-de-la-esposa-abandonada-novela — estado observado 200. */
export async function getMangasRegresoDeLaEsposaAbandonadaNovela({ mangas = "regreso-de-la-esposa-abandonada-novela" }: { mangas?: string } = {}): Promise<GetMangasRegresoDeLaEsposaAbandonadaNovelaResponse> {
  return request<GetMangasRegresoDeLaEsposaAbandonadaNovelaResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasRegresoDeLaEsposaAbandonadaNovelaResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/regreso-de-la-esposa-abandonada-novela/reactions — estado observado 200. */
export async function getRegresoDeLaEsposaAbandonadaNovelaReactions({ mangas = "regreso-de-la-esposa-abandonada-novela" }: { mangas?: string } = {}): Promise<GetRegresoDeLaEsposaAbandonadaNovelaReactionsResponse> {
  return request<GetRegresoDeLaEsposaAbandonadaNovelaReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetRegresoDeLaEsposaAbandonadaNovelaReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas2({ genre = "aventura", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas2Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas2Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/regreso-de-la-esposa-abandonada-novela/list-stats — estado observado 200. */
export async function getRegresoDeLaEsposaAbandonadaNovelaListStats({ mangas = "regreso-de-la-esposa-abandonada-novela", regresoDeLaEsposaAbandonadaNovela = "list-stats" }: { mangas?: string; regresoDeLaEsposaAbandonadaNovela?: string } = {}): Promise<GetRegresoDeLaEsposaAbandonadaNovelaListStatsResponse> {
  return request<GetRegresoDeLaEsposaAbandonadaNovelaListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(regresoDeLaEsposaAbandonadaNovela))}`, SHAPE_GetRegresoDeLaEsposaAbandonadaNovelaListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/regreso-de-la-esposa-abandonada-novela/read-chapters — estado observado 200. */
export async function getRegresoDeLaEsposaAbandonadaNovelaReadChapters({ mangas = "regreso-de-la-esposa-abandonada-novela", regresoDeLaEsposaAbandonadaNovela = "read-chapters" }: { mangas?: string; regresoDeLaEsposaAbandonadaNovela?: string } = {}): Promise<GetRegresoDeLaEsposaAbandonadaNovelaReadChaptersResponse> {
  return request<GetRegresoDeLaEsposaAbandonadaNovelaReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(regresoDeLaEsposaAbandonadaNovela))}`, SHAPE_GetRegresoDeLaEsposaAbandonadaNovelaReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/regreso-de-la-esposa-abandonada-novela/reviews — estado observado 200. */
export async function getRegresoDeLaEsposaAbandonadaNovelaReviews({ mangas = "regreso-de-la-esposa-abandonada-novela" }: { mangas?: string } = {}): Promise<GetRegresoDeLaEsposaAbandonadaNovelaReviewsResponse> {
  return request<GetRegresoDeLaEsposaAbandonadaNovelaReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetRegresoDeLaEsposaAbandonadaNovelaReviewsResponse, {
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
export async function postApiViews2({ type = "manga", slug = "regreso-de-la-esposa-abandonada-novela" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest5({ lang = "es", type = "novela", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest5Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest5Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest5Response, {
    method: "GET",
  });
}

/** GET /api/mangas/hilos-del-destino-novela — estado observado 200. */
export async function getMangasHilosDelDestinoNovela({ mangas = "hilos-del-destino-novela" }: { mangas?: string } = {}): Promise<GetMangasHilosDelDestinoNovelaResponse> {
  return request<GetMangasHilosDelDestinoNovelaResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasHilosDelDestinoNovelaResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/hilos-del-destino-novela/reactions — estado observado 200. */
export async function getHilosDelDestinoNovelaReactions({ mangas = "hilos-del-destino-novela" }: { mangas?: string } = {}): Promise<GetHilosDelDestinoNovelaReactionsResponse> {
  return request<GetHilosDelDestinoNovelaReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetHilosDelDestinoNovelaReactionsResponse, {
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

/** GET /api/mangas/hilos-del-destino-novela/list-stats — estado observado 200. */
export async function getHilosDelDestinoNovelaListStats({ mangas = "hilos-del-destino-novela", hilosDelDestinoNovela = "list-stats" }: { mangas?: string; hilosDelDestinoNovela?: string } = {}): Promise<GetHilosDelDestinoNovelaListStatsResponse> {
  return request<GetHilosDelDestinoNovelaListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(hilosDelDestinoNovela))}`, SHAPE_GetHilosDelDestinoNovelaListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/hilos-del-destino-novela/read-chapters — estado observado 200. */
export async function getHilosDelDestinoNovelaReadChapters({ mangas = "hilos-del-destino-novela", hilosDelDestinoNovela = "read-chapters" }: { mangas?: string; hilosDelDestinoNovela?: string } = {}): Promise<GetHilosDelDestinoNovelaReadChaptersResponse> {
  return request<GetHilosDelDestinoNovelaReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(hilosDelDestinoNovela))}`, SHAPE_GetHilosDelDestinoNovelaReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/hilos-del-destino-novela/reviews — estado observado 200. */
export async function getHilosDelDestinoNovelaReviews({ mangas = "hilos-del-destino-novela" }: { mangas?: string } = {}): Promise<GetHilosDelDestinoNovelaReviewsResponse> {
  return request<GetHilosDelDestinoNovelaReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetHilosDelDestinoNovelaReviewsResponse, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking3(): Promise<GetApiRanking3Response> {
  return request<GetApiRanking3Response>("/api/ranking", SHAPE_GetApiRanking3Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews3({ type = "manga", slug = "hilos-del-destino-novela" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest6({ lang = "es", type = "novela", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest6Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest6Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest6Response, {
    method: "GET",
  });
}

/** GET /api/mangas/era-de-los-adeptos-novela — estado observado 200. */
export async function getMangasEraDeLosAdeptosNovela({ mangas = "era-de-los-adeptos-novela" }: { mangas?: string } = {}): Promise<GetMangasEraDeLosAdeptosNovelaResponse> {
  return request<GetMangasEraDeLosAdeptosNovelaResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasEraDeLosAdeptosNovelaResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/era-de-los-adeptos-novela/reactions — estado observado 200. */
export async function getEraDeLosAdeptosNovelaReactions({ mangas = "era-de-los-adeptos-novela" }: { mangas?: string } = {}): Promise<GetEraDeLosAdeptosNovelaReactionsResponse> {
  return request<GetEraDeLosAdeptosNovelaReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetEraDeLosAdeptosNovelaReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas4({ genre = "seinen", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas4Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas4Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas4Response, {
    method: "GET",
  });
}

/** GET /api/mangas/era-de-los-adeptos-novela/list-stats — estado observado 200. */
export async function getEraDeLosAdeptosNovelaListStats({ mangas = "era-de-los-adeptos-novela", eraDeLosAdeptosNovela = "list-stats" }: { mangas?: string; eraDeLosAdeptosNovela?: string } = {}): Promise<GetEraDeLosAdeptosNovelaListStatsResponse> {
  return request<GetEraDeLosAdeptosNovelaListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(eraDeLosAdeptosNovela))}`, SHAPE_GetEraDeLosAdeptosNovelaListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/era-de-los-adeptos-novela/read-chapters — estado observado 200. */
export async function getEraDeLosAdeptosNovelaReadChapters({ mangas = "era-de-los-adeptos-novela", eraDeLosAdeptosNovela = "read-chapters" }: { mangas?: string; eraDeLosAdeptosNovela?: string } = {}): Promise<GetEraDeLosAdeptosNovelaReadChaptersResponse> {
  return request<GetEraDeLosAdeptosNovelaReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(eraDeLosAdeptosNovela))}`, SHAPE_GetEraDeLosAdeptosNovelaReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/era-de-los-adeptos-novela/reviews — estado observado 200. */
export async function getEraDeLosAdeptosNovelaReviews({ mangas = "era-de-los-adeptos-novela" }: { mangas?: string } = {}): Promise<GetEraDeLosAdeptosNovelaReviewsResponse> {
  return request<GetEraDeLosAdeptosNovelaReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetEraDeLosAdeptosNovelaReviewsResponse, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking4(): Promise<GetApiRanking4Response> {
  return request<GetApiRanking4Response>("/api/ranking", SHAPE_GetApiRanking4Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews4({ type = "manga", slug = "era-de-los-adeptos-novela" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest7({ lang = "es", type = "novela", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest7Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest7Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest7Response, {
    method: "GET",
  });
}

/** GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela — estado observado 200. */
export async function getMangasDoctoraDivinaHijaDeLaPrimeraEsposaNovela({ mangas = "doctora-divina-hija-de-la-primera-esposa-novela" }: { mangas?: string } = {}): Promise<GetMangasDoctoraDivinaHijaDeLaPrimeraEsposaNovelaResponse> {
  return request<GetMangasDoctoraDivinaHijaDeLaPrimeraEsposaNovelaResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasDoctoraDivinaHijaDeLaPrimeraEsposaNovelaResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reactions — estado observado 200. */
export async function getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReactions({ mangas = "doctora-divina-hija-de-la-primera-esposa-novela" }: { mangas?: string } = {}): Promise<GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReactionsResponse> {
  return request<GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas5({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas5Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas5Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas5Response, {
    method: "GET",
  });
}

/** GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/list-stats — estado observado 200. */
export async function getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaListStats({ mangas = "doctora-divina-hija-de-la-primera-esposa-novela", doctoraDivinaHijaDeLaPrimeraEsposaNovela = "list-stats" }: { mangas?: string; doctoraDivinaHijaDeLaPrimeraEsposaNovela?: string } = {}): Promise<GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaListStatsResponse> {
  return request<GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(doctoraDivinaHijaDeLaPrimeraEsposaNovela))}`, SHAPE_GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/read-chapters — estado observado 200. */
export async function getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReadChapters({ mangas = "doctora-divina-hija-de-la-primera-esposa-novela", doctoraDivinaHijaDeLaPrimeraEsposaNovela = "read-chapters" }: { mangas?: string; doctoraDivinaHijaDeLaPrimeraEsposaNovela?: string } = {}): Promise<GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReadChaptersResponse> {
  return request<GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(doctoraDivinaHijaDeLaPrimeraEsposaNovela))}`, SHAPE_GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reviews — estado observado 200. */
export async function getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReviews({ mangas = "doctora-divina-hija-de-la-primera-esposa-novela" }: { mangas?: string } = {}): Promise<GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReviewsResponse> {
  return request<GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReviewsResponse, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking5(): Promise<GetApiRanking5Response> {
  return request<GetApiRanking5Response>("/api/ranking", SHAPE_GetApiRanking5Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews5({ type = "manga", slug = "doctora-divina-hija-de-la-primera-esposa-novela" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-1-7bEB — estado observado 200. */
export async function getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo17bEB({ chapters = "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-1-7bEB" }: { chapters?: string } = {}): Promise<GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo17bEBResponse> {
  return request<GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo17bEBResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo17bEBResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews6({ type = "chapter", slug = "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-1-7bEB" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-2-TwKS — estado observado 200. */
export async function getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo2TwKS({ chapters = "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-2-TwKS" }: { chapters?: string } = {}): Promise<GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo2TwKSResponse> {
  return request<GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo2TwKSResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo2TwKSResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews7({ type = "chapter", slug = "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-2-TwKS" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-3-Cp9O — estado observado 200. */
export async function getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo3Cp9O({ chapters = "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-3-Cp9O" }: { chapters?: string } = {}): Promise<GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo3Cp9OResponse> {
  return request<GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo3Cp9OResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo3Cp9OResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews8({ type = "chapter", slug = "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-3-Cp9O" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-4-5lID — estado observado 200. */
export async function getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo45lID({ chapters = "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-4-5lID" }: { chapters?: string } = {}): Promise<GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo45lIDResponse> {
  return request<GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo45lIDResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo45lIDResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews9({ type = "chapter", slug = "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-4-5lID" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-5-fJrs — estado observado 200. */
export async function getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo5FJrs({ chapters = "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-5-fJrs" }: { chapters?: string } = {}): Promise<GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo5FJrsResponse> {
  return request<GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo5FJrsResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo5FJrsResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews10({ type = "chapter", slug = "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-5-fJrs" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-6-Ii0e — estado observado 200. */
export async function getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo6Ii0e({ chapters = "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-6-Ii0e" }: { chapters?: string } = {}): Promise<GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo6Ii0eResponse> {
  return request<GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo6Ii0eResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo6Ii0eResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews11({ type = "chapter", slug = "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-6-Ii0e" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/doctora-divina-hija-de-la-primera-esposa-novela-capitulo-7-nkNV — estado observado 200. */
export async function getChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo7NkNV({ chapters = "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-7-nkNV" }: { chapters?: string } = {}): Promise<GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo7NkNVResponse> {
  return request<GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo7NkNVResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersDoctoraDivinaHijaDeLaPrimeraEsposaNovelaCapitulo7NkNVResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews12({ type = "chapter", slug = "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-7-nkNV" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela — estado observado 200. */
export async function getMangasDoctoraDivinaHijaDeLaPrimeraEsposaNovela2({ mangas = "doctora-divina-hija-de-la-primera-esposa-novela" }: { mangas?: string } = {}): Promise<GetMangasDoctoraDivinaHijaDeLaPrimeraEsposaNovela2Response> {
  return request<GetMangasDoctoraDivinaHijaDeLaPrimeraEsposaNovela2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasDoctoraDivinaHijaDeLaPrimeraEsposaNovela2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reactions — estado observado 200. */
export async function getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReactions2({ mangas = "doctora-divina-hija-de-la-primera-esposa-novela" }: { mangas?: string } = {}): Promise<GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReactions2Response> {
  return request<GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReactions2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReactions2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas6({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas6Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas6Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas6Response, {
    method: "GET",
  });
}

/** GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/list-stats — estado observado 200. */
export async function getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaListStats2({ mangas = "doctora-divina-hija-de-la-primera-esposa-novela", doctoraDivinaHijaDeLaPrimeraEsposaNovela = "list-stats" }: { mangas?: string; doctoraDivinaHijaDeLaPrimeraEsposaNovela?: string } = {}): Promise<GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaListStats2Response> {
  return request<GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaListStats2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(doctoraDivinaHijaDeLaPrimeraEsposaNovela))}`, SHAPE_GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/read-chapters — estado observado 200. */
export async function getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReadChapters2({ mangas = "doctora-divina-hija-de-la-primera-esposa-novela", doctoraDivinaHijaDeLaPrimeraEsposaNovela = "read-chapters" }: { mangas?: string; doctoraDivinaHijaDeLaPrimeraEsposaNovela?: string } = {}): Promise<GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReadChapters2Response> {
  return request<GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReadChapters2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(doctoraDivinaHijaDeLaPrimeraEsposaNovela))}`, SHAPE_GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/doctora-divina-hija-de-la-primera-esposa-novela/reviews — estado observado 200. */
export async function getDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReviews2({ mangas = "doctora-divina-hija-de-la-primera-esposa-novela" }: { mangas?: string } = {}): Promise<GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReviews2Response> {
  return request<GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReviews2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetDoctoraDivinaHijaDeLaPrimeraEsposaNovelaReviews2Response, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking6(): Promise<GetApiRanking6Response> {
  return request<GetApiRanking6Response>("/api/ranking", SHAPE_GetApiRanking6Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews13({ type = "manga", slug = "doctora-divina-hija-de-la-primera-esposa-novela" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas-index — estado observado 200. */
export async function getApiMangasIndex({ letter = "A", lang = "es", api = "mangas-index" }: { letter?: string; lang?: string; api?: string } = {}): Promise<GetApiMangasIndexResponse> {
  const qs = new URLSearchParams({ "letter": String(letter), "lang": String(lang) }).toString();
  const path = `/api/${encodeURIComponent(String(api))}`;
  return request<GetApiMangasIndexResponse>(`${path}?${qs}`, SHAPE_GetApiMangasIndexResponse, {
    method: "GET",
  });
}

/** GET /api/genres — estado observado 200. */
export async function getApiGenres({ lang = "es" }: { lang?: string } = {}): Promise<GetApiGenresResponse> {
  const qs = new URLSearchParams({ "lang": String(lang) }).toString();
  return request<GetApiGenresResponse>(`/api/genres?${qs}`, SHAPE_GetApiGenresResponse, {
    method: "GET",
  });
}
````
