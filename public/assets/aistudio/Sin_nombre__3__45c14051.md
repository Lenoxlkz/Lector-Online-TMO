# Sin_nombre__3_.zip — Cliente API TypeScript

Contenido completo del zip, un archivo por sección y en el mismo orden lógico.

## Estructura

```
Sin_nombre__3_.zip
├── package.json
├── tsconfig.json
├── README.md
├── demo.ts
└── api_client.ts
```

## Índice

1. [package.json](#1-package-json) — 241 bytes
2. [tsconfig.json](#2-tsconfig-json) — 319 bytes
3. [README.md](#3-readme-md) — 14,250 bytes
4. [demo.ts](#4-demo-ts) — 24,155 bytes
5. [api_client.ts](#5-api-client-ts) — 333,593 bytes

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
| 1 | GET | /api/mangas/caida-oscura-18 | 200 | ruta: mangas |
| 2 | GET | /api/mangas/caida-oscura-18/reactions | 200 | ruta: mangas |
| 3 | GET | /api/mangas?genre=18&per_page=14&lang=es… | 200 | query: genre, per_page, lang |
| 4 | GET | /api/mangas/caida-oscura-18/list-stats | 200 | ruta: mangas, caida_oscura_18 |
| 5 | GET | /api/mangas/caida-oscura-18/read-chapters | 200 | ruta: mangas, caida_oscura_18 |
| 6 | GET | /api/mangas/caida-oscura-18/reviews | 200 | ruta: mangas |
| 7 | GET | /api/ranking | 200 | — |
| 8 | POST | /api/views | 204 | cuerpo JSON |
| 9 | GET | /api/chapters/latest?lang=es&type=all&page=1… | 200 | query: lang, type, page |
| 10 | GET | /api/mangas?order=views_today&per_page=12… | 200 | query: order, per_page, lang |
| 11 | GET | /api/mangas?order=views_week&per_page=12&… | 200 | query: order, per_page, lang |
| 12 | GET | /api/mangas?order=views_month&per_page=12… | 200 | query: order, per_page, lang |
| 13 | GET | /api/mangas?order=new&per_page=12&lang=es… | 200 | query: order, per_page, lang |
| 14 | GET | /api/groups | 200 | — |
| 15 | GET | /api/comments/highlights?tab=top&limit=6&lang=es… | 200 | query: tab, limit, lang |
| 16 | GET | /api/mangas/rosas-y-champana | 200 | ruta: mangas |
| 17 | GET | /api/mangas/rosas-y-champana/reactions | 200 | ruta: mangas |
| 18 | GET | /api/mangas?genre=drama&per_page=14&lang=… | 200 | query: genre, per_page, lang |
| 19 | GET | /api/mangas/rosas-y-champana/list-stats | 200 | ruta: mangas, rosas_y_champana |
| 20 | GET | /api/mangas/rosas-y-champana/read-chapters | 200 | ruta: mangas, rosas_y_champana |
| 21 | GET | /api/mangas/rosas-y-champana/reviews | 200 | ruta: mangas |
| 22 | GET | /api/ranking | 200 | — |
| 23 | POST | /api/views | 204 | cuerpo JSON |
| 24 | GET | /api/chapters/rosas-y-champana-capitulo-1 | 200 | ruta: chapters |
| 25 | POST | /api/views | 204 | cuerpo JSON |
| 26 | GET | /api/mangas/rosas-y-champana | 200 | ruta: mangas |
| 27 | GET | /api/mangas/rosas-y-champana/reactions | 200 | ruta: mangas |
| 28 | GET | /api/mangas?genre=drama&per_page=14&lang=… | 200 | query: genre, per_page, lang |
| 29 | GET | /api/mangas/rosas-y-champana/list-stats | 200 | ruta: mangas, rosas_y_champana |
| 30 | GET | /api/mangas/rosas-y-champana/read-chapters | 200 | ruta: mangas, rosas_y_champana |
| 31 | GET | /api/mangas/rosas-y-champana/reviews | 200 | ruta: mangas |
| 32 | GET | /api/ranking | 200 | — |
| 33 | POST | /api/views | 204 | cuerpo JSON |
| 34 | GET | /api/chapters/latest?lang=es&type=all&page=1… | 200 | query: lang, type, page |
| 35 | GET | /api/mangas?order=views_today&per_page=12… | 200 | query: order, per_page, lang |
| 36 | GET | /api/mangas?order=views_week&per_page=12&… | 200 | query: order, per_page, lang |
| 37 | GET | /api/mangas?order=views_month&per_page=12… | 200 | query: order, per_page, lang |
| 38 | GET | /api/mangas?order=new&per_page=12&lang=es… | 200 | query: order, per_page, lang |
| 39 | GET | /api/groups | 200 | — |
| 40 | GET | /api/comments/highlights?tab=top&limit=6&lang=es… | 200 | query: tab, limit, lang |
| 41 | GET | /api/mangas/metelo-en-la-cesta-sin-censura | 200 | ruta: mangas |
| 42 | GET | /api/mangas/metelo-en-la-cesta-sin-censura/reactions | 200 | ruta: mangas |
| 43 | GET | /api/mangas/metelo-en-la-cesta-sin-censura/list-stats | 200 | ruta: mangas, metelo_en_la_cesta_sin_censura |
| 44 | GET | /api/mangas/metelo-en-la-cesta-sin-censura/read-chapters | 200 | ruta: mangas, metelo_en_la_cesta_sin_censura |
| 45 | GET | /api/mangas/metelo-en-la-cesta-sin-censura/reviews | 200 | ruta: mangas |
| 46 | GET | /api/ranking | 200 | — |
| 47 | POST | /api/views | 204 | cuerpo JSON |
| 48 | GET | /api/chapters/metelo-en-la-cesta-sin-censura-chapter-1-cWSJ | 200 | ruta: chapters |
| 49 | POST | /api/views | 204 | cuerpo JSON |
| 50 | GET | /api/mangas/metelo-en-la-cesta-sin-censura | 200 | ruta: mangas |
| 51 | GET | /api/mangas/metelo-en-la-cesta-sin-censura/reactions | 200 | ruta: mangas |
| 52 | GET | /api/mangas/metelo-en-la-cesta-sin-censura/list-stats | 200 | ruta: mangas, metelo_en_la_cesta_sin_censura |
| 53 | GET | /api/mangas/metelo-en-la-cesta-sin-censura/read-chapters | 200 | ruta: mangas, metelo_en_la_cesta_sin_censura |
| 54 | GET | /api/mangas/metelo-en-la-cesta-sin-censura/reviews | 200 | ruta: mangas |
| 55 | GET | /api/ranking | 200 | — |
| 56 | POST | /api/views | 204 | cuerpo JSON |
| 57 | GET | /api/chapters/latest?lang=es&type=all&page=1… | 200 | query: lang, type, page |
| 58 | GET | /api/mangas?order=views_today&per_page=12… | 200 | query: order, per_page, lang |
| 59 | GET | /api/mangas?order=views_week&per_page=12&… | 200 | query: order, per_page, lang |
| 60 | GET | /api/mangas?order=views_month&per_page=12… | 200 | query: order, per_page, lang |
| 61 | GET | /api/mangas?order=new&per_page=12&lang=es… | 200 | query: order, per_page, lang |
| 62 | GET | /api/groups | 200 | — |
| 63 | GET | /api/comments/highlights?tab=top&limit=6&lang=es… | 200 | query: tab, limit, lang |
| 64 | GET | /api/ranking | 200 | — |
| 65 | GET | /api/ranking/uploaders | 200 | — |
| 66 | GET | /api/chapters/latest?lang=es&type=all&page=1… | 200 | query: lang, type, page |
| 67 | GET | /api/mangas?order=views_today&per_page=12… | 200 | query: order, per_page, lang |
| 68 | GET | /api/mangas?order=views_week&per_page=12&… | 200 | query: order, per_page, lang |
| 69 | GET | /api/mangas?order=views_month&per_page=12… | 200 | query: order, per_page, lang |
| 70 | GET | /api/mangas?order=new&per_page=12&lang=es… | 200 | query: order, per_page, lang |
| 71 | GET | /api/groups | 200 | — |
| 72 | GET | /api/comments/highlights?tab=top&limit=6&lang=es… | 200 | query: tab, limit, lang |
| 73 | GET | /api/mangas/high-school-boy | 200 | ruta: mangas |
| 74 | GET | /api/mangas/high-school-boy/reactions | 200 | ruta: mangas |
| 75 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 76 | GET | /api/mangas/high-school-boy/list-stats | 200 | ruta: mangas, high_school_boy |
| 77 | GET | /api/mangas/high-school-boy/read-chapters | 200 | ruta: mangas, high_school_boy |
| 78 | GET | /api/mangas/high-school-boy/reviews | 200 | ruta: mangas |
| 79 | GET | /api/ranking | 200 | — |
| 80 | POST | /api/views | 204 | cuerpo JSON |
| 81 | GET | /api/chapters/latest?lang=es&type=all&page=1… | 200 | query: lang, type, page |
| 82 | GET | /api/mangas?order=views_today&per_page=12… | 200 | query: order, per_page, lang |
| 83 | GET | /api/mangas?order=views_week&per_page=12&… | 200 | query: order, per_page, lang |
| 84 | GET | /api/mangas?order=views_month&per_page=12… | 200 | query: order, per_page, lang |
| 85 | GET | /api/mangas?order=new&per_page=12&lang=es… | 200 | query: order, per_page, lang |
| 86 | GET | /api/groups | 200 | — |
| 87 | GET | /api/comments/highlights?tab=top&limit=6&lang=es… | 200 | query: tab, limit, lang |
| 88 | GET | /api/mangas/esfuerzo-de-los-profesores | 200 | ruta: mangas |
| 89 | GET | /api/mangas/esfuerzo-de-los-profesores/reactions | 200 | ruta: mangas |
| 90 | GET | /api/mangas/esfuerzo-de-los-profesores/list-stats | 200 | ruta: mangas, esfuerzo_de_los_profesores |
| 91 | GET | /api/mangas/esfuerzo-de-los-profesores/read-chapters | 200 | ruta: mangas, esfuerzo_de_los_profesores |
| 92 | GET | /api/mangas/esfuerzo-de-los-profesores/reviews | 200 | ruta: mangas |
| 93 | GET | /api/ranking | 200 | — |
| 94 | POST | /api/views | 204 | cuerpo JSON |
| 95 | GET | /api/chapters/esfuerzo-de-los-profesores-capitulo-1 | 200 | ruta: chapters |
| 96 | POST | /api/views | 204 | cuerpo JSON |
| 97 | GET | /api/chapters/esfuerzo-de-los-profesores-capitulo-1/comments | 200 | ruta: chapters |
| 98 | GET | /api/mangas/esfuerzo-de-los-profesores | 200 | ruta: mangas |
| 99 | GET | /api/mangas/esfuerzo-de-los-profesores/reactions | 200 | ruta: mangas |
| 100 | GET | /api/mangas/esfuerzo-de-los-profesores/list-stats | 200 | ruta: mangas, esfuerzo_de_los_profesores |
| 101 | GET | /api/mangas/esfuerzo-de-los-profesores/read-chapters | 200 | ruta: mangas, esfuerzo_de_los_profesores |
| 102 | GET | /api/mangas/esfuerzo-de-los-profesores/reviews | 200 | ruta: mangas |
| 103 | GET | /api/ranking | 200 | — |
| 104 | POST | /api/views | 204 | cuerpo JSON |
| 105 | GET | /api/chapters/latest?lang=es&type=all&page=1… | 200 | query: lang, type, page |
| 106 | GET | /api/mangas?order=views_today&per_page=12… | 200 | query: order, per_page, lang |
| 107 | GET | /api/mangas?order=views_week&per_page=12&… | 200 | query: order, per_page, lang |
| 108 | GET | /api/mangas?order=views_month&per_page=12… | 200 | query: order, per_page, lang |
| 109 | GET | /api/mangas?order=new&per_page=12&lang=es… | 200 | query: order, per_page, lang |
| 110 | GET | /api/groups | 200 | — |
| 111 | GET | /api/comments/highlights?tab=top&limit=6&lang=es… | 200 | query: tab, limit, lang |
| 112 | GET | /api/mangas/siente-mi-beneficio-sin-censura | 200 | ruta: mangas |
| 113 | GET | /api/mangas/siente-mi-beneficio-sin-censura/reactions | 200 | ruta: mangas |
| 114 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 115 | GET | /api/mangas/siente-mi-beneficio-sin-censura/list-stats | 200 | ruta: mangas, siente_mi_beneficio_sin_censura |
| 116 | GET | /api/mangas/siente-mi-beneficio-sin-censura/read-chapters | 200 | ruta: mangas, siente_mi_beneficio_sin_censura |
| 117 | GET | /api/mangas/siente-mi-beneficio-sin-censura/reviews | 200 | ruta: mangas |
| 118 | GET | /api/ranking | 200 | — |
| 119 | POST | /api/views | 204 | cuerpo JSON |
| 120 | GET | /api/chapters/siente-mi-beneficio-sin-censura-capitulo-1 | 200 | ruta: chapters |
| 121 | POST | /api/views | 204 | cuerpo JSON |
| 122 | GET | /api/mangas/siente-mi-beneficio-sin-censura | 200 | ruta: mangas |
| 123 | GET | /api/mangas/siente-mi-beneficio-sin-censura/reactions | 200 | ruta: mangas |
| 124 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 125 | GET | /api/mangas/siente-mi-beneficio-sin-censura/list-stats | 200 | ruta: mangas, siente_mi_beneficio_sin_censura |
| 126 | GET | /api/mangas/siente-mi-beneficio-sin-censura/read-chapters | 200 | ruta: mangas, siente_mi_beneficio_sin_censura |
| 127 | GET | /api/mangas/siente-mi-beneficio-sin-censura/reviews | 200 | ruta: mangas |
| 128 | GET | /api/ranking | 200 | — |
| 129 | POST | /api/views | 204 | cuerpo JSON |
| 130 | GET | /api/chapters/latest?lang=es&type=all&page=1… | 200 | query: lang, type, page |
| 131 | GET | /api/mangas?order=views_today&per_page=12… | 200 | query: order, per_page, lang |
| 132 | GET | /api/mangas?order=views_week&per_page=12&… | 200 | query: order, per_page, lang |
| 133 | GET | /api/mangas?order=views_month&per_page=12… | 200 | query: order, per_page, lang |
| 134 | GET | /api/mangas?order=new&per_page=12&lang=es… | 200 | query: order, per_page, lang |
| 135 | GET | /api/groups | 200 | — |
| 136 | GET | /api/comments/highlights?tab=top&limit=6&lang=es… | 200 | query: tab, limit, lang |
| 137 | GET | /api/mangas?order=views&per_page=6&lang=e… | 200 | query: order, per_page, lang |
| 138 | GET | /api/search?lang=es&q=Bestias… | 200 | query: lang, q |
| 139 | GET | /api/mangas/bestias-que-cruzan-la-linea | 200 | ruta: mangas |
| 140 | GET | /api/mangas/bestias-que-cruzan-la-linea/reactions | 200 | ruta: mangas |
| 141 | GET | /api/mangas?genre=drama&per_page=14&lang=… | 200 | query: genre, per_page, lang |
| 142 | GET | /api/mangas/bestias-que-cruzan-la-linea/list-stats | 200 | ruta: mangas, bestias_que_cruzan_la_linea |
| 143 | GET | /api/mangas/bestias-que-cruzan-la-linea/read-chapters | 200 | ruta: mangas, bestias_que_cruzan_la_linea |
| 144 | GET | /api/mangas/bestias-que-cruzan-la-linea/reviews | 200 | ruta: mangas |
| 145 | GET | /api/ranking | 200 | — |
| 146 | POST | /api/views | 204 | cuerpo JSON |
| 147 | GET | /api/chapters/bestias-que-cruzan-la-linea-capitulo-1 | 200 | ruta: chapters |
| 148 | POST | /api/views | 204 | cuerpo JSON |
| 149 | GET | /api/mangas/bestias-que-cruzan-la-linea | 200 | ruta: mangas |
| 150 | GET | /api/mangas/bestias-que-cruzan-la-linea/reactions | 200 | ruta: mangas |
| 151 | GET | /api/mangas?genre=drama&per_page=14&lang=… | 200 | query: genre, per_page, lang |
| 152 | GET | /api/mangas/bestias-que-cruzan-la-linea/list-stats | 200 | ruta: mangas, bestias_que_cruzan_la_linea |
| 153 | GET | /api/mangas/bestias-que-cruzan-la-linea/read-chapters | 200 | ruta: mangas, bestias_que_cruzan_la_linea |
| 154 | GET | /api/mangas/bestias-que-cruzan-la-linea/reviews | 200 | ruta: mangas |
| 155 | GET | /api/ranking | 200 | — |
| 156 | POST | /api/views | 204 | cuerpo JSON |
| 157 | GET | /api/chapters/latest?lang=es&type=all&page=1… | 200 | query: lang, type, page |
| 158 | GET | /api/mangas?order=views_today&per_page=12… | 200 | query: order, per_page, lang |
| 159 | GET | /api/mangas?order=views_week&per_page=12&… | 200 | query: order, per_page, lang |
| 160 | GET | /api/mangas?order=views_month&per_page=12… | 200 | query: order, per_page, lang |
| 161 | GET | /api/mangas?order=new&per_page=12&lang=es… | 200 | query: order, per_page, lang |
| 162 | GET | /api/groups | 200 | — |
| 163 | GET | /api/comments/highlights?tab=top&limit=6&lang=es… | 200 | query: tab, limit, lang |

## Autenticación detectada

- No se detectaron credenciales en el tráfico capturado.

## Notas

- Los valores observados (query, segmentos de ruta y cuerpo) van como **valores por defecto** de cada función: sobrescríbelos al llamar (p. ej. `get_v1_products(limit="10")`).
- Los endpoints con estado **204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204** responden sin cuerpo: la función devuelve `None`/`null` sin intentar leer la respuesta.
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
  getMangasCaidaOscura,
  getCaidaOscura18Reactions,
  getApiMangas,
  getCaidaOscura18ListStats,
  getCaidaOscura18ReadChapters,
  getCaidaOscura18Reviews,
  getApiRanking,
  postApiViews,
  getChaptersLatest,
  getApiMangas2,
  getApiMangas3,
  getApiMangas4,
  getApiMangas5,
  getApiGroups,
  getCommentsHighlights,
  getMangasRosasYChampana,
  getRosasYChampanaReactions,
  getApiMangas6,
  getRosasYChampanaListStats,
  getRosasYChampanaReadChapters,
  getRosasYChampanaReviews,
  getApiRanking2,
  postApiViews2,
  getChaptersRosasYChampanaCapitulo,
  postApiViews3,
  getMangasRosasYChampana2,
  getRosasYChampanaReactions2,
  getApiMangas7,
  getRosasYChampanaListStats2,
  getRosasYChampanaReadChapters2,
  getRosasYChampanaReviews2,
  getApiRanking3,
  postApiViews4,
  getChaptersLatest2,
  getApiMangas8,
  getApiMangas9,
  getApiMangas10,
  getApiMangas11,
  getApiGroups2,
  getCommentsHighlights2,
  getMangasMeteloEnLaCestaSinCensura,
  getMeteloEnLaCestaSinCensuraReactions,
  getMeteloEnLaCestaSinCensuraListStats,
  getMeteloEnLaCestaSinCensuraReadChapters,
  getMeteloEnLaCestaSinCensuraReviews,
  getApiRanking4,
  postApiViews5,
  getChaptersMeteloEnLaCestaSinCensuraChapter1CWSJ,
  postApiViews6,
  getMangasMeteloEnLaCestaSinCensura2,
  getMeteloEnLaCestaSinCensuraReactions2,
  getMeteloEnLaCestaSinCensuraListStats2,
  getMeteloEnLaCestaSinCensuraReadChapters2,
  getMeteloEnLaCestaSinCensuraReviews2,
  getApiRanking5,
  postApiViews7,
  getChaptersLatest3,
  getApiMangas12,
  getApiMangas13,
  getApiMangas14,
  getApiMangas15,
  getApiGroups3,
  getCommentsHighlights3,
  getApiRanking6,
  getRankingUploaders,
  getChaptersLatest4,
  getApiMangas16,
  getApiMangas17,
  getApiMangas18,
  getApiMangas19,
  getApiGroups4,
  getCommentsHighlights4,
  getMangasHighSchoolBoy,
  getHighSchoolBoyReactions,
  getApiMangas20,
  getHighSchoolBoyListStats,
  getHighSchoolBoyReadChapters,
  getHighSchoolBoyReviews,
  getApiRanking7,
  postApiViews8,
  getChaptersLatest5,
  getApiMangas21,
  getApiMangas22,
  getApiMangas23,
  getApiMangas24,
  getApiGroups5,
  getCommentsHighlights5,
  getMangasEsfuerzoDeLosProfesores,
  getEsfuerzoDeLosProfesoresReactions,
  getEsfuerzoDeLosProfesoresListStats,
  getEsfuerzoDeLosProfesoresReadChapters,
  getEsfuerzoDeLosProfesoresReviews,
  getApiRanking8,
  postApiViews9,
  getChaptersEsfuerzoDeLosProfesoresCapitulo,
  postApiViews10,
  getEsfuerzoDeLosProfesoresCapitulo1Comments,
  getMangasEsfuerzoDeLosProfesores2,
  getEsfuerzoDeLosProfesoresReactions2,
  getEsfuerzoDeLosProfesoresListStats2,
  getEsfuerzoDeLosProfesoresReadChapters2,
  getEsfuerzoDeLosProfesoresReviews2,
  getApiRanking9,
  postApiViews11,
  getChaptersLatest6,
  getApiMangas25,
  getApiMangas26,
  getApiMangas27,
  getApiMangas28,
  getApiGroups6,
  getCommentsHighlights6,
  getMangasSienteMiBeneficioSinCensura,
  getSienteMiBeneficioSinCensuraReactions,
  getApiMangas29,
  getSienteMiBeneficioSinCensuraListStats,
  getSienteMiBeneficioSinCensuraReadChapters,
  getSienteMiBeneficioSinCensuraReviews,
  getApiRanking10,
  postApiViews12,
  getChaptersSienteMiBeneficioSinCensuraCapitulo,
  postApiViews13,
  getMangasSienteMiBeneficioSinCensura2,
  getSienteMiBeneficioSinCensuraReactions2,
  getApiMangas30,
  getSienteMiBeneficioSinCensuraListStats2,
  getSienteMiBeneficioSinCensuraReadChapters2,
  getSienteMiBeneficioSinCensuraReviews2,
  getApiRanking11,
  postApiViews14,
  getChaptersLatest7,
  getApiMangas31,
  getApiMangas32,
  getApiMangas33,
  getApiMangas34,
  getApiGroups7,
  getCommentsHighlights7,
  getApiMangas35,
  getApiSearch,
  getMangasBestiasQueCruzanLaLinea,
  getBestiasQueCruzanLaLineaReactions,
  getApiMangas36,
  getBestiasQueCruzanLaLineaListStats,
  getBestiasQueCruzanLaLineaReadChapters,
  getBestiasQueCruzanLaLineaReviews,
  getApiRanking12,
  postApiViews15,
  getChaptersBestiasQueCruzanLaLineaCapitulo,
  postApiViews16,
  getMangasBestiasQueCruzanLaLinea2,
  getBestiasQueCruzanLaLineaReactions2,
  getApiMangas37,
  getBestiasQueCruzanLaLineaListStats2,
  getBestiasQueCruzanLaLineaReadChapters2,
  getBestiasQueCruzanLaLineaReviews2,
  getApiRanking13,
  postApiViews17,
  getChaptersLatest8,
  getApiMangas38,
  getApiMangas39,
  getApiMangas40,
  getApiMangas41,
  getApiGroups8,
  getCommentsHighlights8,
} from "./api_client.js";

async function main(): Promise<void> {
  const endpoints: Array<[string, () => Promise<unknown>]> = [
  ["GET /api/mangas/caida-oscura-18", () => getMangasCaidaOscura({ mangas: "caida-oscura-18" })],
  ["GET /api/mangas/caida-oscura-18/reactions", () => getCaidaOscura18Reactions({ mangas: "caida-oscura-18" })],
  ["GET /api/mangas", () => getApiMangas({ genre: "18", perPage: "14", lang: "es" })],
  ["GET /api/mangas/caida-oscura-18/list-stats", () => getCaidaOscura18ListStats({ mangas: "caida-oscura-18", caidaOscura18: "list-stats" })],
  ["GET /api/mangas/caida-oscura-18/read-chapters", () => getCaidaOscura18ReadChapters({ mangas: "caida-oscura-18", caidaOscura18: "read-chapters" })],
  ["GET /api/mangas/caida-oscura-18/reviews", () => getCaidaOscura18Reviews({ mangas: "caida-oscura-18" })],
  ["GET /api/ranking", () => getApiRanking()],
  ["POST /api/views", () => postApiViews({ type: "manga", slug: "caida-oscura-18" })],
  ["GET /api/chapters/latest", () => getChaptersLatest({ lang: "es", type: "all", page: "1" })],
  ["GET /api/mangas", () => getApiMangas2({ order: "views_today", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas3({ order: "views_week", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas4({ order: "views_month", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas5({ order: "new", perPage: "12", lang: "es" })],
  ["GET /api/groups", () => getApiGroups()],
  ["GET /api/comments/highlights", () => getCommentsHighlights({ tab: "top", limit: "6", lang: "es" })],
  ["GET /api/mangas/rosas-y-champana", () => getMangasRosasYChampana({ mangas: "rosas-y-champana" })],
  ["GET /api/mangas/rosas-y-champana/reactions", () => getRosasYChampanaReactions({ mangas: "rosas-y-champana" })],
  ["GET /api/mangas", () => getApiMangas6({ genre: "drama", perPage: "14", lang: "es" })],
  ["GET /api/mangas/rosas-y-champana/list-stats", () => getRosasYChampanaListStats({ mangas: "rosas-y-champana", rosasYChampana: "list-stats" })],
  ["GET /api/mangas/rosas-y-champana/read-chapters", () => getRosasYChampanaReadChapters({ mangas: "rosas-y-champana", rosasYChampana: "read-chapters" })],
  ["GET /api/mangas/rosas-y-champana/reviews", () => getRosasYChampanaReviews({ mangas: "rosas-y-champana" })],
  ["GET /api/ranking", () => getApiRanking2()],
  ["POST /api/views", () => postApiViews2({ type: "manga", slug: "rosas-y-champana" })],
  ["GET /api/chapters/rosas-y-champana-capitulo-1", () => getChaptersRosasYChampanaCapitulo({ chapters: "rosas-y-champana-capitulo-1" })],
  ["POST /api/views", () => postApiViews3({ type: "chapter", slug: "rosas-y-champana-capitulo-1" })],
  ["GET /api/mangas/rosas-y-champana", () => getMangasRosasYChampana2({ mangas: "rosas-y-champana" })],
  ["GET /api/mangas/rosas-y-champana/reactions", () => getRosasYChampanaReactions2({ mangas: "rosas-y-champana" })],
  ["GET /api/mangas", () => getApiMangas7({ genre: "drama", perPage: "14", lang: "es" })],
  ["GET /api/mangas/rosas-y-champana/list-stats", () => getRosasYChampanaListStats2({ mangas: "rosas-y-champana", rosasYChampana: "list-stats" })],
  ["GET /api/mangas/rosas-y-champana/read-chapters", () => getRosasYChampanaReadChapters2({ mangas: "rosas-y-champana", rosasYChampana: "read-chapters" })],
  ["GET /api/mangas/rosas-y-champana/reviews", () => getRosasYChampanaReviews2({ mangas: "rosas-y-champana" })],
  ["GET /api/ranking", () => getApiRanking3()],
  ["POST /api/views", () => postApiViews4({ type: "manga", slug: "rosas-y-champana" })],
  ["GET /api/chapters/latest", () => getChaptersLatest2({ lang: "es", type: "all", page: "1" })],
  ["GET /api/mangas", () => getApiMangas8({ order: "views_today", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas9({ order: "views_week", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas10({ order: "views_month", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas11({ order: "new", perPage: "12", lang: "es" })],
  ["GET /api/groups", () => getApiGroups2()],
  ["GET /api/comments/highlights", () => getCommentsHighlights2({ tab: "top", limit: "6", lang: "es" })],
  ["GET /api/mangas/metelo-en-la-cesta-sin-censura", () => getMangasMeteloEnLaCestaSinCensura({ mangas: "metelo-en-la-cesta-sin-censura" })],
  ["GET /api/mangas/metelo-en-la-cesta-sin-censura/reactions", () => getMeteloEnLaCestaSinCensuraReactions({ mangas: "metelo-en-la-cesta-sin-censura" })],
  ["GET /api/mangas/metelo-en-la-cesta-sin-censura/list-stats", () => getMeteloEnLaCestaSinCensuraListStats({ mangas: "metelo-en-la-cesta-sin-censura", meteloEnLaCestaSinCensura: "list-stats" })],
  ["GET /api/mangas/metelo-en-la-cesta-sin-censura/read-chapters", () => getMeteloEnLaCestaSinCensuraReadChapters({ mangas: "metelo-en-la-cesta-sin-censura", meteloEnLaCestaSinCensura: "read-chapters" })],
  ["GET /api/mangas/metelo-en-la-cesta-sin-censura/reviews", () => getMeteloEnLaCestaSinCensuraReviews({ mangas: "metelo-en-la-cesta-sin-censura" })],
  ["GET /api/ranking", () => getApiRanking4()],
  ["POST /api/views", () => postApiViews5({ type: "manga", slug: "metelo-en-la-cesta-sin-censura" })],
  ["GET /api/chapters/metelo-en-la-cesta-sin-censura-chapter-1-cWSJ", () => getChaptersMeteloEnLaCestaSinCensuraChapter1CWSJ({ chapters: "metelo-en-la-cesta-sin-censura-chapter-1-cWSJ" })],
  ["POST /api/views", () => postApiViews6({ type: "chapter", slug: "metelo-en-la-cesta-sin-censura-chapter-1-cWSJ" })],
  ["GET /api/mangas/metelo-en-la-cesta-sin-censura", () => getMangasMeteloEnLaCestaSinCensura2({ mangas: "metelo-en-la-cesta-sin-censura" })],
  ["GET /api/mangas/metelo-en-la-cesta-sin-censura/reactions", () => getMeteloEnLaCestaSinCensuraReactions2({ mangas: "metelo-en-la-cesta-sin-censura" })],
  ["GET /api/mangas/metelo-en-la-cesta-sin-censura/list-stats", () => getMeteloEnLaCestaSinCensuraListStats2({ mangas: "metelo-en-la-cesta-sin-censura", meteloEnLaCestaSinCensura: "list-stats" })],
  ["GET /api/mangas/metelo-en-la-cesta-sin-censura/read-chapters", () => getMeteloEnLaCestaSinCensuraReadChapters2({ mangas: "metelo-en-la-cesta-sin-censura", meteloEnLaCestaSinCensura: "read-chapters" })],
  ["GET /api/mangas/metelo-en-la-cesta-sin-censura/reviews", () => getMeteloEnLaCestaSinCensuraReviews2({ mangas: "metelo-en-la-cesta-sin-censura" })],
  ["GET /api/ranking", () => getApiRanking5()],
  ["POST /api/views", () => postApiViews7({ type: "manga", slug: "metelo-en-la-cesta-sin-censura" })],
  ["GET /api/chapters/latest", () => getChaptersLatest3({ lang: "es", type: "all", page: "1" })],
  ["GET /api/mangas", () => getApiMangas12({ order: "views_today", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas13({ order: "views_week", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas14({ order: "views_month", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas15({ order: "new", perPage: "12", lang: "es" })],
  ["GET /api/groups", () => getApiGroups3()],
  ["GET /api/comments/highlights", () => getCommentsHighlights3({ tab: "top", limit: "6", lang: "es" })],
  ["GET /api/ranking", () => getApiRanking6()],
  ["GET /api/ranking/uploaders", () => getRankingUploaders()],
  ["GET /api/chapters/latest", () => getChaptersLatest4({ lang: "es", type: "all", page: "1" })],
  ["GET /api/mangas", () => getApiMangas16({ order: "views_today", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas17({ order: "views_week", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas18({ order: "views_month", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas19({ order: "new", perPage: "12", lang: "es" })],
  ["GET /api/groups", () => getApiGroups4()],
  ["GET /api/comments/highlights", () => getCommentsHighlights4({ tab: "top", limit: "6", lang: "es" })],
  ["GET /api/mangas/high-school-boy", () => getMangasHighSchoolBoy({ mangas: "high-school-boy" })],
  ["GET /api/mangas/high-school-boy/reactions", () => getHighSchoolBoyReactions({ mangas: "high-school-boy" })],
  ["GET /api/mangas", () => getApiMangas20({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/high-school-boy/list-stats", () => getHighSchoolBoyListStats({ mangas: "high-school-boy", highSchoolBoy: "list-stats" })],
  ["GET /api/mangas/high-school-boy/read-chapters", () => getHighSchoolBoyReadChapters({ mangas: "high-school-boy", highSchoolBoy: "read-chapters" })],
  ["GET /api/mangas/high-school-boy/reviews", () => getHighSchoolBoyReviews({ mangas: "high-school-boy" })],
  ["GET /api/ranking", () => getApiRanking7()],
  ["POST /api/views", () => postApiViews8({ type: "manga", slug: "high-school-boy" })],
  ["GET /api/chapters/latest", () => getChaptersLatest5({ lang: "es", type: "all", page: "1" })],
  ["GET /api/mangas", () => getApiMangas21({ order: "views_today", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas22({ order: "views_week", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas23({ order: "views_month", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas24({ order: "new", perPage: "12", lang: "es" })],
  ["GET /api/groups", () => getApiGroups5()],
  ["GET /api/comments/highlights", () => getCommentsHighlights5({ tab: "top", limit: "6", lang: "es" })],
  ["GET /api/mangas/esfuerzo-de-los-profesores", () => getMangasEsfuerzoDeLosProfesores({ mangas: "esfuerzo-de-los-profesores" })],
  ["GET /api/mangas/esfuerzo-de-los-profesores/reactions", () => getEsfuerzoDeLosProfesoresReactions({ mangas: "esfuerzo-de-los-profesores" })],
  ["GET /api/mangas/esfuerzo-de-los-profesores/list-stats", () => getEsfuerzoDeLosProfesoresListStats({ mangas: "esfuerzo-de-los-profesores", esfuerzoDeLosProfesores: "list-stats" })],
  ["GET /api/mangas/esfuerzo-de-los-profesores/read-chapters", () => getEsfuerzoDeLosProfesoresReadChapters({ mangas: "esfuerzo-de-los-profesores", esfuerzoDeLosProfesores: "read-chapters" })],
  ["GET /api/mangas/esfuerzo-de-los-profesores/reviews", () => getEsfuerzoDeLosProfesoresReviews({ mangas: "esfuerzo-de-los-profesores" })],
  ["GET /api/ranking", () => getApiRanking8()],
  ["POST /api/views", () => postApiViews9({ type: "manga", slug: "esfuerzo-de-los-profesores" })],
  ["GET /api/chapters/esfuerzo-de-los-profesores-capitulo-1", () => getChaptersEsfuerzoDeLosProfesoresCapitulo({ chapters: "esfuerzo-de-los-profesores-capitulo-1" })],
  ["POST /api/views", () => postApiViews10({ type: "chapter", slug: "esfuerzo-de-los-profesores-capitulo-1" })],
  ["GET /api/chapters/esfuerzo-de-los-profesores-capitulo-1/comments", () => getEsfuerzoDeLosProfesoresCapitulo1Comments({ chapters: "esfuerzo-de-los-profesores-capitulo-1" })],
  ["GET /api/mangas/esfuerzo-de-los-profesores", () => getMangasEsfuerzoDeLosProfesores2({ mangas: "esfuerzo-de-los-profesores" })],
  ["GET /api/mangas/esfuerzo-de-los-profesores/reactions", () => getEsfuerzoDeLosProfesoresReactions2({ mangas: "esfuerzo-de-los-profesores" })],
  ["GET /api/mangas/esfuerzo-de-los-profesores/list-stats", () => getEsfuerzoDeLosProfesoresListStats2({ mangas: "esfuerzo-de-los-profesores", esfuerzoDeLosProfesores: "list-stats" })],
  ["GET /api/mangas/esfuerzo-de-los-profesores/read-chapters", () => getEsfuerzoDeLosProfesoresReadChapters2({ mangas: "esfuerzo-de-los-profesores", esfuerzoDeLosProfesores: "read-chapters" })],
  ["GET /api/mangas/esfuerzo-de-los-profesores/reviews", () => getEsfuerzoDeLosProfesoresReviews2({ mangas: "esfuerzo-de-los-profesores" })],
  ["GET /api/ranking", () => getApiRanking9()],
  ["POST /api/views", () => postApiViews11({ type: "manga", slug: "esfuerzo-de-los-profesores" })],
  ["GET /api/chapters/latest", () => getChaptersLatest6({ lang: "es", type: "all", page: "1" })],
  ["GET /api/mangas", () => getApiMangas25({ order: "views_today", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas26({ order: "views_week", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas27({ order: "views_month", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas28({ order: "new", perPage: "12", lang: "es" })],
  ["GET /api/groups", () => getApiGroups6()],
  ["GET /api/comments/highlights", () => getCommentsHighlights6({ tab: "top", limit: "6", lang: "es" })],
  ["GET /api/mangas/siente-mi-beneficio-sin-censura", () => getMangasSienteMiBeneficioSinCensura({ mangas: "siente-mi-beneficio-sin-censura" })],
  ["GET /api/mangas/siente-mi-beneficio-sin-censura/reactions", () => getSienteMiBeneficioSinCensuraReactions({ mangas: "siente-mi-beneficio-sin-censura" })],
  ["GET /api/mangas", () => getApiMangas29({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/siente-mi-beneficio-sin-censura/list-stats", () => getSienteMiBeneficioSinCensuraListStats({ mangas: "siente-mi-beneficio-sin-censura", sienteMiBeneficioSinCensura: "list-stats" })],
  ["GET /api/mangas/siente-mi-beneficio-sin-censura/read-chapters", () => getSienteMiBeneficioSinCensuraReadChapters({ mangas: "siente-mi-beneficio-sin-censura", sienteMiBeneficioSinCensura: "read-chapters" })],
  ["GET /api/mangas/siente-mi-beneficio-sin-censura/reviews", () => getSienteMiBeneficioSinCensuraReviews({ mangas: "siente-mi-beneficio-sin-censura" })],
  ["GET /api/ranking", () => getApiRanking10()],
  ["POST /api/views", () => postApiViews12({ type: "manga", slug: "siente-mi-beneficio-sin-censura" })],
  ["GET /api/chapters/siente-mi-beneficio-sin-censura-capitulo-1", () => getChaptersSienteMiBeneficioSinCensuraCapitulo({ chapters: "siente-mi-beneficio-sin-censura-capitulo-1" })],
  ["POST /api/views", () => postApiViews13({ type: "chapter", slug: "siente-mi-beneficio-sin-censura-capitulo-1" })],
  ["GET /api/mangas/siente-mi-beneficio-sin-censura", () => getMangasSienteMiBeneficioSinCensura2({ mangas: "siente-mi-beneficio-sin-censura" })],
  ["GET /api/mangas/siente-mi-beneficio-sin-censura/reactions", () => getSienteMiBeneficioSinCensuraReactions2({ mangas: "siente-mi-beneficio-sin-censura" })],
  ["GET /api/mangas", () => getApiMangas30({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/siente-mi-beneficio-sin-censura/list-stats", () => getSienteMiBeneficioSinCensuraListStats2({ mangas: "siente-mi-beneficio-sin-censura", sienteMiBeneficioSinCensura: "list-stats" })],
  ["GET /api/mangas/siente-mi-beneficio-sin-censura/read-chapters", () => getSienteMiBeneficioSinCensuraReadChapters2({ mangas: "siente-mi-beneficio-sin-censura", sienteMiBeneficioSinCensura: "read-chapters" })],
  ["GET /api/mangas/siente-mi-beneficio-sin-censura/reviews", () => getSienteMiBeneficioSinCensuraReviews2({ mangas: "siente-mi-beneficio-sin-censura" })],
  ["GET /api/ranking", () => getApiRanking11()],
  ["POST /api/views", () => postApiViews14({ type: "manga", slug: "siente-mi-beneficio-sin-censura" })],
  ["GET /api/chapters/latest", () => getChaptersLatest7({ lang: "es", type: "all", page: "1" })],
  ["GET /api/mangas", () => getApiMangas31({ order: "views_today", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas32({ order: "views_week", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas33({ order: "views_month", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas34({ order: "new", perPage: "12", lang: "es" })],
  ["GET /api/groups", () => getApiGroups7()],
  ["GET /api/comments/highlights", () => getCommentsHighlights7({ tab: "top", limit: "6", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas35({ order: "views", perPage: "6", lang: "es" })],
  ["GET /api/search", () => getApiSearch({ lang: "es", q: "Bestias" })],
  ["GET /api/mangas/bestias-que-cruzan-la-linea", () => getMangasBestiasQueCruzanLaLinea({ mangas: "bestias-que-cruzan-la-linea" })],
  ["GET /api/mangas/bestias-que-cruzan-la-linea/reactions", () => getBestiasQueCruzanLaLineaReactions({ mangas: "bestias-que-cruzan-la-linea" })],
  ["GET /api/mangas", () => getApiMangas36({ genre: "drama", perPage: "14", lang: "es" })],
  ["GET /api/mangas/bestias-que-cruzan-la-linea/list-stats", () => getBestiasQueCruzanLaLineaListStats({ mangas: "bestias-que-cruzan-la-linea", bestiasQueCruzanLaLinea: "list-stats" })],
  ["GET /api/mangas/bestias-que-cruzan-la-linea/read-chapters", () => getBestiasQueCruzanLaLineaReadChapters({ mangas: "bestias-que-cruzan-la-linea", bestiasQueCruzanLaLinea: "read-chapters" })],
  ["GET /api/mangas/bestias-que-cruzan-la-linea/reviews", () => getBestiasQueCruzanLaLineaReviews({ mangas: "bestias-que-cruzan-la-linea" })],
  ["GET /api/ranking", () => getApiRanking12()],
  ["POST /api/views", () => postApiViews15({ type: "manga", slug: "bestias-que-cruzan-la-linea" })],
  ["GET /api/chapters/bestias-que-cruzan-la-linea-capitulo-1", () => getChaptersBestiasQueCruzanLaLineaCapitulo({ chapters: "bestias-que-cruzan-la-linea-capitulo-1" })],
  ["POST /api/views", () => postApiViews16({ type: "chapter", slug: "bestias-que-cruzan-la-linea-capitulo-1" })],
  ["GET /api/mangas/bestias-que-cruzan-la-linea", () => getMangasBestiasQueCruzanLaLinea2({ mangas: "bestias-que-cruzan-la-linea" })],
  ["GET /api/mangas/bestias-que-cruzan-la-linea/reactions", () => getBestiasQueCruzanLaLineaReactions2({ mangas: "bestias-que-cruzan-la-linea" })],
  ["GET /api/mangas", () => getApiMangas37({ genre: "drama", perPage: "14", lang: "es" })],
  ["GET /api/mangas/bestias-que-cruzan-la-linea/list-stats", () => getBestiasQueCruzanLaLineaListStats2({ mangas: "bestias-que-cruzan-la-linea", bestiasQueCruzanLaLinea: "list-stats" })],
  ["GET /api/mangas/bestias-que-cruzan-la-linea/read-chapters", () => getBestiasQueCruzanLaLineaReadChapters2({ mangas: "bestias-que-cruzan-la-linea", bestiasQueCruzanLaLinea: "read-chapters" })],
  ["GET /api/mangas/bestias-que-cruzan-la-linea/reviews", () => getBestiasQueCruzanLaLineaReviews2({ mangas: "bestias-que-cruzan-la-linea" })],
  ["GET /api/ranking", () => getApiRanking13()],
  ["POST /api/views", () => postApiViews17({ type: "manga", slug: "bestias-que-cruzan-la-linea" })],
  ["GET /api/chapters/latest", () => getChaptersLatest8({ lang: "es", type: "all", page: "1" })],
  ["GET /api/mangas", () => getApiMangas38({ order: "views_today", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas39({ order: "views_week", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas40({ order: "views_month", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas41({ order: "new", perPage: "12", lang: "es" })],
  ["GET /api/groups", () => getApiGroups8()],
  ["GET /api/comments/highlights", () => getCommentsHighlights8({ tab: "top", limit: "6", lang: "es" })],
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
 * Endpoints: 163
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
/** Forma observada de la respuesta de GET /api/mangas/caida-oscura-18. */
const SHAPE_GetMangasCaidaOscuraResponse: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","score":"number","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/caida-oscura-18 (null observado → unknown). */
export interface GetMangasCaidaOscuraResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/caida-oscura-18/reactions. */
const SHAPE_GetCaidaOscura18ReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/caida-oscura-18/reactions (null observado → unknown). */
export interface GetCaidaOscura18ReactionsResponse {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangasResponse: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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

/** Forma observada de la respuesta de GET /api/mangas/caida-oscura-18/list-stats. */
const SHAPE_GetCaidaOscura18ListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/caida-oscura-18/list-stats (null observado → unknown). */
export interface GetCaidaOscura18ListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/caida-oscura-18/read-chapters. */
const SHAPE_GetCaidaOscura18ReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/caida-oscura-18/read-chapters (null observado → unknown). */
export interface GetCaidaOscura18ReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/caida-oscura-18/reviews. */
const SHAPE_GetCaidaOscura18ReviewsResponse: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/caida-oscura-18/reviews (null observado → unknown). */
export interface GetCaidaOscura18ReviewsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas3Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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
const SHAPE_GetApiMangas4Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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

/** Forma observada de la respuesta de GET /api/mangas/rosas-y-champana. */
const SHAPE_GetMangasRosasYChampanaResponse: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","score":"number","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/rosas-y-champana (null observado → unknown). */
export interface GetMangasRosasYChampanaResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/rosas-y-champana/reactions. */
const SHAPE_GetRosasYChampanaReactionsResponse: Shape = {"reactions":{"r1":"number","r3":"number","r4":"number"}};

/** Respuesta observada de GET /api/mangas/rosas-y-champana/reactions (null observado → unknown). */
export interface GetRosasYChampanaReactionsResponse {
    "reactions": {
    "r1": number;
    "r3": number;
    "r4": number;
  };
    "my": unknown[];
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

/** Forma observada de la respuesta de GET /api/mangas/rosas-y-champana/list-stats. */
const SHAPE_GetRosasYChampanaListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/rosas-y-champana/list-stats (null observado → unknown). */
export interface GetRosasYChampanaListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/rosas-y-champana/read-chapters. */
const SHAPE_GetRosasYChampanaReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/rosas-y-champana/read-chapters (null observado → unknown). */
export interface GetRosasYChampanaReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/rosas-y-champana/reviews. */
const SHAPE_GetRosasYChampanaReviewsResponse: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/rosas-y-champana/reviews (null observado → unknown). */
export interface GetRosasYChampanaReviewsResponse {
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

/** Forma observada de la respuesta de GET /api/chapters/rosas-y-champana-capitulo-1. */
const SHAPE_GetChaptersRosasYChampanaCapituloResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/rosas-y-champana-capitulo-1 (null observado → unknown). */
export interface GetChaptersRosasYChampanaCapituloResponse {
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
    "download_url": unknown;
  };

/** Forma observada de la respuesta de GET /api/mangas/rosas-y-champana. */
const SHAPE_GetMangasRosasYChampana2Response: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","score":"number","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/rosas-y-champana (null observado → unknown). */
export interface GetMangasRosasYChampana2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/rosas-y-champana/reactions. */
const SHAPE_GetRosasYChampanaReactions2Response: Shape = {"reactions":{"r1":"number","r3":"number","r4":"number"}};

/** Respuesta observada de GET /api/mangas/rosas-y-champana/reactions (null observado → unknown). */
export interface GetRosasYChampanaReactions2Response {
    "reactions": {
    "r1": number;
    "r3": number;
    "r4": number;
  };
    "my": unknown[];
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

/** Forma observada de la respuesta de GET /api/mangas/rosas-y-champana/list-stats. */
const SHAPE_GetRosasYChampanaListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/rosas-y-champana/list-stats (null observado → unknown). */
export interface GetRosasYChampanaListStats2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/rosas-y-champana/read-chapters. */
const SHAPE_GetRosasYChampanaReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/rosas-y-champana/read-chapters (null observado → unknown). */
export interface GetRosasYChampanaReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/rosas-y-champana/reviews. */
const SHAPE_GetRosasYChampanaReviews2Response: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/rosas-y-champana/reviews (null observado → unknown). */
export interface GetRosasYChampanaReviews2Response {
    "count": number;
    "average": number;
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
const SHAPE_GetChaptersLatest2Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","demography":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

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

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas9Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas9Response {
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
const SHAPE_GetApiMangas10Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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
const SHAPE_GetApiMangas11Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas11Response {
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
const SHAPE_GetCommentsHighlights2Response: Shape = {"tab":"string","data":{"__array":{"id":"number","body":"string","author":"string","author_id":"number","author_avatar":"string","author_level":"number","author_vip":"boolean","reactions":"number","emojis":{"❤️":"number","👍":"number"},"replies":"number","has_image":"boolean","has_gif":"boolean","created_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string"},"chapter":{"number":"string","slug":"string"}}}};

/** Respuesta observada de GET /api/comments/highlights (null observado → unknown). */
export interface GetCommentsHighlights2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/metelo-en-la-cesta-sin-censura. */
const SHAPE_GetMangasMeteloEnLaCestaSinCensuraResponse: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/metelo-en-la-cesta-sin-censura (null observado → unknown). */
export interface GetMangasMeteloEnLaCestaSinCensuraResponse {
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
    "genres": unknown[];
    "available_langs": {
    "slug": string;
    "name": string;
    "code": string;
    "flag": string;
    "color": string;
    "flag_url": string;
  }[];
    "chapters": ({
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
  } | {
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
    "translator_credit": unknown;
    "submitted_by": unknown;
  })[];
  };
  };

/** Forma observada de la respuesta de GET /api/mangas/metelo-en-la-cesta-sin-censura/reactions. */
const SHAPE_GetMeteloEnLaCestaSinCensuraReactionsResponse: Shape = {"reactions":{"r0":"number"}};

/** Respuesta observada de GET /api/mangas/metelo-en-la-cesta-sin-censura/reactions (null observado → unknown). */
export interface GetMeteloEnLaCestaSinCensuraReactionsResponse {
    "reactions": {
    "r0": number;
  };
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/metelo-en-la-cesta-sin-censura/list-stats. */
const SHAPE_GetMeteloEnLaCestaSinCensuraListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/metelo-en-la-cesta-sin-censura/list-stats (null observado → unknown). */
export interface GetMeteloEnLaCestaSinCensuraListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/metelo-en-la-cesta-sin-censura/read-chapters. */
const SHAPE_GetMeteloEnLaCestaSinCensuraReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/metelo-en-la-cesta-sin-censura/read-chapters (null observado → unknown). */
export interface GetMeteloEnLaCestaSinCensuraReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/metelo-en-la-cesta-sin-censura/reviews. */
const SHAPE_GetMeteloEnLaCestaSinCensuraReviewsResponse: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/metelo-en-la-cesta-sin-censura/reviews (null observado → unknown). */
export interface GetMeteloEnLaCestaSinCensuraReviewsResponse {
    "count": number;
    "average": number;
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

/** Forma observada de la respuesta de GET /api/chapters/metelo-en-la-cesta-sin-censura-chapter-1-cWSJ. */
const SHAPE_GetChaptersMeteloEnLaCestaSinCensuraChapter1CWSJResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","group_credit":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number"}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/metelo-en-la-cesta-sin-censura-chapter-1-cWSJ (null observado → unknown). */
export interface GetChaptersMeteloEnLaCestaSinCensuraChapter1CWSJResponse {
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
    "group_credit": string;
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
    "genres": unknown[];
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

/** Forma observada de la respuesta de GET /api/mangas/metelo-en-la-cesta-sin-censura. */
const SHAPE_GetMangasMeteloEnLaCestaSinCensura2Response: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/metelo-en-la-cesta-sin-censura (null observado → unknown). */
export interface GetMangasMeteloEnLaCestaSinCensura2Response {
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
    "genres": unknown[];
    "available_langs": {
    "slug": string;
    "name": string;
    "code": string;
    "flag": string;
    "color": string;
    "flag_url": string;
  }[];
    "chapters": ({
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
  } | {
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
    "translator_credit": unknown;
    "submitted_by": unknown;
  })[];
  };
  };

/** Forma observada de la respuesta de GET /api/mangas/metelo-en-la-cesta-sin-censura/reactions. */
const SHAPE_GetMeteloEnLaCestaSinCensuraReactions2Response: Shape = {"reactions":{"r0":"number"}};

/** Respuesta observada de GET /api/mangas/metelo-en-la-cesta-sin-censura/reactions (null observado → unknown). */
export interface GetMeteloEnLaCestaSinCensuraReactions2Response {
    "reactions": {
    "r0": number;
  };
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/metelo-en-la-cesta-sin-censura/list-stats. */
const SHAPE_GetMeteloEnLaCestaSinCensuraListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/metelo-en-la-cesta-sin-censura/list-stats (null observado → unknown). */
export interface GetMeteloEnLaCestaSinCensuraListStats2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/metelo-en-la-cesta-sin-censura/read-chapters. */
const SHAPE_GetMeteloEnLaCestaSinCensuraReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/metelo-en-la-cesta-sin-censura/read-chapters (null observado → unknown). */
export interface GetMeteloEnLaCestaSinCensuraReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/metelo-en-la-cesta-sin-censura/reviews. */
const SHAPE_GetMeteloEnLaCestaSinCensuraReviews2Response: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/metelo-en-la-cesta-sin-censura/reviews (null observado → unknown). */
export interface GetMeteloEnLaCestaSinCensuraReviews2Response {
    "count": number;
    "average": number;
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

/** Forma observada de la respuesta de GET /api/chapters/latest. */
const SHAPE_GetChaptersLatest3Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","demography":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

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

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas12Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas12Response {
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

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas13Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas13Response {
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
const SHAPE_GetApiMangas14Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas14Response {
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
const SHAPE_GetApiMangas15Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas15Response {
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
const SHAPE_GetApiGroups3Response: Shape = {"data":{"__array":{"slug":"string","name":"string","description":"string","logo":"string","banner":"string","leader_id":"number","member_count":"number"}}};

/** Respuesta observada de GET /api/groups (null observado → unknown). */
export interface GetApiGroups3Response {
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
const SHAPE_GetCommentsHighlights3Response: Shape = {"tab":"string","data":{"__array":{"id":"number","body":"string","author":"string","author_id":"number","author_avatar":"string","author_level":"number","author_vip":"boolean","reactions":"number","emojis":{"❤️":"number","👍":"number"},"replies":"number","has_image":"boolean","has_gif":"boolean","created_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string"},"chapter":{"number":"string","slug":"string"}}}};

/** Respuesta observada de GET /api/comments/highlights (null observado → unknown). */
export interface GetCommentsHighlights3Response {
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

/** Forma observada de la respuesta de GET /api/ranking/uploaders. */
const SHAPE_GetRankingUploadersResponse: Shape = {"users":{"__array":{"id":"number","name":"string","avatar":"string","mangas_count":"number","chapters_count":"number","total":"number","vip":{"active":"boolean"}}},"groups":{"__array":{"name":"string","chapters_count":"number"}}};

/** Respuesta observada de GET /api/ranking/uploaders (null observado → unknown). */
export interface GetRankingUploadersResponse {
    "users": {
    "id": number;
    "name": string;
    "avatar": string;
    "mangas_count": number;
    "chapters_count": number;
    "total": number;
    "vip": {
    "active": boolean;
    "color": unknown;
    "effect": unknown;
    "frame": unknown;
  };
  }[];
    "groups": {
    "name": string;
    "chapters_count": number;
  }[];
  };

/** Forma observada de la respuesta de GET /api/chapters/latest. */
const SHAPE_GetChaptersLatest4Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","demography":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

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

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas16Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas16Response {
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

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas17Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas17Response {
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
const SHAPE_GetApiMangas18Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas18Response {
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
const SHAPE_GetApiMangas19Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas19Response {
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
const SHAPE_GetApiGroups4Response: Shape = {"data":{"__array":{"slug":"string","name":"string","description":"string","logo":"string","banner":"string","leader_id":"number","member_count":"number"}}};

/** Respuesta observada de GET /api/groups (null observado → unknown). */
export interface GetApiGroups4Response {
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
const SHAPE_GetCommentsHighlights4Response: Shape = {"tab":"string","data":{"__array":{"id":"number","body":"string","author":"string","author_id":"number","author_avatar":"string","author_level":"number","author_vip":"boolean","reactions":"number","emojis":{"❤️":"number","👍":"number"},"replies":"number","has_image":"boolean","has_gif":"boolean","created_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string"},"chapter":{"number":"string","slug":"string"}}}};

/** Respuesta observada de GET /api/comments/highlights (null observado → unknown). */
export interface GetCommentsHighlights4Response {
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

/** Forma observada de la respuesta de GET /api/mangas/high-school-boy. */
const SHAPE_GetMangasHighSchoolBoyResponse: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/high-school-boy (null observado → unknown). */
export interface GetMangasHighSchoolBoyResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/high-school-boy/reactions. */
const SHAPE_GetHighSchoolBoyReactionsResponse: Shape = {"reactions":{"r3":"number"}};

/** Respuesta observada de GET /api/mangas/high-school-boy/reactions (null observado → unknown). */
export interface GetHighSchoolBoyReactionsResponse {
    "reactions": {
    "r3": number;
  };
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas20Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas20Response {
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

/** Forma observada de la respuesta de GET /api/mangas/high-school-boy/list-stats. */
const SHAPE_GetHighSchoolBoyListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/high-school-boy/list-stats (null observado → unknown). */
export interface GetHighSchoolBoyListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/high-school-boy/read-chapters. */
const SHAPE_GetHighSchoolBoyReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/high-school-boy/read-chapters (null observado → unknown). */
export interface GetHighSchoolBoyReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/high-school-boy/reviews. */
const SHAPE_GetHighSchoolBoyReviewsResponse: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/high-school-boy/reviews (null observado → unknown). */
export interface GetHighSchoolBoyReviewsResponse {
    "count": number;
    "average": number;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRanking7Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking7Response {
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
const SHAPE_GetChaptersLatest5Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","demography":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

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

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas21Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas21Response {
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

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas22Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas22Response {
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
const SHAPE_GetApiMangas23Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas23Response {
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
const SHAPE_GetApiMangas24Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas24Response {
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
const SHAPE_GetApiGroups5Response: Shape = {"data":{"__array":{"slug":"string","name":"string","description":"string","logo":"string","banner":"string","leader_id":"number","member_count":"number"}}};

/** Respuesta observada de GET /api/groups (null observado → unknown). */
export interface GetApiGroups5Response {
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
const SHAPE_GetCommentsHighlights5Response: Shape = {"tab":"string","data":{"__array":{"id":"number","body":"string","author":"string","author_id":"number","author_avatar":"string","author_level":"number","author_vip":"boolean","reactions":"number","emojis":{"❤️":"number","👍":"number"},"replies":"number","has_image":"boolean","has_gif":"boolean","created_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string"},"chapter":{"number":"string","slug":"string"}}}};

/** Respuesta observada de GET /api/comments/highlights (null observado → unknown). */
export interface GetCommentsHighlights5Response {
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

/** Forma observada de la respuesta de GET /api/mangas/esfuerzo-de-los-profesores. */
const SHAPE_GetMangasEsfuerzoDeLosProfesoresResponse: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/esfuerzo-de-los-profesores (null observado → unknown). */
export interface GetMangasEsfuerzoDeLosProfesoresResponse {
    "data": {
    "slug": string;
    "title": string;
    "title_en": string;
    "title_ja": string;
    "lang": string;
    "author": unknown;
    "artist": unknown;
    "release_year": unknown;
    "synopsis": unknown;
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
    "genres": unknown[];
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

/** Forma observada de la respuesta de GET /api/mangas/esfuerzo-de-los-profesores/reactions. */
const SHAPE_GetEsfuerzoDeLosProfesoresReactionsResponse: Shape = {"reactions":{"r1":"number"}};

/** Respuesta observada de GET /api/mangas/esfuerzo-de-los-profesores/reactions (null observado → unknown). */
export interface GetEsfuerzoDeLosProfesoresReactionsResponse {
    "reactions": {
    "r1": number;
  };
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/esfuerzo-de-los-profesores/list-stats. */
const SHAPE_GetEsfuerzoDeLosProfesoresListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/esfuerzo-de-los-profesores/list-stats (null observado → unknown). */
export interface GetEsfuerzoDeLosProfesoresListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/esfuerzo-de-los-profesores/read-chapters. */
const SHAPE_GetEsfuerzoDeLosProfesoresReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/esfuerzo-de-los-profesores/read-chapters (null observado → unknown). */
export interface GetEsfuerzoDeLosProfesoresReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/esfuerzo-de-los-profesores/reviews. */
const SHAPE_GetEsfuerzoDeLosProfesoresReviewsResponse: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/esfuerzo-de-los-profesores/reviews (null observado → unknown). */
export interface GetEsfuerzoDeLosProfesoresReviewsResponse {
    "count": number;
    "average": number;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRanking8Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking8Response {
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

/** Forma observada de la respuesta de GET /api/chapters/esfuerzo-de-los-profesores-capitulo-1. */
const SHAPE_GetChaptersEsfuerzoDeLosProfesoresCapituloResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","total_chapters":"number"}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/esfuerzo-de-los-profesores-capitulo-1 (null observado → unknown). */
export interface GetChaptersEsfuerzoDeLosProfesoresCapituloResponse {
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
    "synopsis": unknown;
    "total_chapters": number;
    "genres": unknown[];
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

/** Forma observada de la respuesta de GET /api/chapters/esfuerzo-de-los-profesores-capitulo-1/comments. */
const SHAPE_GetEsfuerzoDeLosProfesoresCapitulo1CommentsResponse: Shape = null;

/** Respuesta observada de GET /api/chapters/esfuerzo-de-los-profesores-capitulo-1/comments (null observado → unknown). */
export interface GetEsfuerzoDeLosProfesoresCapitulo1CommentsResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/esfuerzo-de-los-profesores. */
const SHAPE_GetMangasEsfuerzoDeLosProfesores2Response: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/esfuerzo-de-los-profesores (null observado → unknown). */
export interface GetMangasEsfuerzoDeLosProfesores2Response {
    "data": {
    "slug": string;
    "title": string;
    "title_en": string;
    "title_ja": string;
    "lang": string;
    "author": unknown;
    "artist": unknown;
    "release_year": unknown;
    "synopsis": unknown;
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
    "genres": unknown[];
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

/** Forma observada de la respuesta de GET /api/mangas/esfuerzo-de-los-profesores/reactions. */
const SHAPE_GetEsfuerzoDeLosProfesoresReactions2Response: Shape = {"reactions":{"r1":"number"}};

/** Respuesta observada de GET /api/mangas/esfuerzo-de-los-profesores/reactions (null observado → unknown). */
export interface GetEsfuerzoDeLosProfesoresReactions2Response {
    "reactions": {
    "r1": number;
  };
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/esfuerzo-de-los-profesores/list-stats. */
const SHAPE_GetEsfuerzoDeLosProfesoresListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/esfuerzo-de-los-profesores/list-stats (null observado → unknown). */
export interface GetEsfuerzoDeLosProfesoresListStats2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/esfuerzo-de-los-profesores/read-chapters. */
const SHAPE_GetEsfuerzoDeLosProfesoresReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/esfuerzo-de-los-profesores/read-chapters (null observado → unknown). */
export interface GetEsfuerzoDeLosProfesoresReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/esfuerzo-de-los-profesores/reviews. */
const SHAPE_GetEsfuerzoDeLosProfesoresReviews2Response: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/esfuerzo-de-los-profesores/reviews (null observado → unknown). */
export interface GetEsfuerzoDeLosProfesoresReviews2Response {
    "count": number;
    "average": number;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRanking9Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking9Response {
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
const SHAPE_GetChaptersLatest6Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","demography":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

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

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas25Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas25Response {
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

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas26Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas26Response {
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
const SHAPE_GetApiMangas27Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas27Response {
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
const SHAPE_GetApiMangas28Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas28Response {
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
const SHAPE_GetApiGroups6Response: Shape = {"data":{"__array":{"slug":"string","name":"string","description":"string","logo":"string","banner":"string","leader_id":"number","member_count":"number"}}};

/** Respuesta observada de GET /api/groups (null observado → unknown). */
export interface GetApiGroups6Response {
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
const SHAPE_GetCommentsHighlights6Response: Shape = {"tab":"string","data":{"__array":{"id":"number","body":"string","author":"string","author_id":"number","author_avatar":"string","author_level":"number","author_vip":"boolean","reactions":"number","emojis":{"❤️":"number","👍":"number"},"replies":"number","has_image":"boolean","has_gif":"boolean","created_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string"},"chapter":{"number":"string","slug":"string"}}}};

/** Respuesta observada de GET /api/comments/highlights (null observado → unknown). */
export interface GetCommentsHighlights6Response {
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

/** Forma observada de la respuesta de GET /api/mangas/siente-mi-beneficio-sin-censura. */
const SHAPE_GetMangasSienteMiBeneficioSinCensuraResponse: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","score":"number","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/siente-mi-beneficio-sin-censura (null observado → unknown). */
export interface GetMangasSienteMiBeneficioSinCensuraResponse {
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
    "chapters": ({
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
  } | {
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
    "translator_credit": unknown;
    "submitted_by": unknown;
  })[];
  };
  };

/** Forma observada de la respuesta de GET /api/mangas/siente-mi-beneficio-sin-censura/reactions. */
const SHAPE_GetSienteMiBeneficioSinCensuraReactionsResponse: Shape = {"reactions":{"r5":"number"}};

/** Respuesta observada de GET /api/mangas/siente-mi-beneficio-sin-censura/reactions (null observado → unknown). */
export interface GetSienteMiBeneficioSinCensuraReactionsResponse {
    "reactions": {
    "r5": number;
  };
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas29Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas29Response {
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

/** Forma observada de la respuesta de GET /api/mangas/siente-mi-beneficio-sin-censura/list-stats. */
const SHAPE_GetSienteMiBeneficioSinCensuraListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/siente-mi-beneficio-sin-censura/list-stats (null observado → unknown). */
export interface GetSienteMiBeneficioSinCensuraListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/siente-mi-beneficio-sin-censura/read-chapters. */
const SHAPE_GetSienteMiBeneficioSinCensuraReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/siente-mi-beneficio-sin-censura/read-chapters (null observado → unknown). */
export interface GetSienteMiBeneficioSinCensuraReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/siente-mi-beneficio-sin-censura/reviews. */
const SHAPE_GetSienteMiBeneficioSinCensuraReviewsResponse: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/siente-mi-beneficio-sin-censura/reviews (null observado → unknown). */
export interface GetSienteMiBeneficioSinCensuraReviewsResponse {
    "count": number;
    "average": number;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRanking10Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking10Response {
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

/** Forma observada de la respuesta de GET /api/chapters/siente-mi-beneficio-sin-censura-capitulo-1. */
const SHAPE_GetChaptersSienteMiBeneficioSinCensuraCapituloResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}},"download_url":"string"};

/** Respuesta observada de GET /api/chapters/siente-mi-beneficio-sin-censura-capitulo-1 (null observado → unknown). */
export interface GetChaptersSienteMiBeneficioSinCensuraCapituloResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/siente-mi-beneficio-sin-censura. */
const SHAPE_GetMangasSienteMiBeneficioSinCensura2Response: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","score":"number","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/siente-mi-beneficio-sin-censura (null observado → unknown). */
export interface GetMangasSienteMiBeneficioSinCensura2Response {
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
    "chapters": ({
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
  } | {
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
    "translator_credit": unknown;
    "submitted_by": unknown;
  })[];
  };
  };

/** Forma observada de la respuesta de GET /api/mangas/siente-mi-beneficio-sin-censura/reactions. */
const SHAPE_GetSienteMiBeneficioSinCensuraReactions2Response: Shape = {"reactions":{"r5":"number"}};

/** Respuesta observada de GET /api/mangas/siente-mi-beneficio-sin-censura/reactions (null observado → unknown). */
export interface GetSienteMiBeneficioSinCensuraReactions2Response {
    "reactions": {
    "r5": number;
  };
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas30Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas30Response {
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

/** Forma observada de la respuesta de GET /api/mangas/siente-mi-beneficio-sin-censura/list-stats. */
const SHAPE_GetSienteMiBeneficioSinCensuraListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/siente-mi-beneficio-sin-censura/list-stats (null observado → unknown). */
export interface GetSienteMiBeneficioSinCensuraListStats2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/siente-mi-beneficio-sin-censura/read-chapters. */
const SHAPE_GetSienteMiBeneficioSinCensuraReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/siente-mi-beneficio-sin-censura/read-chapters (null observado → unknown). */
export interface GetSienteMiBeneficioSinCensuraReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/siente-mi-beneficio-sin-censura/reviews. */
const SHAPE_GetSienteMiBeneficioSinCensuraReviews2Response: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/siente-mi-beneficio-sin-censura/reviews (null observado → unknown). */
export interface GetSienteMiBeneficioSinCensuraReviews2Response {
    "count": number;
    "average": number;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRanking11Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking11Response {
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
const SHAPE_GetChaptersLatest7Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","demography":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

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

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas31Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas31Response {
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

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas32Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas32Response {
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
const SHAPE_GetApiMangas33Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas33Response {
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
const SHAPE_GetApiMangas34Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas34Response {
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
const SHAPE_GetApiGroups7Response: Shape = {"data":{"__array":{"slug":"string","name":"string","description":"string","logo":"string","banner":"string","leader_id":"number","member_count":"number"}}};

/** Respuesta observada de GET /api/groups (null observado → unknown). */
export interface GetApiGroups7Response {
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
const SHAPE_GetCommentsHighlights7Response: Shape = {"tab":"string","data":{"__array":{"id":"number","body":"string","author":"string","author_id":"number","author_avatar":"string","author_level":"number","author_vip":"boolean","reactions":"number","emojis":{"❤️":"number","👍":"number"},"replies":"number","has_image":"boolean","has_gif":"boolean","created_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string"},"chapter":{"number":"string","slug":"string"}}}};

/** Respuesta observada de GET /api/comments/highlights (null observado → unknown). */
export interface GetCommentsHighlights7Response {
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

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas35Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas35Response {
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

/** Forma observada de la respuesta de GET /api/search. */
const SHAPE_GetApiSearchResponse: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}}};

/** Respuesta observada de GET /api/search (null observado → unknown). */
export interface GetApiSearchResponse {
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
  })[];
  };

/** Forma observada de la respuesta de GET /api/mangas/bestias-que-cruzan-la-linea. */
const SHAPE_GetMangasBestiasQueCruzanLaLineaResponse: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/bestias-que-cruzan-la-linea (null observado → unknown). */
export interface GetMangasBestiasQueCruzanLaLineaResponse {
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
    "chapters": ({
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
  } | {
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
    "translator_credit": unknown;
    "submitted_by": unknown;
  })[];
  };
  };

/** Forma observada de la respuesta de GET /api/mangas/bestias-que-cruzan-la-linea/reactions. */
const SHAPE_GetBestiasQueCruzanLaLineaReactionsResponse: Shape = {"reactions":{"r1":"number"}};

/** Respuesta observada de GET /api/mangas/bestias-que-cruzan-la-linea/reactions (null observado → unknown). */
export interface GetBestiasQueCruzanLaLineaReactionsResponse {
    "reactions": {
    "r1": number;
  };
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas36Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas36Response {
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

/** Forma observada de la respuesta de GET /api/mangas/bestias-que-cruzan-la-linea/list-stats. */
const SHAPE_GetBestiasQueCruzanLaLineaListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/bestias-que-cruzan-la-linea/list-stats (null observado → unknown). */
export interface GetBestiasQueCruzanLaLineaListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/bestias-que-cruzan-la-linea/read-chapters. */
const SHAPE_GetBestiasQueCruzanLaLineaReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/bestias-que-cruzan-la-linea/read-chapters (null observado → unknown). */
export interface GetBestiasQueCruzanLaLineaReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/bestias-que-cruzan-la-linea/reviews. */
const SHAPE_GetBestiasQueCruzanLaLineaReviewsResponse: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/bestias-que-cruzan-la-linea/reviews (null observado → unknown). */
export interface GetBestiasQueCruzanLaLineaReviewsResponse {
    "count": number;
    "average": number;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRanking12Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking12Response {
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

/** Forma observada de la respuesta de GET /api/chapters/bestias-que-cruzan-la-linea-capitulo-1. */
const SHAPE_GetChaptersBestiasQueCruzanLaLineaCapituloResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/bestias-que-cruzan-la-linea-capitulo-1 (null observado → unknown). */
export interface GetChaptersBestiasQueCruzanLaLineaCapituloResponse {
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
    "download_url": unknown;
  };

/** Forma observada de la respuesta de GET /api/mangas/bestias-que-cruzan-la-linea. */
const SHAPE_GetMangasBestiasQueCruzanLaLinea2Response: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/bestias-que-cruzan-la-linea (null observado → unknown). */
export interface GetMangasBestiasQueCruzanLaLinea2Response {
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
    "chapters": ({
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
  } | {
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
    "translator_credit": unknown;
    "submitted_by": unknown;
  })[];
  };
  };

/** Forma observada de la respuesta de GET /api/mangas/bestias-que-cruzan-la-linea/reactions. */
const SHAPE_GetBestiasQueCruzanLaLineaReactions2Response: Shape = {"reactions":{"r1":"number"}};

/** Respuesta observada de GET /api/mangas/bestias-que-cruzan-la-linea/reactions (null observado → unknown). */
export interface GetBestiasQueCruzanLaLineaReactions2Response {
    "reactions": {
    "r1": number;
  };
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas37Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas37Response {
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

/** Forma observada de la respuesta de GET /api/mangas/bestias-que-cruzan-la-linea/list-stats. */
const SHAPE_GetBestiasQueCruzanLaLineaListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/bestias-que-cruzan-la-linea/list-stats (null observado → unknown). */
export interface GetBestiasQueCruzanLaLineaListStats2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/bestias-que-cruzan-la-linea/read-chapters. */
const SHAPE_GetBestiasQueCruzanLaLineaReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/bestias-que-cruzan-la-linea/read-chapters (null observado → unknown). */
export interface GetBestiasQueCruzanLaLineaReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/bestias-que-cruzan-la-linea/reviews. */
const SHAPE_GetBestiasQueCruzanLaLineaReviews2Response: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/bestias-que-cruzan-la-linea/reviews (null observado → unknown). */
export interface GetBestiasQueCruzanLaLineaReviews2Response {
    "count": number;
    "average": number;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRanking13Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking13Response {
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
const SHAPE_GetChaptersLatest8Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","demography":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

/** Respuesta observada de GET /api/chapters/latest (null observado → unknown). */
export interface GetChaptersLatest8Response {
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

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas38Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas38Response {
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

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas39Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas39Response {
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
const SHAPE_GetApiMangas40Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas40Response {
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
const SHAPE_GetApiMangas41Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas41Response {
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
const SHAPE_GetApiGroups8Response: Shape = {"data":{"__array":{"slug":"string","name":"string","description":"string","logo":"string","banner":"string","leader_id":"number","member_count":"number"}}};

/** Respuesta observada de GET /api/groups (null observado → unknown). */
export interface GetApiGroups8Response {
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
const SHAPE_GetCommentsHighlights8Response: Shape = {"tab":"string","data":{"__array":{"id":"number","body":"string","author":"string","author_id":"number","author_avatar":"string","author_level":"number","author_vip":"boolean","reactions":"number","emojis":{"❤️":"number","👍":"number"},"replies":"number","has_image":"boolean","has_gif":"boolean","created_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string"},"chapter":{"number":"string","slug":"string"}}}};

/** Respuesta observada de GET /api/comments/highlights (null observado → unknown). */
export interface GetCommentsHighlights8Response {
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

/** GET /api/mangas/caida-oscura-18 — estado observado 200. */
export async function getMangasCaidaOscura({ mangas = "caida-oscura-18" }: { mangas?: string } = {}): Promise<GetMangasCaidaOscuraResponse> {
  return request<GetMangasCaidaOscuraResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasCaidaOscuraResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/caida-oscura-18/reactions — estado observado 200. */
export async function getCaidaOscura18Reactions({ mangas = "caida-oscura-18" }: { mangas?: string } = {}): Promise<GetCaidaOscura18ReactionsResponse> {
  return request<GetCaidaOscura18ReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetCaidaOscura18ReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas({ genre = "18", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangasResponse> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangasResponse>(`/api/mangas?${qs}`, SHAPE_GetApiMangasResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/caida-oscura-18/list-stats — estado observado 200. */
export async function getCaidaOscura18ListStats({ mangas = "caida-oscura-18", caidaOscura18 = "list-stats" }: { mangas?: string; caidaOscura18?: string } = {}): Promise<GetCaidaOscura18ListStatsResponse> {
  return request<GetCaidaOscura18ListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(caidaOscura18))}`, SHAPE_GetCaidaOscura18ListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/caida-oscura-18/read-chapters — estado observado 200. */
export async function getCaidaOscura18ReadChapters({ mangas = "caida-oscura-18", caidaOscura18 = "read-chapters" }: { mangas?: string; caidaOscura18?: string } = {}): Promise<GetCaidaOscura18ReadChaptersResponse> {
  return request<GetCaidaOscura18ReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(caidaOscura18))}`, SHAPE_GetCaidaOscura18ReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/caida-oscura-18/reviews — estado observado 200. */
export async function getCaidaOscura18Reviews({ mangas = "caida-oscura-18" }: { mangas?: string } = {}): Promise<GetCaidaOscura18ReviewsResponse> {
  return request<GetCaidaOscura18ReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetCaidaOscura18ReviewsResponse, {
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
export async function postApiViews({ type = "manga", slug = "caida-oscura-18" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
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
export async function getApiMangas2({ order = "views_today", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas2Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas2Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas3({ order = "views_week", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas3Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas3Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas3Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas4({ order = "views_month", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas4Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas4Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas4Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas5({ order = "new", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas5Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas5Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas5Response, {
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

/** GET /api/mangas/rosas-y-champana — estado observado 200. */
export async function getMangasRosasYChampana({ mangas = "rosas-y-champana" }: { mangas?: string } = {}): Promise<GetMangasRosasYChampanaResponse> {
  return request<GetMangasRosasYChampanaResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasRosasYChampanaResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/rosas-y-champana/reactions — estado observado 200. */
export async function getRosasYChampanaReactions({ mangas = "rosas-y-champana" }: { mangas?: string } = {}): Promise<GetRosasYChampanaReactionsResponse> {
  return request<GetRosasYChampanaReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetRosasYChampanaReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas6({ genre = "drama", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas6Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas6Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas6Response, {
    method: "GET",
  });
}

/** GET /api/mangas/rosas-y-champana/list-stats — estado observado 200. */
export async function getRosasYChampanaListStats({ mangas = "rosas-y-champana", rosasYChampana = "list-stats" }: { mangas?: string; rosasYChampana?: string } = {}): Promise<GetRosasYChampanaListStatsResponse> {
  return request<GetRosasYChampanaListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(rosasYChampana))}`, SHAPE_GetRosasYChampanaListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/rosas-y-champana/read-chapters — estado observado 200. */
export async function getRosasYChampanaReadChapters({ mangas = "rosas-y-champana", rosasYChampana = "read-chapters" }: { mangas?: string; rosasYChampana?: string } = {}): Promise<GetRosasYChampanaReadChaptersResponse> {
  return request<GetRosasYChampanaReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(rosasYChampana))}`, SHAPE_GetRosasYChampanaReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/rosas-y-champana/reviews — estado observado 200. */
export async function getRosasYChampanaReviews({ mangas = "rosas-y-champana" }: { mangas?: string } = {}): Promise<GetRosasYChampanaReviewsResponse> {
  return request<GetRosasYChampanaReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetRosasYChampanaReviewsResponse, {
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
export async function postApiViews2({ type = "manga", slug = "rosas-y-champana" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/rosas-y-champana-capitulo-1 — estado observado 200. */
export async function getChaptersRosasYChampanaCapitulo({ chapters = "rosas-y-champana-capitulo-1" }: { chapters?: string } = {}): Promise<GetChaptersRosasYChampanaCapituloResponse> {
  return request<GetChaptersRosasYChampanaCapituloResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersRosasYChampanaCapituloResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews3({ type = "chapter", slug = "rosas-y-champana-capitulo-1" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas/rosas-y-champana — estado observado 200. */
export async function getMangasRosasYChampana2({ mangas = "rosas-y-champana" }: { mangas?: string } = {}): Promise<GetMangasRosasYChampana2Response> {
  return request<GetMangasRosasYChampana2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasRosasYChampana2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/rosas-y-champana/reactions — estado observado 200. */
export async function getRosasYChampanaReactions2({ mangas = "rosas-y-champana" }: { mangas?: string } = {}): Promise<GetRosasYChampanaReactions2Response> {
  return request<GetRosasYChampanaReactions2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetRosasYChampanaReactions2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas7({ genre = "drama", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas7Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas7Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas7Response, {
    method: "GET",
  });
}

/** GET /api/mangas/rosas-y-champana/list-stats — estado observado 200. */
export async function getRosasYChampanaListStats2({ mangas = "rosas-y-champana", rosasYChampana = "list-stats" }: { mangas?: string; rosasYChampana?: string } = {}): Promise<GetRosasYChampanaListStats2Response> {
  return request<GetRosasYChampanaListStats2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(rosasYChampana))}`, SHAPE_GetRosasYChampanaListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/rosas-y-champana/read-chapters — estado observado 200. */
export async function getRosasYChampanaReadChapters2({ mangas = "rosas-y-champana", rosasYChampana = "read-chapters" }: { mangas?: string; rosasYChampana?: string } = {}): Promise<GetRosasYChampanaReadChapters2Response> {
  return request<GetRosasYChampanaReadChapters2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(rosasYChampana))}`, SHAPE_GetRosasYChampanaReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/rosas-y-champana/reviews — estado observado 200. */
export async function getRosasYChampanaReviews2({ mangas = "rosas-y-champana" }: { mangas?: string } = {}): Promise<GetRosasYChampanaReviews2Response> {
  return request<GetRosasYChampanaReviews2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetRosasYChampanaReviews2Response, {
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
export async function postApiViews4({ type = "manga", slug = "rosas-y-champana" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest2({ lang = "es", type = "all", page = "1" }: { lang?: string; type?: string; page?: string } = {}): Promise<GetChaptersLatest2Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page) }).toString();
  return request<GetChaptersLatest2Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas8({ order = "views_today", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas8Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas8Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas8Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas9({ order = "views_week", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas9Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas9Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas9Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas10({ order = "views_month", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas10Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas10Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas10Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas11({ order = "new", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas11Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas11Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas11Response, {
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
export async function getCommentsHighlights2({ tab = "top", limit = "6", lang = "es" }: { tab?: string; limit?: string; lang?: string } = {}): Promise<GetCommentsHighlights2Response> {
  const qs = new URLSearchParams({ "tab": String(tab), "limit": String(limit), "lang": String(lang) }).toString();
  return request<GetCommentsHighlights2Response>(`/api/comments/highlights?${qs}`, SHAPE_GetCommentsHighlights2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/metelo-en-la-cesta-sin-censura — estado observado 200. */
export async function getMangasMeteloEnLaCestaSinCensura({ mangas = "metelo-en-la-cesta-sin-censura" }: { mangas?: string } = {}): Promise<GetMangasMeteloEnLaCestaSinCensuraResponse> {
  return request<GetMangasMeteloEnLaCestaSinCensuraResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasMeteloEnLaCestaSinCensuraResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/metelo-en-la-cesta-sin-censura/reactions — estado observado 200. */
export async function getMeteloEnLaCestaSinCensuraReactions({ mangas = "metelo-en-la-cesta-sin-censura" }: { mangas?: string } = {}): Promise<GetMeteloEnLaCestaSinCensuraReactionsResponse> {
  return request<GetMeteloEnLaCestaSinCensuraReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetMeteloEnLaCestaSinCensuraReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/metelo-en-la-cesta-sin-censura/list-stats — estado observado 200. */
export async function getMeteloEnLaCestaSinCensuraListStats({ mangas = "metelo-en-la-cesta-sin-censura", meteloEnLaCestaSinCensura = "list-stats" }: { mangas?: string; meteloEnLaCestaSinCensura?: string } = {}): Promise<GetMeteloEnLaCestaSinCensuraListStatsResponse> {
  return request<GetMeteloEnLaCestaSinCensuraListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(meteloEnLaCestaSinCensura))}`, SHAPE_GetMeteloEnLaCestaSinCensuraListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/metelo-en-la-cesta-sin-censura/read-chapters — estado observado 200. */
export async function getMeteloEnLaCestaSinCensuraReadChapters({ mangas = "metelo-en-la-cesta-sin-censura", meteloEnLaCestaSinCensura = "read-chapters" }: { mangas?: string; meteloEnLaCestaSinCensura?: string } = {}): Promise<GetMeteloEnLaCestaSinCensuraReadChaptersResponse> {
  return request<GetMeteloEnLaCestaSinCensuraReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(meteloEnLaCestaSinCensura))}`, SHAPE_GetMeteloEnLaCestaSinCensuraReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/metelo-en-la-cesta-sin-censura/reviews — estado observado 200. */
export async function getMeteloEnLaCestaSinCensuraReviews({ mangas = "metelo-en-la-cesta-sin-censura" }: { mangas?: string } = {}): Promise<GetMeteloEnLaCestaSinCensuraReviewsResponse> {
  return request<GetMeteloEnLaCestaSinCensuraReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetMeteloEnLaCestaSinCensuraReviewsResponse, {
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
export async function postApiViews5({ type = "manga", slug = "metelo-en-la-cesta-sin-censura" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/metelo-en-la-cesta-sin-censura-chapter-1-cWSJ — estado observado 200. */
export async function getChaptersMeteloEnLaCestaSinCensuraChapter1CWSJ({ chapters = "metelo-en-la-cesta-sin-censura-chapter-1-cWSJ" }: { chapters?: string } = {}): Promise<GetChaptersMeteloEnLaCestaSinCensuraChapter1CWSJResponse> {
  return request<GetChaptersMeteloEnLaCestaSinCensuraChapter1CWSJResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersMeteloEnLaCestaSinCensuraChapter1CWSJResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews6({ type = "chapter", slug = "metelo-en-la-cesta-sin-censura-chapter-1-cWSJ" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas/metelo-en-la-cesta-sin-censura — estado observado 200. */
export async function getMangasMeteloEnLaCestaSinCensura2({ mangas = "metelo-en-la-cesta-sin-censura" }: { mangas?: string } = {}): Promise<GetMangasMeteloEnLaCestaSinCensura2Response> {
  return request<GetMangasMeteloEnLaCestaSinCensura2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasMeteloEnLaCestaSinCensura2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/metelo-en-la-cesta-sin-censura/reactions — estado observado 200. */
export async function getMeteloEnLaCestaSinCensuraReactions2({ mangas = "metelo-en-la-cesta-sin-censura" }: { mangas?: string } = {}): Promise<GetMeteloEnLaCestaSinCensuraReactions2Response> {
  return request<GetMeteloEnLaCestaSinCensuraReactions2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetMeteloEnLaCestaSinCensuraReactions2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/metelo-en-la-cesta-sin-censura/list-stats — estado observado 200. */
export async function getMeteloEnLaCestaSinCensuraListStats2({ mangas = "metelo-en-la-cesta-sin-censura", meteloEnLaCestaSinCensura = "list-stats" }: { mangas?: string; meteloEnLaCestaSinCensura?: string } = {}): Promise<GetMeteloEnLaCestaSinCensuraListStats2Response> {
  return request<GetMeteloEnLaCestaSinCensuraListStats2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(meteloEnLaCestaSinCensura))}`, SHAPE_GetMeteloEnLaCestaSinCensuraListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/metelo-en-la-cesta-sin-censura/read-chapters — estado observado 200. */
export async function getMeteloEnLaCestaSinCensuraReadChapters2({ mangas = "metelo-en-la-cesta-sin-censura", meteloEnLaCestaSinCensura = "read-chapters" }: { mangas?: string; meteloEnLaCestaSinCensura?: string } = {}): Promise<GetMeteloEnLaCestaSinCensuraReadChapters2Response> {
  return request<GetMeteloEnLaCestaSinCensuraReadChapters2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(meteloEnLaCestaSinCensura))}`, SHAPE_GetMeteloEnLaCestaSinCensuraReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/metelo-en-la-cesta-sin-censura/reviews — estado observado 200. */
export async function getMeteloEnLaCestaSinCensuraReviews2({ mangas = "metelo-en-la-cesta-sin-censura" }: { mangas?: string } = {}): Promise<GetMeteloEnLaCestaSinCensuraReviews2Response> {
  return request<GetMeteloEnLaCestaSinCensuraReviews2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetMeteloEnLaCestaSinCensuraReviews2Response, {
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
export async function postApiViews7({ type = "manga", slug = "metelo-en-la-cesta-sin-censura" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest3({ lang = "es", type = "all", page = "1" }: { lang?: string; type?: string; page?: string } = {}): Promise<GetChaptersLatest3Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page) }).toString();
  return request<GetChaptersLatest3Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest3Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas12({ order = "views_today", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas12Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas12Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas12Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas13({ order = "views_week", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas13Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas13Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas13Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas14({ order = "views_month", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas14Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas14Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas14Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas15({ order = "new", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas15Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas15Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas15Response, {
    method: "GET",
  });
}

/** GET /api/groups — estado observado 200. */
export async function getApiGroups3(): Promise<GetApiGroups3Response> {
  return request<GetApiGroups3Response>("/api/groups", SHAPE_GetApiGroups3Response, {
    method: "GET",
  });
}

/** GET /api/comments/highlights — estado observado 200. */
export async function getCommentsHighlights3({ tab = "top", limit = "6", lang = "es" }: { tab?: string; limit?: string; lang?: string } = {}): Promise<GetCommentsHighlights3Response> {
  const qs = new URLSearchParams({ "tab": String(tab), "limit": String(limit), "lang": String(lang) }).toString();
  return request<GetCommentsHighlights3Response>(`/api/comments/highlights?${qs}`, SHAPE_GetCommentsHighlights3Response, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking6(): Promise<GetApiRanking6Response> {
  return request<GetApiRanking6Response>("/api/ranking", SHAPE_GetApiRanking6Response, {
    method: "GET",
  });
}

/** GET /api/ranking/uploaders — estado observado 200. */
export async function getRankingUploaders(): Promise<GetRankingUploadersResponse> {
  return request<GetRankingUploadersResponse>("/api/ranking/uploaders", SHAPE_GetRankingUploadersResponse, {
    method: "GET",
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest4({ lang = "es", type = "all", page = "1" }: { lang?: string; type?: string; page?: string } = {}): Promise<GetChaptersLatest4Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page) }).toString();
  return request<GetChaptersLatest4Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest4Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas16({ order = "views_today", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas16Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas16Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas16Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas17({ order = "views_week", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas17Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas17Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas17Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas18({ order = "views_month", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas18Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas18Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas18Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas19({ order = "new", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas19Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas19Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas19Response, {
    method: "GET",
  });
}

/** GET /api/groups — estado observado 200. */
export async function getApiGroups4(): Promise<GetApiGroups4Response> {
  return request<GetApiGroups4Response>("/api/groups", SHAPE_GetApiGroups4Response, {
    method: "GET",
  });
}

/** GET /api/comments/highlights — estado observado 200. */
export async function getCommentsHighlights4({ tab = "top", limit = "6", lang = "es" }: { tab?: string; limit?: string; lang?: string } = {}): Promise<GetCommentsHighlights4Response> {
  const qs = new URLSearchParams({ "tab": String(tab), "limit": String(limit), "lang": String(lang) }).toString();
  return request<GetCommentsHighlights4Response>(`/api/comments/highlights?${qs}`, SHAPE_GetCommentsHighlights4Response, {
    method: "GET",
  });
}

/** GET /api/mangas/high-school-boy — estado observado 200. */
export async function getMangasHighSchoolBoy({ mangas = "high-school-boy" }: { mangas?: string } = {}): Promise<GetMangasHighSchoolBoyResponse> {
  return request<GetMangasHighSchoolBoyResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasHighSchoolBoyResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/high-school-boy/reactions — estado observado 200. */
export async function getHighSchoolBoyReactions({ mangas = "high-school-boy" }: { mangas?: string } = {}): Promise<GetHighSchoolBoyReactionsResponse> {
  return request<GetHighSchoolBoyReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetHighSchoolBoyReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas20({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas20Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas20Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas20Response, {
    method: "GET",
  });
}

/** GET /api/mangas/high-school-boy/list-stats — estado observado 200. */
export async function getHighSchoolBoyListStats({ mangas = "high-school-boy", highSchoolBoy = "list-stats" }: { mangas?: string; highSchoolBoy?: string } = {}): Promise<GetHighSchoolBoyListStatsResponse> {
  return request<GetHighSchoolBoyListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(highSchoolBoy))}`, SHAPE_GetHighSchoolBoyListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/high-school-boy/read-chapters — estado observado 200. */
export async function getHighSchoolBoyReadChapters({ mangas = "high-school-boy", highSchoolBoy = "read-chapters" }: { mangas?: string; highSchoolBoy?: string } = {}): Promise<GetHighSchoolBoyReadChaptersResponse> {
  return request<GetHighSchoolBoyReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(highSchoolBoy))}`, SHAPE_GetHighSchoolBoyReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/high-school-boy/reviews — estado observado 200. */
export async function getHighSchoolBoyReviews({ mangas = "high-school-boy" }: { mangas?: string } = {}): Promise<GetHighSchoolBoyReviewsResponse> {
  return request<GetHighSchoolBoyReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetHighSchoolBoyReviewsResponse, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking7(): Promise<GetApiRanking7Response> {
  return request<GetApiRanking7Response>("/api/ranking", SHAPE_GetApiRanking7Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews8({ type = "manga", slug = "high-school-boy" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest5({ lang = "es", type = "all", page = "1" }: { lang?: string; type?: string; page?: string } = {}): Promise<GetChaptersLatest5Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page) }).toString();
  return request<GetChaptersLatest5Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest5Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas21({ order = "views_today", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas21Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas21Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas21Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas22({ order = "views_week", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas22Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas22Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas22Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas23({ order = "views_month", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas23Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas23Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas23Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas24({ order = "new", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas24Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas24Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas24Response, {
    method: "GET",
  });
}

/** GET /api/groups — estado observado 200. */
export async function getApiGroups5(): Promise<GetApiGroups5Response> {
  return request<GetApiGroups5Response>("/api/groups", SHAPE_GetApiGroups5Response, {
    method: "GET",
  });
}

/** GET /api/comments/highlights — estado observado 200. */
export async function getCommentsHighlights5({ tab = "top", limit = "6", lang = "es" }: { tab?: string; limit?: string; lang?: string } = {}): Promise<GetCommentsHighlights5Response> {
  const qs = new URLSearchParams({ "tab": String(tab), "limit": String(limit), "lang": String(lang) }).toString();
  return request<GetCommentsHighlights5Response>(`/api/comments/highlights?${qs}`, SHAPE_GetCommentsHighlights5Response, {
    method: "GET",
  });
}

/** GET /api/mangas/esfuerzo-de-los-profesores — estado observado 200. */
export async function getMangasEsfuerzoDeLosProfesores({ mangas = "esfuerzo-de-los-profesores" }: { mangas?: string } = {}): Promise<GetMangasEsfuerzoDeLosProfesoresResponse> {
  return request<GetMangasEsfuerzoDeLosProfesoresResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasEsfuerzoDeLosProfesoresResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/esfuerzo-de-los-profesores/reactions — estado observado 200. */
export async function getEsfuerzoDeLosProfesoresReactions({ mangas = "esfuerzo-de-los-profesores" }: { mangas?: string } = {}): Promise<GetEsfuerzoDeLosProfesoresReactionsResponse> {
  return request<GetEsfuerzoDeLosProfesoresReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetEsfuerzoDeLosProfesoresReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/esfuerzo-de-los-profesores/list-stats — estado observado 200. */
export async function getEsfuerzoDeLosProfesoresListStats({ mangas = "esfuerzo-de-los-profesores", esfuerzoDeLosProfesores = "list-stats" }: { mangas?: string; esfuerzoDeLosProfesores?: string } = {}): Promise<GetEsfuerzoDeLosProfesoresListStatsResponse> {
  return request<GetEsfuerzoDeLosProfesoresListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(esfuerzoDeLosProfesores))}`, SHAPE_GetEsfuerzoDeLosProfesoresListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/esfuerzo-de-los-profesores/read-chapters — estado observado 200. */
export async function getEsfuerzoDeLosProfesoresReadChapters({ mangas = "esfuerzo-de-los-profesores", esfuerzoDeLosProfesores = "read-chapters" }: { mangas?: string; esfuerzoDeLosProfesores?: string } = {}): Promise<GetEsfuerzoDeLosProfesoresReadChaptersResponse> {
  return request<GetEsfuerzoDeLosProfesoresReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(esfuerzoDeLosProfesores))}`, SHAPE_GetEsfuerzoDeLosProfesoresReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/esfuerzo-de-los-profesores/reviews — estado observado 200. */
export async function getEsfuerzoDeLosProfesoresReviews({ mangas = "esfuerzo-de-los-profesores" }: { mangas?: string } = {}): Promise<GetEsfuerzoDeLosProfesoresReviewsResponse> {
  return request<GetEsfuerzoDeLosProfesoresReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetEsfuerzoDeLosProfesoresReviewsResponse, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking8(): Promise<GetApiRanking8Response> {
  return request<GetApiRanking8Response>("/api/ranking", SHAPE_GetApiRanking8Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews9({ type = "manga", slug = "esfuerzo-de-los-profesores" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/esfuerzo-de-los-profesores-capitulo-1 — estado observado 200. */
export async function getChaptersEsfuerzoDeLosProfesoresCapitulo({ chapters = "esfuerzo-de-los-profesores-capitulo-1" }: { chapters?: string } = {}): Promise<GetChaptersEsfuerzoDeLosProfesoresCapituloResponse> {
  return request<GetChaptersEsfuerzoDeLosProfesoresCapituloResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersEsfuerzoDeLosProfesoresCapituloResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews10({ type = "chapter", slug = "esfuerzo-de-los-profesores-capitulo-1" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/esfuerzo-de-los-profesores-capitulo-1/comments — estado observado 200. */
export async function getEsfuerzoDeLosProfesoresCapitulo1Comments({ chapters = "esfuerzo-de-los-profesores-capitulo-1" }: { chapters?: string } = {}): Promise<GetEsfuerzoDeLosProfesoresCapitulo1CommentsResponse> {
  return request<GetEsfuerzoDeLosProfesoresCapitulo1CommentsResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}/comments`, SHAPE_GetEsfuerzoDeLosProfesoresCapitulo1CommentsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/esfuerzo-de-los-profesores — estado observado 200. */
export async function getMangasEsfuerzoDeLosProfesores2({ mangas = "esfuerzo-de-los-profesores" }: { mangas?: string } = {}): Promise<GetMangasEsfuerzoDeLosProfesores2Response> {
  return request<GetMangasEsfuerzoDeLosProfesores2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasEsfuerzoDeLosProfesores2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/esfuerzo-de-los-profesores/reactions — estado observado 200. */
export async function getEsfuerzoDeLosProfesoresReactions2({ mangas = "esfuerzo-de-los-profesores" }: { mangas?: string } = {}): Promise<GetEsfuerzoDeLosProfesoresReactions2Response> {
  return request<GetEsfuerzoDeLosProfesoresReactions2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetEsfuerzoDeLosProfesoresReactions2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/esfuerzo-de-los-profesores/list-stats — estado observado 200. */
export async function getEsfuerzoDeLosProfesoresListStats2({ mangas = "esfuerzo-de-los-profesores", esfuerzoDeLosProfesores = "list-stats" }: { mangas?: string; esfuerzoDeLosProfesores?: string } = {}): Promise<GetEsfuerzoDeLosProfesoresListStats2Response> {
  return request<GetEsfuerzoDeLosProfesoresListStats2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(esfuerzoDeLosProfesores))}`, SHAPE_GetEsfuerzoDeLosProfesoresListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/esfuerzo-de-los-profesores/read-chapters — estado observado 200. */
export async function getEsfuerzoDeLosProfesoresReadChapters2({ mangas = "esfuerzo-de-los-profesores", esfuerzoDeLosProfesores = "read-chapters" }: { mangas?: string; esfuerzoDeLosProfesores?: string } = {}): Promise<GetEsfuerzoDeLosProfesoresReadChapters2Response> {
  return request<GetEsfuerzoDeLosProfesoresReadChapters2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(esfuerzoDeLosProfesores))}`, SHAPE_GetEsfuerzoDeLosProfesoresReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/esfuerzo-de-los-profesores/reviews — estado observado 200. */
export async function getEsfuerzoDeLosProfesoresReviews2({ mangas = "esfuerzo-de-los-profesores" }: { mangas?: string } = {}): Promise<GetEsfuerzoDeLosProfesoresReviews2Response> {
  return request<GetEsfuerzoDeLosProfesoresReviews2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetEsfuerzoDeLosProfesoresReviews2Response, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking9(): Promise<GetApiRanking9Response> {
  return request<GetApiRanking9Response>("/api/ranking", SHAPE_GetApiRanking9Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews11({ type = "manga", slug = "esfuerzo-de-los-profesores" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest6({ lang = "es", type = "all", page = "1" }: { lang?: string; type?: string; page?: string } = {}): Promise<GetChaptersLatest6Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page) }).toString();
  return request<GetChaptersLatest6Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest6Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas25({ order = "views_today", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas25Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas25Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas25Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas26({ order = "views_week", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas26Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas26Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas26Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas27({ order = "views_month", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas27Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas27Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas27Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas28({ order = "new", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas28Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas28Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas28Response, {
    method: "GET",
  });
}

/** GET /api/groups — estado observado 200. */
export async function getApiGroups6(): Promise<GetApiGroups6Response> {
  return request<GetApiGroups6Response>("/api/groups", SHAPE_GetApiGroups6Response, {
    method: "GET",
  });
}

/** GET /api/comments/highlights — estado observado 200. */
export async function getCommentsHighlights6({ tab = "top", limit = "6", lang = "es" }: { tab?: string; limit?: string; lang?: string } = {}): Promise<GetCommentsHighlights6Response> {
  const qs = new URLSearchParams({ "tab": String(tab), "limit": String(limit), "lang": String(lang) }).toString();
  return request<GetCommentsHighlights6Response>(`/api/comments/highlights?${qs}`, SHAPE_GetCommentsHighlights6Response, {
    method: "GET",
  });
}

/** GET /api/mangas/siente-mi-beneficio-sin-censura — estado observado 200. */
export async function getMangasSienteMiBeneficioSinCensura({ mangas = "siente-mi-beneficio-sin-censura" }: { mangas?: string } = {}): Promise<GetMangasSienteMiBeneficioSinCensuraResponse> {
  return request<GetMangasSienteMiBeneficioSinCensuraResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasSienteMiBeneficioSinCensuraResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/siente-mi-beneficio-sin-censura/reactions — estado observado 200. */
export async function getSienteMiBeneficioSinCensuraReactions({ mangas = "siente-mi-beneficio-sin-censura" }: { mangas?: string } = {}): Promise<GetSienteMiBeneficioSinCensuraReactionsResponse> {
  return request<GetSienteMiBeneficioSinCensuraReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetSienteMiBeneficioSinCensuraReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas29({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas29Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas29Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas29Response, {
    method: "GET",
  });
}

/** GET /api/mangas/siente-mi-beneficio-sin-censura/list-stats — estado observado 200. */
export async function getSienteMiBeneficioSinCensuraListStats({ mangas = "siente-mi-beneficio-sin-censura", sienteMiBeneficioSinCensura = "list-stats" }: { mangas?: string; sienteMiBeneficioSinCensura?: string } = {}): Promise<GetSienteMiBeneficioSinCensuraListStatsResponse> {
  return request<GetSienteMiBeneficioSinCensuraListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(sienteMiBeneficioSinCensura))}`, SHAPE_GetSienteMiBeneficioSinCensuraListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/siente-mi-beneficio-sin-censura/read-chapters — estado observado 200. */
export async function getSienteMiBeneficioSinCensuraReadChapters({ mangas = "siente-mi-beneficio-sin-censura", sienteMiBeneficioSinCensura = "read-chapters" }: { mangas?: string; sienteMiBeneficioSinCensura?: string } = {}): Promise<GetSienteMiBeneficioSinCensuraReadChaptersResponse> {
  return request<GetSienteMiBeneficioSinCensuraReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(sienteMiBeneficioSinCensura))}`, SHAPE_GetSienteMiBeneficioSinCensuraReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/siente-mi-beneficio-sin-censura/reviews — estado observado 200. */
export async function getSienteMiBeneficioSinCensuraReviews({ mangas = "siente-mi-beneficio-sin-censura" }: { mangas?: string } = {}): Promise<GetSienteMiBeneficioSinCensuraReviewsResponse> {
  return request<GetSienteMiBeneficioSinCensuraReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetSienteMiBeneficioSinCensuraReviewsResponse, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking10(): Promise<GetApiRanking10Response> {
  return request<GetApiRanking10Response>("/api/ranking", SHAPE_GetApiRanking10Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews12({ type = "manga", slug = "siente-mi-beneficio-sin-censura" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/siente-mi-beneficio-sin-censura-capitulo-1 — estado observado 200. */
export async function getChaptersSienteMiBeneficioSinCensuraCapitulo({ chapters = "siente-mi-beneficio-sin-censura-capitulo-1" }: { chapters?: string } = {}): Promise<GetChaptersSienteMiBeneficioSinCensuraCapituloResponse> {
  return request<GetChaptersSienteMiBeneficioSinCensuraCapituloResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersSienteMiBeneficioSinCensuraCapituloResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews13({ type = "chapter", slug = "siente-mi-beneficio-sin-censura-capitulo-1" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas/siente-mi-beneficio-sin-censura — estado observado 200. */
export async function getMangasSienteMiBeneficioSinCensura2({ mangas = "siente-mi-beneficio-sin-censura" }: { mangas?: string } = {}): Promise<GetMangasSienteMiBeneficioSinCensura2Response> {
  return request<GetMangasSienteMiBeneficioSinCensura2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasSienteMiBeneficioSinCensura2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/siente-mi-beneficio-sin-censura/reactions — estado observado 200. */
export async function getSienteMiBeneficioSinCensuraReactions2({ mangas = "siente-mi-beneficio-sin-censura" }: { mangas?: string } = {}): Promise<GetSienteMiBeneficioSinCensuraReactions2Response> {
  return request<GetSienteMiBeneficioSinCensuraReactions2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetSienteMiBeneficioSinCensuraReactions2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas30({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas30Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas30Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas30Response, {
    method: "GET",
  });
}

/** GET /api/mangas/siente-mi-beneficio-sin-censura/list-stats — estado observado 200. */
export async function getSienteMiBeneficioSinCensuraListStats2({ mangas = "siente-mi-beneficio-sin-censura", sienteMiBeneficioSinCensura = "list-stats" }: { mangas?: string; sienteMiBeneficioSinCensura?: string } = {}): Promise<GetSienteMiBeneficioSinCensuraListStats2Response> {
  return request<GetSienteMiBeneficioSinCensuraListStats2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(sienteMiBeneficioSinCensura))}`, SHAPE_GetSienteMiBeneficioSinCensuraListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/siente-mi-beneficio-sin-censura/read-chapters — estado observado 200. */
export async function getSienteMiBeneficioSinCensuraReadChapters2({ mangas = "siente-mi-beneficio-sin-censura", sienteMiBeneficioSinCensura = "read-chapters" }: { mangas?: string; sienteMiBeneficioSinCensura?: string } = {}): Promise<GetSienteMiBeneficioSinCensuraReadChapters2Response> {
  return request<GetSienteMiBeneficioSinCensuraReadChapters2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(sienteMiBeneficioSinCensura))}`, SHAPE_GetSienteMiBeneficioSinCensuraReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/siente-mi-beneficio-sin-censura/reviews — estado observado 200. */
export async function getSienteMiBeneficioSinCensuraReviews2({ mangas = "siente-mi-beneficio-sin-censura" }: { mangas?: string } = {}): Promise<GetSienteMiBeneficioSinCensuraReviews2Response> {
  return request<GetSienteMiBeneficioSinCensuraReviews2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetSienteMiBeneficioSinCensuraReviews2Response, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking11(): Promise<GetApiRanking11Response> {
  return request<GetApiRanking11Response>("/api/ranking", SHAPE_GetApiRanking11Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews14({ type = "manga", slug = "siente-mi-beneficio-sin-censura" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest7({ lang = "es", type = "all", page = "1" }: { lang?: string; type?: string; page?: string } = {}): Promise<GetChaptersLatest7Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page) }).toString();
  return request<GetChaptersLatest7Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest7Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas31({ order = "views_today", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas31Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas31Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas31Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas32({ order = "views_week", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas32Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas32Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas32Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas33({ order = "views_month", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas33Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas33Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas33Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas34({ order = "new", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas34Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas34Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas34Response, {
    method: "GET",
  });
}

/** GET /api/groups — estado observado 200. */
export async function getApiGroups7(): Promise<GetApiGroups7Response> {
  return request<GetApiGroups7Response>("/api/groups", SHAPE_GetApiGroups7Response, {
    method: "GET",
  });
}

/** GET /api/comments/highlights — estado observado 200. */
export async function getCommentsHighlights7({ tab = "top", limit = "6", lang = "es" }: { tab?: string; limit?: string; lang?: string } = {}): Promise<GetCommentsHighlights7Response> {
  const qs = new URLSearchParams({ "tab": String(tab), "limit": String(limit), "lang": String(lang) }).toString();
  return request<GetCommentsHighlights7Response>(`/api/comments/highlights?${qs}`, SHAPE_GetCommentsHighlights7Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas35({ order = "views", perPage = "6", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas35Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas35Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas35Response, {
    method: "GET",
  });
}

/** GET /api/search — estado observado 200. */
export async function getApiSearch({ lang = "es", q = "Bestias" }: { lang?: string; q?: string } = {}): Promise<GetApiSearchResponse> {
  const qs = new URLSearchParams({ "lang": String(lang), "q": String(q) }).toString();
  return request<GetApiSearchResponse>(`/api/search?${qs}`, SHAPE_GetApiSearchResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/bestias-que-cruzan-la-linea — estado observado 200. */
export async function getMangasBestiasQueCruzanLaLinea({ mangas = "bestias-que-cruzan-la-linea" }: { mangas?: string } = {}): Promise<GetMangasBestiasQueCruzanLaLineaResponse> {
  return request<GetMangasBestiasQueCruzanLaLineaResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasBestiasQueCruzanLaLineaResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/bestias-que-cruzan-la-linea/reactions — estado observado 200. */
export async function getBestiasQueCruzanLaLineaReactions({ mangas = "bestias-que-cruzan-la-linea" }: { mangas?: string } = {}): Promise<GetBestiasQueCruzanLaLineaReactionsResponse> {
  return request<GetBestiasQueCruzanLaLineaReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetBestiasQueCruzanLaLineaReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas36({ genre = "drama", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas36Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas36Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas36Response, {
    method: "GET",
  });
}

/** GET /api/mangas/bestias-que-cruzan-la-linea/list-stats — estado observado 200. */
export async function getBestiasQueCruzanLaLineaListStats({ mangas = "bestias-que-cruzan-la-linea", bestiasQueCruzanLaLinea = "list-stats" }: { mangas?: string; bestiasQueCruzanLaLinea?: string } = {}): Promise<GetBestiasQueCruzanLaLineaListStatsResponse> {
  return request<GetBestiasQueCruzanLaLineaListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(bestiasQueCruzanLaLinea))}`, SHAPE_GetBestiasQueCruzanLaLineaListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/bestias-que-cruzan-la-linea/read-chapters — estado observado 200. */
export async function getBestiasQueCruzanLaLineaReadChapters({ mangas = "bestias-que-cruzan-la-linea", bestiasQueCruzanLaLinea = "read-chapters" }: { mangas?: string; bestiasQueCruzanLaLinea?: string } = {}): Promise<GetBestiasQueCruzanLaLineaReadChaptersResponse> {
  return request<GetBestiasQueCruzanLaLineaReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(bestiasQueCruzanLaLinea))}`, SHAPE_GetBestiasQueCruzanLaLineaReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/bestias-que-cruzan-la-linea/reviews — estado observado 200. */
export async function getBestiasQueCruzanLaLineaReviews({ mangas = "bestias-que-cruzan-la-linea" }: { mangas?: string } = {}): Promise<GetBestiasQueCruzanLaLineaReviewsResponse> {
  return request<GetBestiasQueCruzanLaLineaReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetBestiasQueCruzanLaLineaReviewsResponse, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking12(): Promise<GetApiRanking12Response> {
  return request<GetApiRanking12Response>("/api/ranking", SHAPE_GetApiRanking12Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews15({ type = "manga", slug = "bestias-que-cruzan-la-linea" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/bestias-que-cruzan-la-linea-capitulo-1 — estado observado 200. */
export async function getChaptersBestiasQueCruzanLaLineaCapitulo({ chapters = "bestias-que-cruzan-la-linea-capitulo-1" }: { chapters?: string } = {}): Promise<GetChaptersBestiasQueCruzanLaLineaCapituloResponse> {
  return request<GetChaptersBestiasQueCruzanLaLineaCapituloResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersBestiasQueCruzanLaLineaCapituloResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews16({ type = "chapter", slug = "bestias-que-cruzan-la-linea-capitulo-1" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas/bestias-que-cruzan-la-linea — estado observado 200. */
export async function getMangasBestiasQueCruzanLaLinea2({ mangas = "bestias-que-cruzan-la-linea" }: { mangas?: string } = {}): Promise<GetMangasBestiasQueCruzanLaLinea2Response> {
  return request<GetMangasBestiasQueCruzanLaLinea2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasBestiasQueCruzanLaLinea2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/bestias-que-cruzan-la-linea/reactions — estado observado 200. */
export async function getBestiasQueCruzanLaLineaReactions2({ mangas = "bestias-que-cruzan-la-linea" }: { mangas?: string } = {}): Promise<GetBestiasQueCruzanLaLineaReactions2Response> {
  return request<GetBestiasQueCruzanLaLineaReactions2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetBestiasQueCruzanLaLineaReactions2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas37({ genre = "drama", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas37Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas37Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas37Response, {
    method: "GET",
  });
}

/** GET /api/mangas/bestias-que-cruzan-la-linea/list-stats — estado observado 200. */
export async function getBestiasQueCruzanLaLineaListStats2({ mangas = "bestias-que-cruzan-la-linea", bestiasQueCruzanLaLinea = "list-stats" }: { mangas?: string; bestiasQueCruzanLaLinea?: string } = {}): Promise<GetBestiasQueCruzanLaLineaListStats2Response> {
  return request<GetBestiasQueCruzanLaLineaListStats2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(bestiasQueCruzanLaLinea))}`, SHAPE_GetBestiasQueCruzanLaLineaListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/bestias-que-cruzan-la-linea/read-chapters — estado observado 200. */
export async function getBestiasQueCruzanLaLineaReadChapters2({ mangas = "bestias-que-cruzan-la-linea", bestiasQueCruzanLaLinea = "read-chapters" }: { mangas?: string; bestiasQueCruzanLaLinea?: string } = {}): Promise<GetBestiasQueCruzanLaLineaReadChapters2Response> {
  return request<GetBestiasQueCruzanLaLineaReadChapters2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(bestiasQueCruzanLaLinea))}`, SHAPE_GetBestiasQueCruzanLaLineaReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/bestias-que-cruzan-la-linea/reviews — estado observado 200. */
export async function getBestiasQueCruzanLaLineaReviews2({ mangas = "bestias-que-cruzan-la-linea" }: { mangas?: string } = {}): Promise<GetBestiasQueCruzanLaLineaReviews2Response> {
  return request<GetBestiasQueCruzanLaLineaReviews2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetBestiasQueCruzanLaLineaReviews2Response, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking13(): Promise<GetApiRanking13Response> {
  return request<GetApiRanking13Response>("/api/ranking", SHAPE_GetApiRanking13Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews17({ type = "manga", slug = "bestias-que-cruzan-la-linea" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest8({ lang = "es", type = "all", page = "1" }: { lang?: string; type?: string; page?: string } = {}): Promise<GetChaptersLatest8Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page) }).toString();
  return request<GetChaptersLatest8Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest8Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas38({ order = "views_today", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas38Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas38Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas38Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas39({ order = "views_week", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas39Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas39Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas39Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas40({ order = "views_month", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas40Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas40Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas40Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas41({ order = "new", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas41Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas41Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas41Response, {
    method: "GET",
  });
}

/** GET /api/groups — estado observado 200. */
export async function getApiGroups8(): Promise<GetApiGroups8Response> {
  return request<GetApiGroups8Response>("/api/groups", SHAPE_GetApiGroups8Response, {
    method: "GET",
  });
}

/** GET /api/comments/highlights — estado observado 200. */
export async function getCommentsHighlights8({ tab = "top", limit = "6", lang = "es" }: { tab?: string; limit?: string; lang?: string } = {}): Promise<GetCommentsHighlights8Response> {
  const qs = new URLSearchParams({ "tab": String(tab), "limit": String(limit), "lang": String(lang) }).toString();
  return request<GetCommentsHighlights8Response>(`/api/comments/highlights?${qs}`, SHAPE_GetCommentsHighlights8Response, {
    method: "GET",
  });
}
````
