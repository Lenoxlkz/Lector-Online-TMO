# Sin_nombre__2_.zip — Cliente API TypeScript

Contenido completo del zip, un archivo por sección y en el mismo orden lógico.

## Estructura

```
Sin_nombre__2_.zip
├── package.json
├── tsconfig.json
├── README.md
├── demo.ts
└── api_client.ts
```

## Índice

1. [package.json](#1-package-json) — 241 bytes
2. [tsconfig.json](#2-tsconfig-json) — 319 bytes
3. [README.md](#3-readme-md) — 16,545 bytes
4. [demo.ts](#4-demo-ts) — 32,385 bytes
5. [api_client.ts](#5-api-client-ts) — 292,374 bytes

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
| 1 | GET | /api/mangas/el-villano-se-volvio-loco-por-mi | 200 | ruta: mangas |
| 2 | GET | /api/mangas/el-villano-se-volvio-loco-por-mi/reactions | 200 | ruta: mangas |
| 3 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 4 | GET | /api/mangas/el-villano-se-volvio-loco-por-mi/list-stats | 200 | ruta: mangas, el_villano_se_volvio_loco_por_mi |
| 5 | GET | /api/mangas/el-villano-se-volvio-loco-por-mi/read-chapters | 200 | ruta: mangas, el_villano_se_volvio_loco_por_mi |
| 6 | GET | /api/mangas/el-villano-se-volvio-loco-por-mi/reviews | 200 | ruta: mangas |
| 7 | GET | /api/ranking | 200 | — |
| 8 | POST | /api/views | 204 | cuerpo JSON |
| 9 | GET | /api/chapters/latest?lang=es&type=all&page=1&per_p… | 200 | query: lang, type, page, per_page |
| 10 | GET | /api/chapters/latest?lang=es&type=manhwa&page=1&pe… | 200 | query: lang, type, page, per_page |
| 11 | GET | /api/chapters/latest?lang=es&type=all&page=1&per_p… | 200 | query: lang, type, page, per_page |
| 12 | GET | /api/mangas/musa-erratico | 200 | ruta: mangas |
| 13 | GET | /api/mangas/musa-erratico/reactions | 200 | ruta: mangas |
| 14 | GET | /api/mangas/musa-erratico/list-stats | 200 | ruta: mangas, musa_erratico |
| 15 | GET | /api/mangas/musa-erratico/read-chapters | 200 | ruta: mangas, musa_erratico |
| 16 | GET | /api/mangas/musa-erratico/reviews | 200 | ruta: mangas |
| 17 | GET | /api/ranking | 200 | — |
| 18 | POST | /api/views | 204 | cuerpo JSON |
| 19 | GET | /api/chapters/musa-erratico-capitulo-1-CP0y | 200 | ruta: chapters |
| 20 | POST | /api/views | 204 | cuerpo JSON |
| 21 | POST | /api/chapter-reports/public | 200 | ruta: api · cuerpo JSON |
| 22 | GET | /api/chapters/musa-erratico-capitulo-1-CP0y/comments | 200 | ruta: chapters |
| 23 | GET | /api/mangas/musa-erratico | 200 | ruta: mangas |
| 24 | GET | /api/mangas/musa-erratico/reactions | 200 | ruta: mangas |
| 25 | GET | /api/mangas/musa-erratico/list-stats | 200 | ruta: mangas, musa_erratico |
| 26 | GET | /api/mangas/musa-erratico/read-chapters | 200 | ruta: mangas, musa_erratico |
| 27 | GET | /api/mangas/musa-erratico/reviews | 200 | ruta: mangas |
| 28 | GET | /api/ranking | 200 | — |
| 29 | POST | /api/views | 204 | cuerpo JSON |
| 30 | GET | /api/chapters/latest?lang=es&type=all&page=1&per_p… | 200 | query: lang, type, page, per_page |
| 31 | GET | /api/chapters/latest?lang=es&type=novela&page=1&pe… | 200 | query: lang, type, page, per_page |
| 32 | GET | /api/mangas/you-ling-jiu-dian-novela | 200 | ruta: mangas |
| 33 | GET | /api/mangas/you-ling-jiu-dian-novela/reactions | 200 | ruta: mangas |
| 34 | GET | /api/mangas?genre=fantasia&per_page=14&la… | 200 | query: genre, per_page, lang |
| 35 | GET | /api/mangas/you-ling-jiu-dian-novela/list-stats | 200 | ruta: mangas, you_ling_jiu_dian_novela |
| 36 | GET | /api/mangas/you-ling-jiu-dian-novela/read-chapters | 200 | ruta: mangas, you_ling_jiu_dian_novela |
| 37 | GET | /api/mangas/you-ling-jiu-dian-novela/reviews | 200 | ruta: mangas |
| 38 | GET | /api/ranking | 200 | — |
| 39 | POST | /api/views | 204 | cuerpo JSON |
| 40 | GET | /api/chapters/you-ling-jiu-dian-novela-capitulo-1-kA22 | 200 | ruta: chapters |
| 41 | POST | /api/views | 204 | cuerpo JSON |
| 42 | GET | /api/chapters/you-ling-jiu-dian-novela-capitulo-2-J1Td | 200 | ruta: chapters |
| 43 | GET | /api/chapters/you-ling-jiu-dian-novela-capitulo-1-kA22/comments | 200 | ruta: chapters |
| 44 | GET | /api/chapters/you-ling-jiu-dian-novela-capitulo-2-J1Td | 200 | ruta: chapters |
| 45 | POST | /api/views | 204 | cuerpo JSON |
| 46 | GET | /api/chapters/you-ling-jiu-dian-novela-capitulo-2-J1Td/comments | 200 | ruta: chapters |
| 47 | GET | /api/chapters/you-ling-jiu-dian-novela-capitulo-3-JDeE | 200 | ruta: chapters |
| 48 | GET | /api/chapters/you-ling-jiu-dian-novela-capitulo-3-JDeE | 200 | ruta: chapters |
| 49 | POST | /api/views | 204 | cuerpo JSON |
| 50 | GET | /api/mangas/you-ling-jiu-dian-novela | 200 | ruta: mangas |
| 51 | GET | /api/mangas/you-ling-jiu-dian-novela/reactions | 200 | ruta: mangas |
| 52 | GET | /api/mangas?genre=fantasia&per_page=14&la… | 200 | query: genre, per_page, lang |
| 53 | GET | /api/mangas/you-ling-jiu-dian-novela/list-stats | 200 | ruta: mangas, you_ling_jiu_dian_novela |
| 54 | GET | /api/mangas/you-ling-jiu-dian-novela/read-chapters | 200 | ruta: mangas, you_ling_jiu_dian_novela |
| 55 | GET | /api/mangas/you-ling-jiu-dian-novela/reviews | 200 | ruta: mangas |
| 56 | GET | /api/ranking | 200 | — |
| 57 | POST | /api/views | 204 | cuerpo JSON |
| 58 | GET | /api/mangas-index?letter=A&lang=es… | 200 | query: letter, lang · ruta: api |
| 59 | GET | /api/genres?lang=es… | 200 | query: lang |
| 60 | GET | /api/mangas-index?letter=B&lang=es… | 200 | query: letter, lang · ruta: api |
| 61 | GET | /api/mangas-index?letter=C&lang=es… | 200 | query: letter, lang · ruta: api |
| 62 | GET | /api/mangas-index?letter=D&lang=es… | 200 | query: letter, lang · ruta: api |
| 63 | GET | /api/mangas-index?letter=E&lang=es… | 200 | query: letter, lang · ruta: api |
| 64 | GET | /api/mangas-index?letter=F&lang=es… | 200 | query: letter, lang · ruta: api |
| 65 | GET | /api/mangas-index?letter=G&lang=es… | 200 | query: letter, lang · ruta: api |
| 66 | GET | /api/mangas-index?letter=Q&lang=es… | 200 | query: letter, lang · ruta: api |
| 67 | GET | /api/mangas-index?letter=P&lang=es… | 200 | query: letter, lang · ruta: api |
| 68 | GET | /api/mangas-index?letter=I&lang=es… | 200 | query: letter, lang · ruta: api |
| 69 | GET | /api/chapters/latest?lang=es&type=all&page=1&per_p… | 200 | query: lang, type, page, per_page |
| 70 | GET | /api/chapters/latest?lang=es&type=novela&page=1&pe… | 200 | query: lang, type, page, per_page |
| 71 | GET | /api/mangas/hilos-del-destino-novela | 200 | ruta: mangas |
| 72 | GET | /api/mangas/hilos-del-destino-novela/reactions | 200 | ruta: mangas |
| 73 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 74 | GET | /api/mangas/hilos-del-destino-novela/list-stats | 200 | ruta: mangas, hilos_del_destino_novela |
| 75 | GET | /api/mangas/hilos-del-destino-novela/read-chapters | 200 | ruta: mangas, hilos_del_destino_novela |
| 76 | GET | /api/mangas/hilos-del-destino-novela/reviews | 200 | ruta: mangas |
| 77 | GET | /api/ranking | 200 | — |
| 78 | POST | /api/views | 204 | cuerpo JSON |
| 79 | GET | /api/chapters/hilos-del-destino-novela-capitulo-0-m852 | 200 | ruta: chapters |
| 80 | POST | /api/views | 204 | cuerpo JSON |
| 81 | GET | /api/mangas?genre=romance&per_page=30&ord… | 200 | query: genre, per_page, order, lang |
| 82 | GET | /api/mangas/hilos-del-destino-novela | 200 | ruta: mangas |
| 83 | GET | /api/mangas/hilos-del-destino-novela/reactions | 200 | ruta: mangas |
| 84 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 85 | GET | /api/mangas/hilos-del-destino-novela/list-stats | 200 | ruta: mangas, hilos_del_destino_novela |
| 86 | GET | /api/mangas/hilos-del-destino-novela/read-chapters | 200 | ruta: mangas, hilos_del_destino_novela |
| 87 | GET | /api/mangas/hilos-del-destino-novela/reviews | 200 | ruta: mangas |
| 88 | GET | /api/ranking | 200 | — |
| 89 | POST | /api/views | 204 | cuerpo JSON |
| 90 | GET | /api/chapters/hilos-del-destino-novela-capitulo-0-m852 | 200 | ruta: chapters |
| 91 | POST | /api/views | 204 | cuerpo JSON |
| 92 | GET | /api/mangas?genre=romance&per_page=30&ord… | 200 | query: genre, per_page, order, lang |
| 93 | GET | /api/mangas/hilos-del-destino-novela | 200 | ruta: mangas |
| 94 | GET | /api/mangas/hilos-del-destino-novela/reactions | 200 | ruta: mangas |
| 95 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 96 | GET | /api/mangas/hilos-del-destino-novela/list-stats | 200 | ruta: mangas, hilos_del_destino_novela |
| 97 | GET | /api/mangas/hilos-del-destino-novela/read-chapters | 200 | ruta: mangas, hilos_del_destino_novela |
| 98 | GET | /api/mangas/hilos-del-destino-novela/reviews | 200 | ruta: mangas |
| 99 | GET | /api/ranking | 200 | — |
| 100 | POST | /api/views | 204 | cuerpo JSON |
| 101 | GET | /api/chapters/latest?lang=es&type=novela&page=1&pe… | 200 | query: lang, type, page, per_page |
| 102 | GET | /api/mangas/cuarenta-milenios-de-cultivo-novela | 200 | ruta: mangas |
| 103 | GET | /api/mangas/cuarenta-milenios-de-cultivo-novela/reactions | 200 | ruta: mangas |
| 104 | GET | /api/mangas?genre=seinen&per_page=14&lang… | 200 | query: genre, per_page, lang |
| 105 | GET | /api/mangas/cuarenta-milenios-de-cultivo-novela/list-stats | 200 | ruta: mangas, cuarenta_milenios_de_cultivo_novela |
| 106 | GET | /api/mangas/cuarenta-milenios-de-cultivo-novela/read-chapters | 200 | ruta: mangas, cuarenta_milenios_de_cultivo_novela |
| 107 | GET | /api/mangas/cuarenta-milenios-de-cultivo-novela/reviews | 200 | ruta: mangas |
| 108 | GET | /api/ranking | 200 | — |
| 109 | POST | /api/views | 204 | cuerpo JSON |
| 110 | GET | /api/mangas/cuarenta-milenios-de-cultivo-novela/comments | 200 | ruta: mangas |
| 111 | GET | /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-1-zyqR | 200 | ruta: chapters |
| 112 | POST | /api/views | 204 | cuerpo JSON |
| 113 | GET | /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-2-nvCR | 200 | ruta: chapters |
| 114 | POST | /api/views | 204 | cuerpo JSON |
| 115 | GET | /api/mangas/cuarenta-milenios-de-cultivo-novela | 200 | ruta: mangas |
| 116 | GET | /api/mangas/cuarenta-milenios-de-cultivo-novela/reactions | 200 | ruta: mangas |
| 117 | GET | /api/mangas?genre=seinen&per_page=14&lang… | 200 | query: genre, per_page, lang |
| 118 | GET | /api/mangas/cuarenta-milenios-de-cultivo-novela/list-stats | 200 | ruta: mangas, cuarenta_milenios_de_cultivo_novela |
| 119 | GET | /api/mangas/cuarenta-milenios-de-cultivo-novela/read-chapters | 200 | ruta: mangas, cuarenta_milenios_de_cultivo_novela |
| 120 | GET | /api/mangas/cuarenta-milenios-de-cultivo-novela/reviews | 200 | ruta: mangas |
| 121 | GET | /api/ranking | 200 | — |
| 122 | POST | /api/views | 204 | cuerpo JSON |
| 123 | GET | /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-2-nvCR | 200 | ruta: chapters |
| 124 | POST | /api/views | 204 | cuerpo JSON |
| 125 | GET | /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-1-zyqR | 200 | ruta: chapters |
| 126 | POST | /api/views | 204 | cuerpo JSON |
| 127 | GET | /api/mangas/cuarenta-milenios-de-cultivo-novela | 200 | ruta: mangas |
| 128 | GET | /api/mangas/cuarenta-milenios-de-cultivo-novela/reactions | 200 | ruta: mangas |
| 129 | GET | /api/mangas?genre=seinen&per_page=14&lang… | 200 | query: genre, per_page, lang |
| 130 | GET | /api/mangas/cuarenta-milenios-de-cultivo-novela/list-stats | 200 | ruta: mangas, cuarenta_milenios_de_cultivo_novela |
| 131 | GET | /api/mangas/cuarenta-milenios-de-cultivo-novela/read-chapters | 200 | ruta: mangas, cuarenta_milenios_de_cultivo_novela |
| 132 | GET | /api/mangas/cuarenta-milenios-de-cultivo-novela/reviews | 200 | ruta: mangas |
| 133 | GET | /api/ranking | 200 | — |
| 134 | POST | /api/views | 204 | cuerpo JSON |
| 135 | GET | /api/chapters/latest?lang=es&type=novela&page=1&pe… | 200 | query: lang, type, page, per_page |
| 136 | GET | /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela | 200 | ruta: mangas |
| 137 | GET | /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/reactions | 200 | ruta: mangas |
| 138 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 139 | GET | /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/list-stats | 200 | ruta: mangas, urban_tengo_un_buzon_espaciotemporal_y_puedo_escribirle_a_mi_yo_del_pasado_novela |
| 140 | GET | /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/read-chapters | 200 | ruta: mangas, urban_tengo_un_buzon_espaciotemporal_y_puedo_escribirle_a_mi_yo_del_pasado_novela |
| 141 | GET | /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/reviews | 200 | ruta: mangas |
| 142 | GET | /api/ranking | 200 | — |
| 143 | POST | /api/views | 204 | cuerpo JSON |
| 144 | GET | /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/comments | 200 | ruta: mangas |
| 145 | GET | /api/chapters/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela-capitulo-1-0ig4 | 200 | ruta: chapters |
| 146 | POST | /api/views | 204 | cuerpo JSON |
| 147 | GET | /api/chapters/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela-capitulo-2-d3Mv | 200 | ruta: chapters |
| 148 | POST | /api/views | 204 | cuerpo JSON |
| 149 | GET | /api/groups | 200 | — |
| 150 | GET | /api/groups/insomnio-colectivo | 200 | ruta: groups |
| 151 | GET | /api/mangas/regresion-del-heredero-del-clan-yong | 200 | ruta: mangas |
| 152 | GET | /api/mangas/regresion-del-heredero-del-clan-yong/reactions | 200 | ruta: mangas |
| 153 | GET | /api/mangas?genre=drama&per_page=14&lang=… | 200 | query: genre, per_page, lang |
| 154 | GET | /api/mangas/regresion-del-heredero-del-clan-yong/list-stats | 200 | ruta: mangas, regresion_del_heredero_del_clan_yong |
| 155 | GET | /api/mangas/regresion-del-heredero-del-clan-yong/read-chapters | 200 | ruta: mangas, regresion_del_heredero_del_clan_yong |
| 156 | GET | /api/mangas/regresion-del-heredero-del-clan-yong/reviews | 200 | ruta: mangas |
| 157 | GET | /api/ranking | 200 | — |
| 158 | POST | /api/views | 204 | cuerpo JSON |
| 159 | GET | /api/chapters/regresion-del-heredero-del-clan-yong-capitulo-1 | 200 | ruta: chapters |
| 160 | POST | /api/views | 204 | cuerpo JSON |
| 161 | GET | /api/chapters/regresion-del-heredero-del-clan-yong-capitulo-1/comments | 200 | ruta: chapters |
| 162 | GET | /api/mangas/regresion-del-heredero-del-clan-yong | 200 | ruta: mangas |
| 163 | GET | /api/mangas/regresion-del-heredero-del-clan-yong/reactions | 200 | ruta: mangas |
| 164 | GET | /api/mangas?genre=drama&per_page=14&lang=… | 200 | query: genre, per_page, lang |
| 165 | GET | /api/mangas/regresion-del-heredero-del-clan-yong/list-stats | 200 | ruta: mangas, regresion_del_heredero_del_clan_yong |
| 166 | GET | /api/mangas/regresion-del-heredero-del-clan-yong/read-chapters | 200 | ruta: mangas, regresion_del_heredero_del_clan_yong |
| 167 | GET | /api/mangas/regresion-del-heredero-del-clan-yong/reviews | 200 | ruta: mangas |
| 168 | GET | /api/ranking | 200 | — |
| 169 | POST | /api/views | 204 | cuerpo JSON |
| 170 | GET | /api/groups/insomnio-colectivo | 200 | ruta: groups |
| 171 | GET | /api/groups | 200 | — |
| 172 | GET | /api/groups/shadow-scan | 200 | ruta: groups |
| 173 | GET | /api/groups | 200 | — |
| 174 | GET | /api/groups/scan-solecito | 200 | ruta: groups |
| 175 | GET | /api/chapters/latest?lang=es&type=all&page=1… | 200 | query: lang, type, page |
| 176 | GET | /api/mangas?order=views_today&per_page=12… | 200 | query: order, per_page, lang |
| 177 | GET | /api/mangas?order=views_week&per_page=12&… | 200 | query: order, per_page, lang |
| 178 | GET | /api/mangas?order=views_month&per_page=12… | 200 | query: order, per_page, lang |
| 179 | GET | /api/mangas?order=new&per_page=12&lang=es… | 200 | query: order, per_page, lang |
| 180 | GET | /api/groups | 200 | — |
| 181 | GET | /api/comments/highlights?tab=top&limit=6&lang=es… | 200 | query: tab, limit, lang |

## Autenticación detectada

- No se detectaron credenciales en el tráfico capturado.

## Notas

- Los valores observados (query, segmentos de ruta y cuerpo) van como **valores por defecto** de cada función: sobrescríbelos al llamar (p. ej. `get_v1_products(limit="10")`).
- Los endpoints con estado **204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204** responden sin cuerpo: la función devuelve `None`/`null` sin intentar leer la respuesta.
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
  getMangasElVillanoSeVolvioLocoPorMi,
  getElVillanoSeVolvioLocoPorMiReactions,
  getApiMangas,
  getElVillanoSeVolvioLocoPorMiListStats,
  getElVillanoSeVolvioLocoPorMiReadChapters,
  getElVillanoSeVolvioLocoPorMiReviews,
  getApiRanking,
  postApiViews,
  getChaptersLatest,
  getChaptersLatest2,
  getChaptersLatest3,
  getMangasMusaErratico,
  getMusaErraticoReactions,
  getMusaErraticoListStats,
  getMusaErraticoReadChapters,
  getMusaErraticoReviews,
  getApiRanking2,
  postApiViews2,
  getChaptersMusaErraticoCapitulo1CP0y,
  postApiViews3,
  postChapterReportsPublic,
  getMusaErraticoCapitulo1CP0yComments,
  getMangasMusaErratico2,
  getMusaErraticoReactions2,
  getMusaErraticoListStats2,
  getMusaErraticoReadChapters2,
  getMusaErraticoReviews2,
  getApiRanking3,
  postApiViews4,
  getChaptersLatest4,
  getChaptersLatest5,
  getMangasYouLingJiuDianNovela,
  getYouLingJiuDianNovelaReactions,
  getApiMangas2,
  getYouLingJiuDianNovelaListStats,
  getYouLingJiuDianNovelaReadChapters,
  getYouLingJiuDianNovelaReviews,
  getApiRanking4,
  postApiViews5,
  getChaptersYouLingJiuDianNovelaCapitulo1KA22,
  postApiViews6,
  getChaptersYouLingJiuDianNovelaCapitulo2J1Td,
  getYouLingJiuDianNovelaCapitulo1KA22Comments,
  getChaptersYouLingJiuDianNovelaCapitulo2J1Td2,
  postApiViews7,
  getYouLingJiuDianNovelaCapitulo2J1TdComments,
  getChaptersYouLingJiuDianNovelaCapitulo3JDeE,
  getChaptersYouLingJiuDianNovelaCapitulo3JDeE2,
  postApiViews8,
  getMangasYouLingJiuDianNovela2,
  getYouLingJiuDianNovelaReactions2,
  getApiMangas3,
  getYouLingJiuDianNovelaListStats2,
  getYouLingJiuDianNovelaReadChapters2,
  getYouLingJiuDianNovelaReviews2,
  getApiRanking5,
  postApiViews9,
  getApiMangasIndex,
  getApiGenres,
  getApiMangasIndex2,
  getApiMangasIndex3,
  getApiMangasIndex4,
  getApiMangasIndex5,
  getApiMangasIndex6,
  getApiMangasIndex7,
  getApiMangasIndex8,
  getApiMangasIndex9,
  getApiMangasIndex10,
  getChaptersLatest6,
  getChaptersLatest7,
  getMangasHilosDelDestinoNovela,
  getHilosDelDestinoNovelaReactions,
  getApiMangas4,
  getHilosDelDestinoNovelaListStats,
  getHilosDelDestinoNovelaReadChapters,
  getHilosDelDestinoNovelaReviews,
  getApiRanking6,
  postApiViews10,
  getChaptersHilosDelDestinoNovelaCapitulo0M852,
  postApiViews11,
  getApiMangas5,
  getMangasHilosDelDestinoNovela2,
  getHilosDelDestinoNovelaReactions2,
  getApiMangas6,
  getHilosDelDestinoNovelaListStats2,
  getHilosDelDestinoNovelaReadChapters2,
  getHilosDelDestinoNovelaReviews2,
  getApiRanking7,
  postApiViews12,
  getChaptersHilosDelDestinoNovelaCapitulo0M8522,
  postApiViews13,
  getApiMangas7,
  getMangasHilosDelDestinoNovela3,
  getHilosDelDestinoNovelaReactions3,
  getApiMangas8,
  getHilosDelDestinoNovelaListStats3,
  getHilosDelDestinoNovelaReadChapters3,
  getHilosDelDestinoNovelaReviews3,
  getApiRanking8,
  postApiViews14,
  getChaptersLatest8,
  getMangasCuarentaMileniosDeCultivoNovela,
  getCuarentaMileniosDeCultivoNovelaReactions,
  getApiMangas9,
  getCuarentaMileniosDeCultivoNovelaListStats,
  getCuarentaMileniosDeCultivoNovelaReadChapters,
  getCuarentaMileniosDeCultivoNovelaReviews,
  getApiRanking9,
  postApiViews15,
  getCuarentaMileniosDeCultivoNovelaComments,
  getChaptersCuarentaMileniosDeCultivoNovelaCapitulo1ZyqR,
  postApiViews16,
  getChaptersCuarentaMileniosDeCultivoNovelaCapitulo2NvCR,
  postApiViews17,
  getMangasCuarentaMileniosDeCultivoNovela2,
  getCuarentaMileniosDeCultivoNovelaReactions2,
  getApiMangas10,
  getCuarentaMileniosDeCultivoNovelaListStats2,
  getCuarentaMileniosDeCultivoNovelaReadChapters2,
  getCuarentaMileniosDeCultivoNovelaReviews2,
  getApiRanking10,
  postApiViews18,
  getChaptersCuarentaMileniosDeCultivoNovelaCapitulo2NvCR2,
  postApiViews19,
  getChaptersCuarentaMileniosDeCultivoNovelaCapitulo1ZyqR2,
  postApiViews20,
  getMangasCuarentaMileniosDeCultivoNovela3,
  getCuarentaMileniosDeCultivoNovelaReactions3,
  getApiMangas11,
  getCuarentaMileniosDeCultivoNovelaListStats3,
  getCuarentaMileniosDeCultivoNovelaReadChapters3,
  getCuarentaMileniosDeCultivoNovelaReviews3,
  getApiRanking11,
  postApiViews21,
  getChaptersLatest9,
  getMangasUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovela,
  getUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReactions,
  getApiMangas12,
  getUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaListStats,
  getUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReadChapters,
  getUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReviews,
  getApiRanking12,
  postApiViews22,
  getUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaComments,
  getChaptersUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCapitulo10ig4,
  postApiViews23,
  getChaptersUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCapitulo2D3Mv,
  postApiViews24,
  getApiGroups,
  getGroupsInsomnioColectivo,
  getMangasRegresionDelHerederoDelClanYong,
  getRegresionDelHerederoDelClanYongReactions,
  getApiMangas13,
  getRegresionDelHerederoDelClanYongListStats,
  getRegresionDelHerederoDelClanYongReadChapters,
  getRegresionDelHerederoDelClanYongReviews,
  getApiRanking13,
  postApiViews25,
  getChaptersRegresionDelHerederoDelClanYongCapitulo,
  postApiViews26,
  getRegresionDelHerederoDelClanYongCapitulo1Comments,
  getMangasRegresionDelHerederoDelClanYong2,
  getRegresionDelHerederoDelClanYongReactions2,
  getApiMangas14,
  getRegresionDelHerederoDelClanYongListStats2,
  getRegresionDelHerederoDelClanYongReadChapters2,
  getRegresionDelHerederoDelClanYongReviews2,
  getApiRanking14,
  postApiViews27,
  getGroupsInsomnioColectivo2,
  getApiGroups2,
  getGroupsShadowScan,
  getApiGroups3,
  getGroupsScanSolecito,
  getChaptersLatest10,
  getApiMangas15,
  getApiMangas16,
  getApiMangas17,
  getApiMangas18,
  getApiGroups4,
  getCommentsHighlights,
} from "./api_client.js";

async function main(): Promise<void> {
  const endpoints: Array<[string, () => Promise<unknown>]> = [
  ["GET /api/mangas/el-villano-se-volvio-loco-por-mi", () => getMangasElVillanoSeVolvioLocoPorMi({ mangas: "el-villano-se-volvio-loco-por-mi" })],
  ["GET /api/mangas/el-villano-se-volvio-loco-por-mi/reactions", () => getElVillanoSeVolvioLocoPorMiReactions({ mangas: "el-villano-se-volvio-loco-por-mi" })],
  ["GET /api/mangas", () => getApiMangas({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/el-villano-se-volvio-loco-por-mi/list-stats", () => getElVillanoSeVolvioLocoPorMiListStats({ mangas: "el-villano-se-volvio-loco-por-mi", elVillanoSeVolvioLocoPorMi: "list-stats" })],
  ["GET /api/mangas/el-villano-se-volvio-loco-por-mi/read-chapters", () => getElVillanoSeVolvioLocoPorMiReadChapters({ mangas: "el-villano-se-volvio-loco-por-mi", elVillanoSeVolvioLocoPorMi: "read-chapters" })],
  ["GET /api/mangas/el-villano-se-volvio-loco-por-mi/reviews", () => getElVillanoSeVolvioLocoPorMiReviews({ mangas: "el-villano-se-volvio-loco-por-mi" })],
  ["GET /api/ranking", () => getApiRanking()],
  ["POST /api/views", () => postApiViews({ type: "manga", slug: "el-villano-se-volvio-loco-por-mi" })],
  ["GET /api/chapters/latest", () => getChaptersLatest({ lang: "es", type: "all", page: "1", perPage: "24" })],
  ["GET /api/chapters/latest", () => getChaptersLatest2({ lang: "es", type: "manhwa", page: "1", perPage: "24" })],
  ["GET /api/chapters/latest", () => getChaptersLatest3({ lang: "es", type: "all", page: "1", perPage: "24" })],
  ["GET /api/mangas/musa-erratico", () => getMangasMusaErratico({ mangas: "musa-erratico" })],
  ["GET /api/mangas/musa-erratico/reactions", () => getMusaErraticoReactions({ mangas: "musa-erratico" })],
  ["GET /api/mangas/musa-erratico/list-stats", () => getMusaErraticoListStats({ mangas: "musa-erratico", musaErratico: "list-stats" })],
  ["GET /api/mangas/musa-erratico/read-chapters", () => getMusaErraticoReadChapters({ mangas: "musa-erratico", musaErratico: "read-chapters" })],
  ["GET /api/mangas/musa-erratico/reviews", () => getMusaErraticoReviews({ mangas: "musa-erratico" })],
  ["GET /api/ranking", () => getApiRanking2()],
  ["POST /api/views", () => postApiViews2({ type: "manga", slug: "musa-erratico" })],
  ["GET /api/chapters/musa-erratico-capitulo-1-CP0y", () => getChaptersMusaErraticoCapitulo1CP0y({ chapters: "musa-erratico-capitulo-1-CP0y" })],
  ["POST /api/views", () => postApiViews3({ type: "chapter", slug: "musa-erratico-capitulo-1-CP0y" })],
  ["POST /api/chapter-reports/public", () => postChapterReportsPublic({ api: "chapter-reports", chapterSlug: "musa-erratico-capitulo-1-CP0y", type: "images", auto: true })],
  ["GET /api/chapters/musa-erratico-capitulo-1-CP0y/comments", () => getMusaErraticoCapitulo1CP0yComments({ chapters: "musa-erratico-capitulo-1-CP0y" })],
  ["GET /api/mangas/musa-erratico", () => getMangasMusaErratico2({ mangas: "musa-erratico" })],
  ["GET /api/mangas/musa-erratico/reactions", () => getMusaErraticoReactions2({ mangas: "musa-erratico" })],
  ["GET /api/mangas/musa-erratico/list-stats", () => getMusaErraticoListStats2({ mangas: "musa-erratico", musaErratico: "list-stats" })],
  ["GET /api/mangas/musa-erratico/read-chapters", () => getMusaErraticoReadChapters2({ mangas: "musa-erratico", musaErratico: "read-chapters" })],
  ["GET /api/mangas/musa-erratico/reviews", () => getMusaErraticoReviews2({ mangas: "musa-erratico" })],
  ["GET /api/ranking", () => getApiRanking3()],
  ["POST /api/views", () => postApiViews4({ type: "manga", slug: "musa-erratico" })],
  ["GET /api/chapters/latest", () => getChaptersLatest4({ lang: "es", type: "all", page: "1", perPage: "24" })],
  ["GET /api/chapters/latest", () => getChaptersLatest5({ lang: "es", type: "novela", page: "1", perPage: "24" })],
  ["GET /api/mangas/you-ling-jiu-dian-novela", () => getMangasYouLingJiuDianNovela({ mangas: "you-ling-jiu-dian-novela" })],
  ["GET /api/mangas/you-ling-jiu-dian-novela/reactions", () => getYouLingJiuDianNovelaReactions({ mangas: "you-ling-jiu-dian-novela" })],
  ["GET /api/mangas", () => getApiMangas2({ genre: "fantasia", perPage: "14", lang: "es" })],
  ["GET /api/mangas/you-ling-jiu-dian-novela/list-stats", () => getYouLingJiuDianNovelaListStats({ mangas: "you-ling-jiu-dian-novela", youLingJiuDianNovela: "list-stats" })],
  ["GET /api/mangas/you-ling-jiu-dian-novela/read-chapters", () => getYouLingJiuDianNovelaReadChapters({ mangas: "you-ling-jiu-dian-novela", youLingJiuDianNovela: "read-chapters" })],
  ["GET /api/mangas/you-ling-jiu-dian-novela/reviews", () => getYouLingJiuDianNovelaReviews({ mangas: "you-ling-jiu-dian-novela" })],
  ["GET /api/ranking", () => getApiRanking4()],
  ["POST /api/views", () => postApiViews5({ type: "manga", slug: "you-ling-jiu-dian-novela" })],
  ["GET /api/chapters/you-ling-jiu-dian-novela-capitulo-1-kA22", () => getChaptersYouLingJiuDianNovelaCapitulo1KA22({ chapters: "you-ling-jiu-dian-novela-capitulo-1-kA22" })],
  ["POST /api/views", () => postApiViews6({ type: "chapter", slug: "you-ling-jiu-dian-novela-capitulo-1-kA22" })],
  ["GET /api/chapters/you-ling-jiu-dian-novela-capitulo-2-J1Td", () => getChaptersYouLingJiuDianNovelaCapitulo2J1Td({ chapters: "you-ling-jiu-dian-novela-capitulo-2-J1Td" })],
  ["GET /api/chapters/you-ling-jiu-dian-novela-capitulo-1-kA22/comments", () => getYouLingJiuDianNovelaCapitulo1KA22Comments({ chapters: "you-ling-jiu-dian-novela-capitulo-1-kA22" })],
  ["GET /api/chapters/you-ling-jiu-dian-novela-capitulo-2-J1Td", () => getChaptersYouLingJiuDianNovelaCapitulo2J1Td2({ chapters: "you-ling-jiu-dian-novela-capitulo-2-J1Td" })],
  ["POST /api/views", () => postApiViews7({ type: "chapter", slug: "you-ling-jiu-dian-novela-capitulo-2-J1Td" })],
  ["GET /api/chapters/you-ling-jiu-dian-novela-capitulo-2-J1Td/comments", () => getYouLingJiuDianNovelaCapitulo2J1TdComments({ chapters: "you-ling-jiu-dian-novela-capitulo-2-J1Td" })],
  ["GET /api/chapters/you-ling-jiu-dian-novela-capitulo-3-JDeE", () => getChaptersYouLingJiuDianNovelaCapitulo3JDeE({ chapters: "you-ling-jiu-dian-novela-capitulo-3-JDeE" })],
  ["GET /api/chapters/you-ling-jiu-dian-novela-capitulo-3-JDeE", () => getChaptersYouLingJiuDianNovelaCapitulo3JDeE2({ chapters: "you-ling-jiu-dian-novela-capitulo-3-JDeE" })],
  ["POST /api/views", () => postApiViews8({ type: "chapter", slug: "you-ling-jiu-dian-novela-capitulo-3-JDeE" })],
  ["GET /api/mangas/you-ling-jiu-dian-novela", () => getMangasYouLingJiuDianNovela2({ mangas: "you-ling-jiu-dian-novela" })],
  ["GET /api/mangas/you-ling-jiu-dian-novela/reactions", () => getYouLingJiuDianNovelaReactions2({ mangas: "you-ling-jiu-dian-novela" })],
  ["GET /api/mangas", () => getApiMangas3({ genre: "fantasia", perPage: "14", lang: "es" })],
  ["GET /api/mangas/you-ling-jiu-dian-novela/list-stats", () => getYouLingJiuDianNovelaListStats2({ mangas: "you-ling-jiu-dian-novela", youLingJiuDianNovela: "list-stats" })],
  ["GET /api/mangas/you-ling-jiu-dian-novela/read-chapters", () => getYouLingJiuDianNovelaReadChapters2({ mangas: "you-ling-jiu-dian-novela", youLingJiuDianNovela: "read-chapters" })],
  ["GET /api/mangas/you-ling-jiu-dian-novela/reviews", () => getYouLingJiuDianNovelaReviews2({ mangas: "you-ling-jiu-dian-novela" })],
  ["GET /api/ranking", () => getApiRanking5()],
  ["POST /api/views", () => postApiViews9({ type: "manga", slug: "you-ling-jiu-dian-novela" })],
  ["GET /api/mangas-index", () => getApiMangasIndex({ letter: "A", lang: "es", api: "mangas-index" })],
  ["GET /api/genres", () => getApiGenres({ lang: "es" })],
  ["GET /api/mangas-index", () => getApiMangasIndex2({ letter: "B", lang: "es", api: "mangas-index" })],
  ["GET /api/mangas-index", () => getApiMangasIndex3({ letter: "C", lang: "es", api: "mangas-index" })],
  ["GET /api/mangas-index", () => getApiMangasIndex4({ letter: "D", lang: "es", api: "mangas-index" })],
  ["GET /api/mangas-index", () => getApiMangasIndex5({ letter: "E", lang: "es", api: "mangas-index" })],
  ["GET /api/mangas-index", () => getApiMangasIndex6({ letter: "F", lang: "es", api: "mangas-index" })],
  ["GET /api/mangas-index", () => getApiMangasIndex7({ letter: "G", lang: "es", api: "mangas-index" })],
  ["GET /api/mangas-index", () => getApiMangasIndex8({ letter: "Q", lang: "es", api: "mangas-index" })],
  ["GET /api/mangas-index", () => getApiMangasIndex9({ letter: "P", lang: "es", api: "mangas-index" })],
  ["GET /api/mangas-index", () => getApiMangasIndex10({ letter: "I", lang: "es", api: "mangas-index" })],
  ["GET /api/chapters/latest", () => getChaptersLatest6({ lang: "es", type: "all", page: "1", perPage: "24" })],
  ["GET /api/chapters/latest", () => getChaptersLatest7({ lang: "es", type: "novela", page: "1", perPage: "24" })],
  ["GET /api/mangas/hilos-del-destino-novela", () => getMangasHilosDelDestinoNovela({ mangas: "hilos-del-destino-novela" })],
  ["GET /api/mangas/hilos-del-destino-novela/reactions", () => getHilosDelDestinoNovelaReactions({ mangas: "hilos-del-destino-novela" })],
  ["GET /api/mangas", () => getApiMangas4({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/hilos-del-destino-novela/list-stats", () => getHilosDelDestinoNovelaListStats({ mangas: "hilos-del-destino-novela", hilosDelDestinoNovela: "list-stats" })],
  ["GET /api/mangas/hilos-del-destino-novela/read-chapters", () => getHilosDelDestinoNovelaReadChapters({ mangas: "hilos-del-destino-novela", hilosDelDestinoNovela: "read-chapters" })],
  ["GET /api/mangas/hilos-del-destino-novela/reviews", () => getHilosDelDestinoNovelaReviews({ mangas: "hilos-del-destino-novela" })],
  ["GET /api/ranking", () => getApiRanking6()],
  ["POST /api/views", () => postApiViews10({ type: "manga", slug: "hilos-del-destino-novela" })],
  ["GET /api/chapters/hilos-del-destino-novela-capitulo-0-m852", () => getChaptersHilosDelDestinoNovelaCapitulo0M852({ chapters: "hilos-del-destino-novela-capitulo-0-m852" })],
  ["POST /api/views", () => postApiViews11({ type: "chapter", slug: "hilos-del-destino-novela-capitulo-0-m852" })],
  ["GET /api/mangas", () => getApiMangas5({ genre: "romance", perPage: "30", order: "views", lang: "es" })],
  ["GET /api/mangas/hilos-del-destino-novela", () => getMangasHilosDelDestinoNovela2({ mangas: "hilos-del-destino-novela" })],
  ["GET /api/mangas/hilos-del-destino-novela/reactions", () => getHilosDelDestinoNovelaReactions2({ mangas: "hilos-del-destino-novela" })],
  ["GET /api/mangas", () => getApiMangas6({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/hilos-del-destino-novela/list-stats", () => getHilosDelDestinoNovelaListStats2({ mangas: "hilos-del-destino-novela", hilosDelDestinoNovela: "list-stats" })],
  ["GET /api/mangas/hilos-del-destino-novela/read-chapters", () => getHilosDelDestinoNovelaReadChapters2({ mangas: "hilos-del-destino-novela", hilosDelDestinoNovela: "read-chapters" })],
  ["GET /api/mangas/hilos-del-destino-novela/reviews", () => getHilosDelDestinoNovelaReviews2({ mangas: "hilos-del-destino-novela" })],
  ["GET /api/ranking", () => getApiRanking7()],
  ["POST /api/views", () => postApiViews12({ type: "manga", slug: "hilos-del-destino-novela" })],
  ["GET /api/chapters/hilos-del-destino-novela-capitulo-0-m852", () => getChaptersHilosDelDestinoNovelaCapitulo0M8522({ chapters: "hilos-del-destino-novela-capitulo-0-m852" })],
  ["POST /api/views", () => postApiViews13({ type: "chapter", slug: "hilos-del-destino-novela-capitulo-0-m852" })],
  ["GET /api/mangas", () => getApiMangas7({ genre: "romance", perPage: "30", order: "views", lang: "es" })],
  ["GET /api/mangas/hilos-del-destino-novela", () => getMangasHilosDelDestinoNovela3({ mangas: "hilos-del-destino-novela" })],
  ["GET /api/mangas/hilos-del-destino-novela/reactions", () => getHilosDelDestinoNovelaReactions3({ mangas: "hilos-del-destino-novela" })],
  ["GET /api/mangas", () => getApiMangas8({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/hilos-del-destino-novela/list-stats", () => getHilosDelDestinoNovelaListStats3({ mangas: "hilos-del-destino-novela", hilosDelDestinoNovela: "list-stats" })],
  ["GET /api/mangas/hilos-del-destino-novela/read-chapters", () => getHilosDelDestinoNovelaReadChapters3({ mangas: "hilos-del-destino-novela", hilosDelDestinoNovela: "read-chapters" })],
  ["GET /api/mangas/hilos-del-destino-novela/reviews", () => getHilosDelDestinoNovelaReviews3({ mangas: "hilos-del-destino-novela" })],
  ["GET /api/ranking", () => getApiRanking8()],
  ["POST /api/views", () => postApiViews14({ type: "manga", slug: "hilos-del-destino-novela" })],
  ["GET /api/chapters/latest", () => getChaptersLatest8({ lang: "es", type: "novela", page: "1", perPage: "24" })],
  ["GET /api/mangas/cuarenta-milenios-de-cultivo-novela", () => getMangasCuarentaMileniosDeCultivoNovela({ mangas: "cuarenta-milenios-de-cultivo-novela" })],
  ["GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reactions", () => getCuarentaMileniosDeCultivoNovelaReactions({ mangas: "cuarenta-milenios-de-cultivo-novela" })],
  ["GET /api/mangas", () => getApiMangas9({ genre: "seinen", perPage: "14", lang: "es" })],
  ["GET /api/mangas/cuarenta-milenios-de-cultivo-novela/list-stats", () => getCuarentaMileniosDeCultivoNovelaListStats({ mangas: "cuarenta-milenios-de-cultivo-novela", cuarentaMileniosDeCultivoNovela: "list-stats" })],
  ["GET /api/mangas/cuarenta-milenios-de-cultivo-novela/read-chapters", () => getCuarentaMileniosDeCultivoNovelaReadChapters({ mangas: "cuarenta-milenios-de-cultivo-novela", cuarentaMileniosDeCultivoNovela: "read-chapters" })],
  ["GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reviews", () => getCuarentaMileniosDeCultivoNovelaReviews({ mangas: "cuarenta-milenios-de-cultivo-novela" })],
  ["GET /api/ranking", () => getApiRanking9()],
  ["POST /api/views", () => postApiViews15({ type: "manga", slug: "cuarenta-milenios-de-cultivo-novela" })],
  ["GET /api/mangas/cuarenta-milenios-de-cultivo-novela/comments", () => getCuarentaMileniosDeCultivoNovelaComments({ mangas: "cuarenta-milenios-de-cultivo-novela" })],
  ["GET /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-1-zyqR", () => getChaptersCuarentaMileniosDeCultivoNovelaCapitulo1ZyqR({ chapters: "cuarenta-milenios-de-cultivo-novela-capitulo-1-zyqR" })],
  ["POST /api/views", () => postApiViews16({ type: "chapter", slug: "cuarenta-milenios-de-cultivo-novela-capitulo-1-zyqR" })],
  ["GET /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-2-nvCR", () => getChaptersCuarentaMileniosDeCultivoNovelaCapitulo2NvCR({ chapters: "cuarenta-milenios-de-cultivo-novela-capitulo-2-nvCR" })],
  ["POST /api/views", () => postApiViews17({ type: "chapter", slug: "cuarenta-milenios-de-cultivo-novela-capitulo-2-nvCR" })],
  ["GET /api/mangas/cuarenta-milenios-de-cultivo-novela", () => getMangasCuarentaMileniosDeCultivoNovela2({ mangas: "cuarenta-milenios-de-cultivo-novela" })],
  ["GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reactions", () => getCuarentaMileniosDeCultivoNovelaReactions2({ mangas: "cuarenta-milenios-de-cultivo-novela" })],
  ["GET /api/mangas", () => getApiMangas10({ genre: "seinen", perPage: "14", lang: "es" })],
  ["GET /api/mangas/cuarenta-milenios-de-cultivo-novela/list-stats", () => getCuarentaMileniosDeCultivoNovelaListStats2({ mangas: "cuarenta-milenios-de-cultivo-novela", cuarentaMileniosDeCultivoNovela: "list-stats" })],
  ["GET /api/mangas/cuarenta-milenios-de-cultivo-novela/read-chapters", () => getCuarentaMileniosDeCultivoNovelaReadChapters2({ mangas: "cuarenta-milenios-de-cultivo-novela", cuarentaMileniosDeCultivoNovela: "read-chapters" })],
  ["GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reviews", () => getCuarentaMileniosDeCultivoNovelaReviews2({ mangas: "cuarenta-milenios-de-cultivo-novela" })],
  ["GET /api/ranking", () => getApiRanking10()],
  ["POST /api/views", () => postApiViews18({ type: "manga", slug: "cuarenta-milenios-de-cultivo-novela" })],
  ["GET /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-2-nvCR", () => getChaptersCuarentaMileniosDeCultivoNovelaCapitulo2NvCR2({ chapters: "cuarenta-milenios-de-cultivo-novela-capitulo-2-nvCR" })],
  ["POST /api/views", () => postApiViews19({ type: "chapter", slug: "cuarenta-milenios-de-cultivo-novela-capitulo-2-nvCR" })],
  ["GET /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-1-zyqR", () => getChaptersCuarentaMileniosDeCultivoNovelaCapitulo1ZyqR2({ chapters: "cuarenta-milenios-de-cultivo-novela-capitulo-1-zyqR" })],
  ["POST /api/views", () => postApiViews20({ type: "chapter", slug: "cuarenta-milenios-de-cultivo-novela-capitulo-1-zyqR" })],
  ["GET /api/mangas/cuarenta-milenios-de-cultivo-novela", () => getMangasCuarentaMileniosDeCultivoNovela3({ mangas: "cuarenta-milenios-de-cultivo-novela" })],
  ["GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reactions", () => getCuarentaMileniosDeCultivoNovelaReactions3({ mangas: "cuarenta-milenios-de-cultivo-novela" })],
  ["GET /api/mangas", () => getApiMangas11({ genre: "seinen", perPage: "14", lang: "es" })],
  ["GET /api/mangas/cuarenta-milenios-de-cultivo-novela/list-stats", () => getCuarentaMileniosDeCultivoNovelaListStats3({ mangas: "cuarenta-milenios-de-cultivo-novela", cuarentaMileniosDeCultivoNovela: "list-stats" })],
  ["GET /api/mangas/cuarenta-milenios-de-cultivo-novela/read-chapters", () => getCuarentaMileniosDeCultivoNovelaReadChapters3({ mangas: "cuarenta-milenios-de-cultivo-novela", cuarentaMileniosDeCultivoNovela: "read-chapters" })],
  ["GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reviews", () => getCuarentaMileniosDeCultivoNovelaReviews3({ mangas: "cuarenta-milenios-de-cultivo-novela" })],
  ["GET /api/ranking", () => getApiRanking11()],
  ["POST /api/views", () => postApiViews21({ type: "manga", slug: "cuarenta-milenios-de-cultivo-novela" })],
  ["GET /api/chapters/latest", () => getChaptersLatest9({ lang: "es", type: "novela", page: "1", perPage: "24" })],
  ["GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela", () => getMangasUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovela({ mangas: "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela" })],
  ["GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/reactions", () => getUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReactions({ mangas: "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela" })],
  ["GET /api/mangas", () => getApiMangas12({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/list-stats", () => getUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaListStats({ mangas: "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela", urbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovela: "list-stats" })],
  ["GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/read-chapters", () => getUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReadChapters({ mangas: "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela", urbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovela: "read-chapters" })],
  ["GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/reviews", () => getUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReviews({ mangas: "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela" })],
  ["GET /api/ranking", () => getApiRanking12()],
  ["POST /api/views", () => postApiViews22({ type: "manga", slug: "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela" })],
  ["GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/comments", () => getUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaComments({ mangas: "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela" })],
  ["GET /api/chapters/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela-capitulo-1-0ig4", () => getChaptersUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCapitulo10ig4({ chapters: "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela-capitulo-1-0ig4" })],
  ["POST /api/views", () => postApiViews23({ type: "chapter", slug: "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela-capitulo-1-0ig4" })],
  ["GET /api/chapters/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela-capitulo-2-d3Mv", () => getChaptersUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCapitulo2D3Mv({ chapters: "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela-capitulo-2-d3Mv" })],
  ["POST /api/views", () => postApiViews24({ type: "chapter", slug: "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela-capitulo-2-d3Mv" })],
  ["GET /api/groups", () => getApiGroups()],
  ["GET /api/groups/insomnio-colectivo", () => getGroupsInsomnioColectivo({ groups: "insomnio-colectivo" })],
  ["GET /api/mangas/regresion-del-heredero-del-clan-yong", () => getMangasRegresionDelHerederoDelClanYong({ mangas: "regresion-del-heredero-del-clan-yong" })],
  ["GET /api/mangas/regresion-del-heredero-del-clan-yong/reactions", () => getRegresionDelHerederoDelClanYongReactions({ mangas: "regresion-del-heredero-del-clan-yong" })],
  ["GET /api/mangas", () => getApiMangas13({ genre: "drama", perPage: "14", lang: "es" })],
  ["GET /api/mangas/regresion-del-heredero-del-clan-yong/list-stats", () => getRegresionDelHerederoDelClanYongListStats({ mangas: "regresion-del-heredero-del-clan-yong", regresionDelHerederoDelClanYong: "list-stats" })],
  ["GET /api/mangas/regresion-del-heredero-del-clan-yong/read-chapters", () => getRegresionDelHerederoDelClanYongReadChapters({ mangas: "regresion-del-heredero-del-clan-yong", regresionDelHerederoDelClanYong: "read-chapters" })],
  ["GET /api/mangas/regresion-del-heredero-del-clan-yong/reviews", () => getRegresionDelHerederoDelClanYongReviews({ mangas: "regresion-del-heredero-del-clan-yong" })],
  ["GET /api/ranking", () => getApiRanking13()],
  ["POST /api/views", () => postApiViews25({ type: "manga", slug: "regresion-del-heredero-del-clan-yong" })],
  ["GET /api/chapters/regresion-del-heredero-del-clan-yong-capitulo-1", () => getChaptersRegresionDelHerederoDelClanYongCapitulo({ chapters: "regresion-del-heredero-del-clan-yong-capitulo-1" })],
  ["POST /api/views", () => postApiViews26({ type: "chapter", slug: "regresion-del-heredero-del-clan-yong-capitulo-1" })],
  ["GET /api/chapters/regresion-del-heredero-del-clan-yong-capitulo-1/comments", () => getRegresionDelHerederoDelClanYongCapitulo1Comments({ chapters: "regresion-del-heredero-del-clan-yong-capitulo-1" })],
  ["GET /api/mangas/regresion-del-heredero-del-clan-yong", () => getMangasRegresionDelHerederoDelClanYong2({ mangas: "regresion-del-heredero-del-clan-yong" })],
  ["GET /api/mangas/regresion-del-heredero-del-clan-yong/reactions", () => getRegresionDelHerederoDelClanYongReactions2({ mangas: "regresion-del-heredero-del-clan-yong" })],
  ["GET /api/mangas", () => getApiMangas14({ genre: "drama", perPage: "14", lang: "es" })],
  ["GET /api/mangas/regresion-del-heredero-del-clan-yong/list-stats", () => getRegresionDelHerederoDelClanYongListStats2({ mangas: "regresion-del-heredero-del-clan-yong", regresionDelHerederoDelClanYong: "list-stats" })],
  ["GET /api/mangas/regresion-del-heredero-del-clan-yong/read-chapters", () => getRegresionDelHerederoDelClanYongReadChapters2({ mangas: "regresion-del-heredero-del-clan-yong", regresionDelHerederoDelClanYong: "read-chapters" })],
  ["GET /api/mangas/regresion-del-heredero-del-clan-yong/reviews", () => getRegresionDelHerederoDelClanYongReviews2({ mangas: "regresion-del-heredero-del-clan-yong" })],
  ["GET /api/ranking", () => getApiRanking14()],
  ["POST /api/views", () => postApiViews27({ type: "manga", slug: "regresion-del-heredero-del-clan-yong" })],
  ["GET /api/groups/insomnio-colectivo", () => getGroupsInsomnioColectivo2({ groups: "insomnio-colectivo" })],
  ["GET /api/groups", () => getApiGroups2()],
  ["GET /api/groups/shadow-scan", () => getGroupsShadowScan({ groups: "shadow-scan" })],
  ["GET /api/groups", () => getApiGroups3()],
  ["GET /api/groups/scan-solecito", () => getGroupsScanSolecito({ groups: "scan-solecito" })],
  ["GET /api/chapters/latest", () => getChaptersLatest10({ lang: "es", type: "all", page: "1" })],
  ["GET /api/mangas", () => getApiMangas15({ order: "views_today", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas16({ order: "views_week", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas17({ order: "views_month", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas18({ order: "new", perPage: "12", lang: "es" })],
  ["GET /api/groups", () => getApiGroups4()],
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
 * Endpoints: 181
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
/** Forma observada de la respuesta de GET /api/mangas/el-villano-se-volvio-loco-por-mi. */
const SHAPE_GetMangasElVillanoSeVolvioLocoPorMiResponse: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/el-villano-se-volvio-loco-por-mi (null observado → unknown). */
export interface GetMangasElVillanoSeVolvioLocoPorMiResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/el-villano-se-volvio-loco-por-mi/reactions. */
const SHAPE_GetElVillanoSeVolvioLocoPorMiReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/el-villano-se-volvio-loco-por-mi/reactions (null observado → unknown). */
export interface GetElVillanoSeVolvioLocoPorMiReactionsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/el-villano-se-volvio-loco-por-mi/list-stats. */
const SHAPE_GetElVillanoSeVolvioLocoPorMiListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/el-villano-se-volvio-loco-por-mi/list-stats (null observado → unknown). */
export interface GetElVillanoSeVolvioLocoPorMiListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/el-villano-se-volvio-loco-por-mi/read-chapters. */
const SHAPE_GetElVillanoSeVolvioLocoPorMiReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/el-villano-se-volvio-loco-por-mi/read-chapters (null observado → unknown). */
export interface GetElVillanoSeVolvioLocoPorMiReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/el-villano-se-volvio-loco-por-mi/reviews. */
const SHAPE_GetElVillanoSeVolvioLocoPorMiReviewsResponse: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/el-villano-se-volvio-loco-por-mi/reviews (null observado → unknown). */
export interface GetElVillanoSeVolvioLocoPorMiReviewsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/musa-erratico. */
const SHAPE_GetMangasMusaErraticoResponse: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/musa-erratico (null observado → unknown). */
export interface GetMangasMusaErraticoResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/musa-erratico/reactions. */
const SHAPE_GetMusaErraticoReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/musa-erratico/reactions (null observado → unknown). */
export interface GetMusaErraticoReactionsResponse {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/musa-erratico/list-stats. */
const SHAPE_GetMusaErraticoListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/musa-erratico/list-stats (null observado → unknown). */
export interface GetMusaErraticoListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/musa-erratico/read-chapters. */
const SHAPE_GetMusaErraticoReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/musa-erratico/read-chapters (null observado → unknown). */
export interface GetMusaErraticoReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/musa-erratico/reviews. */
const SHAPE_GetMusaErraticoReviewsResponse: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/musa-erratico/reviews (null observado → unknown). */
export interface GetMusaErraticoReviewsResponse {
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

/** Forma observada de la respuesta de GET /api/chapters/musa-erratico-capitulo-1-CP0y. */
const SHAPE_GetChaptersMusaErraticoCapitulo1CP0yResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number"}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/musa-erratico-capitulo-1-CP0y (null observado → unknown). */
export interface GetChaptersMusaErraticoCapitulo1CP0yResponse {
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

/** Forma observada de la respuesta de POST /api/chapter-reports/public. */
const SHAPE_PostChapterReportsPublicResponse: Shape = {"ok":"boolean","id":"number","hits":"number"};

/** Respuesta observada de POST /api/chapter-reports/public (null observado → unknown). */
export interface PostChapterReportsPublicResponse {
    "ok": boolean;
    "id": number;
    "hits": number;
  };

/** Forma observada de la respuesta de GET /api/chapters/musa-erratico-capitulo-1-CP0y/comments. */
const SHAPE_GetMusaErraticoCapitulo1CP0yCommentsResponse: Shape = null;

/** Respuesta observada de GET /api/chapters/musa-erratico-capitulo-1-CP0y/comments (null observado → unknown). */
export interface GetMusaErraticoCapitulo1CP0yCommentsResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/musa-erratico. */
const SHAPE_GetMangasMusaErratico2Response: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/musa-erratico (null observado → unknown). */
export interface GetMangasMusaErratico2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/musa-erratico/reactions. */
const SHAPE_GetMusaErraticoReactions2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/musa-erratico/reactions (null observado → unknown). */
export interface GetMusaErraticoReactions2Response {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/musa-erratico/list-stats. */
const SHAPE_GetMusaErraticoListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/musa-erratico/list-stats (null observado → unknown). */
export interface GetMusaErraticoListStats2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/musa-erratico/read-chapters. */
const SHAPE_GetMusaErraticoReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/musa-erratico/read-chapters (null observado → unknown). */
export interface GetMusaErraticoReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/musa-erratico/reviews. */
const SHAPE_GetMusaErraticoReviews2Response: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/musa-erratico/reviews (null observado → unknown). */
export interface GetMusaErraticoReviews2Response {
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

/** Forma observada de la respuesta de GET /api/chapters/you-ling-jiu-dian-novela-capitulo-1-kA22. */
const SHAPE_GetChaptersYouLingJiuDianNovelaCapitulo1KA22Response: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","group_credit":"string","translator_credit":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/you-ling-jiu-dian-novela-capitulo-1-kA22 (null observado → unknown). */
export interface GetChaptersYouLingJiuDianNovelaCapitulo1KA22Response {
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
    "group_credit": string;
    "translator_credit": string;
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

/** Forma observada de la respuesta de GET /api/chapters/you-ling-jiu-dian-novela-capitulo-2-J1Td. */
const SHAPE_GetChaptersYouLingJiuDianNovelaCapitulo2J1TdResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","group_credit":"string","translator_credit":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"prev":{"number":"string","chapter_type":"string","slug":"string"},"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/you-ling-jiu-dian-novela-capitulo-2-J1Td (null observado → unknown). */
export interface GetChaptersYouLingJiuDianNovelaCapitulo2J1TdResponse {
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
    "group_credit": string;
    "translator_credit": string;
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

/** Forma observada de la respuesta de GET /api/chapters/you-ling-jiu-dian-novela-capitulo-1-kA22/comments. */
const SHAPE_GetYouLingJiuDianNovelaCapitulo1KA22CommentsResponse: Shape = null;

/** Respuesta observada de GET /api/chapters/you-ling-jiu-dian-novela-capitulo-1-kA22/comments (null observado → unknown). */
export interface GetYouLingJiuDianNovelaCapitulo1KA22CommentsResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/chapters/you-ling-jiu-dian-novela-capitulo-2-J1Td. */
const SHAPE_GetChaptersYouLingJiuDianNovelaCapitulo2J1Td2Response: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","group_credit":"string","translator_credit":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"prev":{"number":"string","chapter_type":"string","slug":"string"},"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/you-ling-jiu-dian-novela-capitulo-2-J1Td (null observado → unknown). */
export interface GetChaptersYouLingJiuDianNovelaCapitulo2J1Td2Response {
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
    "group_credit": string;
    "translator_credit": string;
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

/** Forma observada de la respuesta de GET /api/chapters/you-ling-jiu-dian-novela-capitulo-2-J1Td/comments. */
const SHAPE_GetYouLingJiuDianNovelaCapitulo2J1TdCommentsResponse: Shape = null;

/** Respuesta observada de GET /api/chapters/you-ling-jiu-dian-novela-capitulo-2-J1Td/comments (null observado → unknown). */
export interface GetYouLingJiuDianNovelaCapitulo2J1TdCommentsResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/chapters/you-ling-jiu-dian-novela-capitulo-3-JDeE. */
const SHAPE_GetChaptersYouLingJiuDianNovelaCapitulo3JDeEResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","group_credit":"string","translator_credit":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"prev":{"number":"string","chapter_type":"string","slug":"string"},"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/you-ling-jiu-dian-novela-capitulo-3-JDeE (null observado → unknown). */
export interface GetChaptersYouLingJiuDianNovelaCapitulo3JDeEResponse {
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
    "group_credit": string;
    "translator_credit": string;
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

/** Forma observada de la respuesta de GET /api/chapters/you-ling-jiu-dian-novela-capitulo-3-JDeE. */
const SHAPE_GetChaptersYouLingJiuDianNovelaCapitulo3JDeE2Response: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","group_credit":"string","translator_credit":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"prev":{"number":"string","chapter_type":"string","slug":"string"},"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/you-ling-jiu-dian-novela-capitulo-3-JDeE (null observado → unknown). */
export interface GetChaptersYouLingJiuDianNovelaCapitulo3JDeE2Response {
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
    "group_credit": string;
    "translator_credit": string;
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

/** Forma observada de la respuesta de GET /api/mangas/you-ling-jiu-dian-novela. */
const SHAPE_GetMangasYouLingJiuDianNovela2Response: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string","group_credit":"string","translator_credit":"string"}}}};

/** Respuesta observada de GET /api/mangas/you-ling-jiu-dian-novela (null observado → unknown). */
export interface GetMangasYouLingJiuDianNovela2Response {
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
const SHAPE_GetYouLingJiuDianNovelaReactions2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/you-ling-jiu-dian-novela/reactions (null observado → unknown). */
export interface GetYouLingJiuDianNovelaReactions2Response {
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
const SHAPE_GetYouLingJiuDianNovelaListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/you-ling-jiu-dian-novela/list-stats (null observado → unknown). */
export interface GetYouLingJiuDianNovelaListStats2Response {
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
const SHAPE_GetYouLingJiuDianNovelaReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/you-ling-jiu-dian-novela/read-chapters (null observado → unknown). */
export interface GetYouLingJiuDianNovelaReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/you-ling-jiu-dian-novela/reviews. */
const SHAPE_GetYouLingJiuDianNovelaReviews2Response: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/you-ling-jiu-dian-novela/reviews (null observado → unknown). */
export interface GetYouLingJiuDianNovelaReviews2Response {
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

/** Forma observada de la respuesta de GET /api/mangas-index. */
const SHAPE_GetApiMangasIndex2Response: Shape = {"data":{"__array":{"slug":"string","title":"string"}},"count":"number","letter":"string"};

/** Respuesta observada de GET /api/mangas-index (null observado → unknown). */
export interface GetApiMangasIndex2Response {
    "data": {
    "slug": string;
    "title": string;
  }[];
    "count": number;
    "letter": string;
  };

/** Forma observada de la respuesta de GET /api/mangas-index. */
const SHAPE_GetApiMangasIndex3Response: Shape = {"data":{"__array":{"slug":"string","title":"string"}},"count":"number","letter":"string"};

/** Respuesta observada de GET /api/mangas-index (null observado → unknown). */
export interface GetApiMangasIndex3Response {
    "data": {
    "slug": string;
    "title": string;
  }[];
    "count": number;
    "letter": string;
  };

/** Forma observada de la respuesta de GET /api/mangas-index. */
const SHAPE_GetApiMangasIndex4Response: Shape = {"data":{"__array":{"slug":"string","title":"string"}},"count":"number","letter":"string"};

/** Respuesta observada de GET /api/mangas-index (null observado → unknown). */
export interface GetApiMangasIndex4Response {
    "data": {
    "slug": string;
    "title": string;
  }[];
    "count": number;
    "letter": string;
  };

/** Forma observada de la respuesta de GET /api/mangas-index. */
const SHAPE_GetApiMangasIndex5Response: Shape = {"data":{"__array":{"slug":"string","title":"string"}},"count":"number","letter":"string"};

/** Respuesta observada de GET /api/mangas-index (null observado → unknown). */
export interface GetApiMangasIndex5Response {
    "data": {
    "slug": string;
    "title": string;
  }[];
    "count": number;
    "letter": string;
  };

/** Forma observada de la respuesta de GET /api/mangas-index. */
const SHAPE_GetApiMangasIndex6Response: Shape = {"data":{"__array":{"slug":"string","title":"string"}},"count":"number","letter":"string"};

/** Respuesta observada de GET /api/mangas-index (null observado → unknown). */
export interface GetApiMangasIndex6Response {
    "data": {
    "slug": string;
    "title": string;
  }[];
    "count": number;
    "letter": string;
  };

/** Forma observada de la respuesta de GET /api/mangas-index. */
const SHAPE_GetApiMangasIndex7Response: Shape = {"data":{"__array":{"slug":"string","title":"string"}},"count":"number","letter":"string"};

/** Respuesta observada de GET /api/mangas-index (null observado → unknown). */
export interface GetApiMangasIndex7Response {
    "data": {
    "slug": string;
    "title": string;
  }[];
    "count": number;
    "letter": string;
  };

/** Forma observada de la respuesta de GET /api/mangas-index. */
const SHAPE_GetApiMangasIndex8Response: Shape = {"data":{"__array":{"slug":"string","title":"string"}},"count":"number","letter":"string"};

/** Respuesta observada de GET /api/mangas-index (null observado → unknown). */
export interface GetApiMangasIndex8Response {
    "data": {
    "slug": string;
    "title": string;
  }[];
    "count": number;
    "letter": string;
  };

/** Forma observada de la respuesta de GET /api/mangas-index. */
const SHAPE_GetApiMangasIndex9Response: Shape = {"data":{"__array":{"slug":"string","title":"string"}},"count":"number","letter":"string"};

/** Respuesta observada de GET /api/mangas-index (null observado → unknown). */
export interface GetApiMangasIndex9Response {
    "data": {
    "slug": string;
    "title": string;
  }[];
    "count": number;
    "letter": string;
  };

/** Forma observada de la respuesta de GET /api/mangas-index. */
const SHAPE_GetApiMangasIndex10Response: Shape = {"data":{"__array":{"slug":"string","title":"string"}},"count":"number","letter":"string"};

/** Respuesta observada de GET /api/mangas-index (null observado → unknown). */
export interface GetApiMangasIndex10Response {
    "data": {
    "slug": string;
    "title": string;
  }[];
    "count": number;
    "letter": string;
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

/** Forma observada de la respuesta de GET /api/chapters/hilos-del-destino-novela-capitulo-0-m852. */
const SHAPE_GetChaptersHilosDelDestinoNovelaCapitulo0M852Response: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/hilos-del-destino-novela-capitulo-0-m852 (null observado → unknown). */
export interface GetChaptersHilosDelDestinoNovelaCapitulo0M852Response {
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

/** Forma observada de la respuesta de GET /api/mangas/hilos-del-destino-novela. */
const SHAPE_GetMangasHilosDelDestinoNovela2Response: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/hilos-del-destino-novela (null observado → unknown). */
export interface GetMangasHilosDelDestinoNovela2Response {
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
const SHAPE_GetHilosDelDestinoNovelaReactions2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/hilos-del-destino-novela/reactions (null observado → unknown). */
export interface GetHilosDelDestinoNovelaReactions2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/hilos-del-destino-novela/list-stats. */
const SHAPE_GetHilosDelDestinoNovelaListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/hilos-del-destino-novela/list-stats (null observado → unknown). */
export interface GetHilosDelDestinoNovelaListStats2Response {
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
const SHAPE_GetHilosDelDestinoNovelaReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/hilos-del-destino-novela/read-chapters (null observado → unknown). */
export interface GetHilosDelDestinoNovelaReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/hilos-del-destino-novela/reviews. */
const SHAPE_GetHilosDelDestinoNovelaReviews2Response: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/hilos-del-destino-novela/reviews (null observado → unknown). */
export interface GetHilosDelDestinoNovelaReviews2Response {
    "count": number;
    "average": unknown;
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

/** Forma observada de la respuesta de GET /api/chapters/hilos-del-destino-novela-capitulo-0-m852. */
const SHAPE_GetChaptersHilosDelDestinoNovelaCapitulo0M8522Response: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/hilos-del-destino-novela-capitulo-0-m852 (null observado → unknown). */
export interface GetChaptersHilosDelDestinoNovelaCapitulo0M8522Response {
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
const SHAPE_GetApiMangas7Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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

/** Forma observada de la respuesta de GET /api/mangas/hilos-del-destino-novela. */
const SHAPE_GetMangasHilosDelDestinoNovela3Response: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/hilos-del-destino-novela (null observado → unknown). */
export interface GetMangasHilosDelDestinoNovela3Response {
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
const SHAPE_GetHilosDelDestinoNovelaReactions3Response: Shape = null;

/** Respuesta observada de GET /api/mangas/hilos-del-destino-novela/reactions (null observado → unknown). */
export interface GetHilosDelDestinoNovelaReactions3Response {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas8Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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
const SHAPE_GetHilosDelDestinoNovelaListStats3Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/hilos-del-destino-novela/list-stats (null observado → unknown). */
export interface GetHilosDelDestinoNovelaListStats3Response {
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
const SHAPE_GetHilosDelDestinoNovelaReadChapters3Response: Shape = null;

/** Respuesta observada de GET /api/mangas/hilos-del-destino-novela/read-chapters (null observado → unknown). */
export interface GetHilosDelDestinoNovelaReadChapters3Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/hilos-del-destino-novela/reviews. */
const SHAPE_GetHilosDelDestinoNovelaReviews3Response: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/hilos-del-destino-novela/reviews (null observado → unknown). */
export interface GetHilosDelDestinoNovelaReviews3Response {
    "count": number;
    "average": unknown;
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

/** Forma observada de la respuesta de GET /api/chapters/latest. */
const SHAPE_GetChaptersLatest8Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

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

/** Forma observada de la respuesta de GET /api/mangas/cuarenta-milenios-de-cultivo-novela. */
const SHAPE_GetMangasCuarentaMileniosDeCultivoNovelaResponse: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/cuarenta-milenios-de-cultivo-novela (null observado → unknown). */
export interface GetMangasCuarentaMileniosDeCultivoNovelaResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reactions. */
const SHAPE_GetCuarentaMileniosDeCultivoNovelaReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reactions (null observado → unknown). */
export interface GetCuarentaMileniosDeCultivoNovelaReactionsResponse {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas9Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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

/** Forma observada de la respuesta de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/list-stats. */
const SHAPE_GetCuarentaMileniosDeCultivoNovelaListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/list-stats (null observado → unknown). */
export interface GetCuarentaMileniosDeCultivoNovelaListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/read-chapters. */
const SHAPE_GetCuarentaMileniosDeCultivoNovelaReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/read-chapters (null observado → unknown). */
export interface GetCuarentaMileniosDeCultivoNovelaReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reviews. */
const SHAPE_GetCuarentaMileniosDeCultivoNovelaReviewsResponse: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reviews (null observado → unknown). */
export interface GetCuarentaMileniosDeCultivoNovelaReviewsResponse {
    "count": number;
    "average": unknown;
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

/** Forma observada de la respuesta de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/comments. */
const SHAPE_GetCuarentaMileniosDeCultivoNovelaCommentsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/comments (null observado → unknown). */
export interface GetCuarentaMileniosDeCultivoNovelaCommentsResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-1-zyqR. */
const SHAPE_GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo1ZyqRResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-1-zyqR (null observado → unknown). */
export interface GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo1ZyqRResponse {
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

/** Forma observada de la respuesta de GET /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-2-nvCR. */
const SHAPE_GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo2NvCRResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"prev":{"number":"string","chapter_type":"string","slug":"string"},"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-2-nvCR (null observado → unknown). */
export interface GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo2NvCRResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/cuarenta-milenios-de-cultivo-novela. */
const SHAPE_GetMangasCuarentaMileniosDeCultivoNovela2Response: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/cuarenta-milenios-de-cultivo-novela (null observado → unknown). */
export interface GetMangasCuarentaMileniosDeCultivoNovela2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reactions. */
const SHAPE_GetCuarentaMileniosDeCultivoNovelaReactions2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reactions (null observado → unknown). */
export interface GetCuarentaMileniosDeCultivoNovelaReactions2Response {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas10Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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

/** Forma observada de la respuesta de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/list-stats. */
const SHAPE_GetCuarentaMileniosDeCultivoNovelaListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/list-stats (null observado → unknown). */
export interface GetCuarentaMileniosDeCultivoNovelaListStats2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/read-chapters. */
const SHAPE_GetCuarentaMileniosDeCultivoNovelaReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/read-chapters (null observado → unknown). */
export interface GetCuarentaMileniosDeCultivoNovelaReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reviews. */
const SHAPE_GetCuarentaMileniosDeCultivoNovelaReviews2Response: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reviews (null observado → unknown). */
export interface GetCuarentaMileniosDeCultivoNovelaReviews2Response {
    "count": number;
    "average": unknown;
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

/** Forma observada de la respuesta de GET /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-2-nvCR. */
const SHAPE_GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo2NvCR2Response: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"prev":{"number":"string","chapter_type":"string","slug":"string"},"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-2-nvCR (null observado → unknown). */
export interface GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo2NvCR2Response {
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

/** Forma observada de la respuesta de GET /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-1-zyqR. */
const SHAPE_GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo1ZyqR2Response: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-1-zyqR (null observado → unknown). */
export interface GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo1ZyqR2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/cuarenta-milenios-de-cultivo-novela. */
const SHAPE_GetMangasCuarentaMileniosDeCultivoNovela3Response: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/cuarenta-milenios-de-cultivo-novela (null observado → unknown). */
export interface GetMangasCuarentaMileniosDeCultivoNovela3Response {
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

/** Forma observada de la respuesta de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reactions. */
const SHAPE_GetCuarentaMileniosDeCultivoNovelaReactions3Response: Shape = null;

/** Respuesta observada de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reactions (null observado → unknown). */
export interface GetCuarentaMileniosDeCultivoNovelaReactions3Response {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas11Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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

/** Forma observada de la respuesta de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/list-stats. */
const SHAPE_GetCuarentaMileniosDeCultivoNovelaListStats3Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/list-stats (null observado → unknown). */
export interface GetCuarentaMileniosDeCultivoNovelaListStats3Response {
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

/** Forma observada de la respuesta de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/read-chapters. */
const SHAPE_GetCuarentaMileniosDeCultivoNovelaReadChapters3Response: Shape = null;

/** Respuesta observada de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/read-chapters (null observado → unknown). */
export interface GetCuarentaMileniosDeCultivoNovelaReadChapters3Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reviews. */
const SHAPE_GetCuarentaMileniosDeCultivoNovelaReviews3Response: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reviews (null observado → unknown). */
export interface GetCuarentaMileniosDeCultivoNovelaReviews3Response {
    "count": number;
    "average": unknown;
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
const SHAPE_GetChaptersLatest9Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

/** Respuesta observada de GET /api/chapters/latest (null observado → unknown). */
export interface GetChaptersLatest9Response {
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

/** Forma observada de la respuesta de GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela. */
const SHAPE_GetMangasUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaResponse: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela (null observado → unknown). */
export interface GetMangasUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/reactions. */
const SHAPE_GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/reactions (null observado → unknown). */
export interface GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReactionsResponse {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas12Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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

/** Forma observada de la respuesta de GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/list-stats. */
const SHAPE_GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/list-stats (null observado → unknown). */
export interface GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/read-chapters. */
const SHAPE_GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/read-chapters (null observado → unknown). */
export interface GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/reviews. */
const SHAPE_GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReviewsResponse: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/reviews (null observado → unknown). */
export interface GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReviewsResponse {
    "count": number;
    "average": unknown;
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

/** Forma observada de la respuesta de GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/comments. */
const SHAPE_GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCommentsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/comments (null observado → unknown). */
export interface GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCommentsResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/chapters/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela-capitulo-1-0ig4. */
const SHAPE_GetChaptersUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCapitulo10ig4Response: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela-capitulo-1-0ig4 (null observado → unknown). */
export interface GetChaptersUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCapitulo10ig4Response {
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

/** Forma observada de la respuesta de GET /api/chapters/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela-capitulo-2-d3Mv. */
const SHAPE_GetChaptersUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCapitulo2D3MvResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","text_content":"string","page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"prev":{"number":"string","chapter_type":"string","slug":"string"},"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela-capitulo-2-d3Mv (null observado → unknown). */
export interface GetChaptersUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCapitulo2D3MvResponse {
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

/** Forma observada de la respuesta de GET /api/groups/insomnio-colectivo. */
const SHAPE_GetGroupsInsomnioColectivoResponse: Shape = {"data":{"slug":"string","name":"string","description":"string","logo":"string","banner":"string","leader_id":"number","member_count":"number","members":{"__array":{"id":"number","name":"string","avatar":"string","role":"string"}},"chapters_count":"number","projects":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}}}};

/** Respuesta observada de GET /api/groups/insomnio-colectivo (null observado → unknown). */
export interface GetGroupsInsomnioColectivoResponse {
    "data": {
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
    "members": {
    "id": number;
    "name": string;
    "avatar": string;
    "role": string;
  }[];
    "chapters_count": number;
    "projects": ({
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
  })[];
  };
  };

/** Forma observada de la respuesta de GET /api/mangas/regresion-del-heredero-del-clan-yong. */
const SHAPE_GetMangasRegresionDelHerederoDelClanYongResponse: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","views":"number","page_count":"number","published_at":"string","group_credit":"string","submitted_by":{"id":"number","name":"string","avatar":"string"}}}}};

/** Respuesta observada de GET /api/mangas/regresion-del-heredero-del-clan-yong (null observado → unknown). */
export interface GetMangasRegresionDelHerederoDelClanYongResponse {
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
    "title": unknown;
    "lang": string;
    "views": number;
    "page_count": number;
    "published_at": string;
    "group_credit": string;
    "translator_credit": unknown;
    "submitted_by": {
    "id": number;
    "name": string;
    "avatar": string;
  };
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
    "group_credit": unknown;
    "translator_credit": unknown;
    "submitted_by": unknown;
  })[];
  };
  };

/** Forma observada de la respuesta de GET /api/mangas/regresion-del-heredero-del-clan-yong/reactions. */
const SHAPE_GetRegresionDelHerederoDelClanYongReactionsResponse: Shape = {"reactions":{"r0":"number","r1":"number","r2":"number","r3":"number","r4":"number","r5":"number"}};

/** Respuesta observada de GET /api/mangas/regresion-del-heredero-del-clan-yong/reactions (null observado → unknown). */
export interface GetRegresionDelHerederoDelClanYongReactionsResponse {
    "reactions": {
    "r0": number;
    "r1": number;
    "r2": number;
    "r3": number;
    "r4": number;
    "r5": number;
  };
    "my": unknown[];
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

/** Forma observada de la respuesta de GET /api/mangas/regresion-del-heredero-del-clan-yong/list-stats. */
const SHAPE_GetRegresionDelHerederoDelClanYongListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/regresion-del-heredero-del-clan-yong/list-stats (null observado → unknown). */
export interface GetRegresionDelHerederoDelClanYongListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/regresion-del-heredero-del-clan-yong/read-chapters. */
const SHAPE_GetRegresionDelHerederoDelClanYongReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/regresion-del-heredero-del-clan-yong/read-chapters (null observado → unknown). */
export interface GetRegresionDelHerederoDelClanYongReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/regresion-del-heredero-del-clan-yong/reviews. */
const SHAPE_GetRegresionDelHerederoDelClanYongReviewsResponse: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/regresion-del-heredero-del-clan-yong/reviews (null observado → unknown). */
export interface GetRegresionDelHerederoDelClanYongReviewsResponse {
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

/** Forma observada de la respuesta de GET /api/chapters/regresion-del-heredero-del-clan-yong-capitulo-1. */
const SHAPE_GetChaptersRegresionDelHerederoDelClanYongCapituloResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/regresion-del-heredero-del-clan-yong-capitulo-1 (null observado → unknown). */
export interface GetChaptersRegresionDelHerederoDelClanYongCapituloResponse {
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

/** Forma observada de la respuesta de GET /api/chapters/regresion-del-heredero-del-clan-yong-capitulo-1/comments. */
const SHAPE_GetRegresionDelHerederoDelClanYongCapitulo1CommentsResponse: Shape = null;

/** Respuesta observada de GET /api/chapters/regresion-del-heredero-del-clan-yong-capitulo-1/comments (null observado → unknown). */
export interface GetRegresionDelHerederoDelClanYongCapitulo1CommentsResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/regresion-del-heredero-del-clan-yong. */
const SHAPE_GetMangasRegresionDelHerederoDelClanYong2Response: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","views":"number","page_count":"number","published_at":"string","group_credit":"string","submitted_by":{"id":"number","name":"string","avatar":"string"}}}}};

/** Respuesta observada de GET /api/mangas/regresion-del-heredero-del-clan-yong (null observado → unknown). */
export interface GetMangasRegresionDelHerederoDelClanYong2Response {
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
    "title": unknown;
    "lang": string;
    "views": number;
    "page_count": number;
    "published_at": string;
    "group_credit": string;
    "translator_credit": unknown;
    "submitted_by": {
    "id": number;
    "name": string;
    "avatar": string;
  };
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
    "group_credit": unknown;
    "translator_credit": unknown;
    "submitted_by": unknown;
  })[];
  };
  };

/** Forma observada de la respuesta de GET /api/mangas/regresion-del-heredero-del-clan-yong/reactions. */
const SHAPE_GetRegresionDelHerederoDelClanYongReactions2Response: Shape = {"reactions":{"r0":"number","r1":"number","r2":"number","r3":"number","r4":"number","r5":"number"}};

/** Respuesta observada de GET /api/mangas/regresion-del-heredero-del-clan-yong/reactions (null observado → unknown). */
export interface GetRegresionDelHerederoDelClanYongReactions2Response {
    "reactions": {
    "r0": number;
    "r1": number;
    "r2": number;
    "r3": number;
    "r4": number;
    "r5": number;
  };
    "my": unknown[];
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

/** Forma observada de la respuesta de GET /api/mangas/regresion-del-heredero-del-clan-yong/list-stats. */
const SHAPE_GetRegresionDelHerederoDelClanYongListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/regresion-del-heredero-del-clan-yong/list-stats (null observado → unknown). */
export interface GetRegresionDelHerederoDelClanYongListStats2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/regresion-del-heredero-del-clan-yong/read-chapters. */
const SHAPE_GetRegresionDelHerederoDelClanYongReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/regresion-del-heredero-del-clan-yong/read-chapters (null observado → unknown). */
export interface GetRegresionDelHerederoDelClanYongReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/regresion-del-heredero-del-clan-yong/reviews. */
const SHAPE_GetRegresionDelHerederoDelClanYongReviews2Response: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/regresion-del-heredero-del-clan-yong/reviews (null observado → unknown). */
export interface GetRegresionDelHerederoDelClanYongReviews2Response {
    "count": number;
    "average": number;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRanking14Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking14Response {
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

/** Forma observada de la respuesta de GET /api/groups/insomnio-colectivo. */
const SHAPE_GetGroupsInsomnioColectivo2Response: Shape = {"data":{"slug":"string","name":"string","description":"string","logo":"string","banner":"string","leader_id":"number","member_count":"number","members":{"__array":{"id":"number","name":"string","avatar":"string","role":"string"}},"chapters_count":"number","projects":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}}}};

/** Respuesta observada de GET /api/groups/insomnio-colectivo (null observado → unknown). */
export interface GetGroupsInsomnioColectivo2Response {
    "data": {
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
    "members": {
    "id": number;
    "name": string;
    "avatar": string;
    "role": string;
  }[];
    "chapters_count": number;
    "projects": ({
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
  })[];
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

/** Forma observada de la respuesta de GET /api/groups/shadow-scan. */
const SHAPE_GetGroupsShadowScanResponse: Shape = {"data":{"slug":"string","name":"string","description":"string","logo":"string","banner":"string","leader_id":"number","member_count":"number","members":{"__array":{"id":"number","name":"string","avatar":"string","role":"string"}},"chapters_count":"number"}};

/** Respuesta observada de GET /api/groups/shadow-scan (null observado → unknown). */
export interface GetGroupsShadowScanResponse {
    "data": {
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
    "members": {
    "id": number;
    "name": string;
    "avatar": string;
    "role": string;
  }[];
    "chapters_count": number;
    "projects": unknown[];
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

/** Forma observada de la respuesta de GET /api/groups/scan-solecito. */
const SHAPE_GetGroupsScanSolecitoResponse: Shape = {"data":{"slug":"string","name":"string","description":"string","logo":"string","banner":"string","leader_id":"number","member_count":"number","members":{"__array":{"id":"number","name":"string","avatar":"string","role":"string"}},"chapters_count":"number"}};

/** Respuesta observada de GET /api/groups/scan-solecito (null observado → unknown). */
export interface GetGroupsScanSolecitoResponse {
    "data": {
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
    "members": {
    "id": number;
    "name": string;
    "avatar": string;
    "role": string;
  }[];
    "chapters_count": number;
    "projects": unknown[];
  };
  };

/** Forma observada de la respuesta de GET /api/chapters/latest. */
const SHAPE_GetChaptersLatest10Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","demography":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

/** Respuesta observada de GET /api/chapters/latest (null observado → unknown). */
export interface GetChaptersLatest10Response {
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

/** GET /api/mangas/el-villano-se-volvio-loco-por-mi — estado observado 200. */
export async function getMangasElVillanoSeVolvioLocoPorMi({ mangas = "el-villano-se-volvio-loco-por-mi" }: { mangas?: string } = {}): Promise<GetMangasElVillanoSeVolvioLocoPorMiResponse> {
  return request<GetMangasElVillanoSeVolvioLocoPorMiResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasElVillanoSeVolvioLocoPorMiResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/el-villano-se-volvio-loco-por-mi/reactions — estado observado 200. */
export async function getElVillanoSeVolvioLocoPorMiReactions({ mangas = "el-villano-se-volvio-loco-por-mi" }: { mangas?: string } = {}): Promise<GetElVillanoSeVolvioLocoPorMiReactionsResponse> {
  return request<GetElVillanoSeVolvioLocoPorMiReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetElVillanoSeVolvioLocoPorMiReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangasResponse> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangasResponse>(`/api/mangas?${qs}`, SHAPE_GetApiMangasResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/el-villano-se-volvio-loco-por-mi/list-stats — estado observado 200. */
export async function getElVillanoSeVolvioLocoPorMiListStats({ mangas = "el-villano-se-volvio-loco-por-mi", elVillanoSeVolvioLocoPorMi = "list-stats" }: { mangas?: string; elVillanoSeVolvioLocoPorMi?: string } = {}): Promise<GetElVillanoSeVolvioLocoPorMiListStatsResponse> {
  return request<GetElVillanoSeVolvioLocoPorMiListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(elVillanoSeVolvioLocoPorMi))}`, SHAPE_GetElVillanoSeVolvioLocoPorMiListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/el-villano-se-volvio-loco-por-mi/read-chapters — estado observado 200. */
export async function getElVillanoSeVolvioLocoPorMiReadChapters({ mangas = "el-villano-se-volvio-loco-por-mi", elVillanoSeVolvioLocoPorMi = "read-chapters" }: { mangas?: string; elVillanoSeVolvioLocoPorMi?: string } = {}): Promise<GetElVillanoSeVolvioLocoPorMiReadChaptersResponse> {
  return request<GetElVillanoSeVolvioLocoPorMiReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(elVillanoSeVolvioLocoPorMi))}`, SHAPE_GetElVillanoSeVolvioLocoPorMiReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/el-villano-se-volvio-loco-por-mi/reviews — estado observado 200. */
export async function getElVillanoSeVolvioLocoPorMiReviews({ mangas = "el-villano-se-volvio-loco-por-mi" }: { mangas?: string } = {}): Promise<GetElVillanoSeVolvioLocoPorMiReviewsResponse> {
  return request<GetElVillanoSeVolvioLocoPorMiReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetElVillanoSeVolvioLocoPorMiReviewsResponse, {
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
export async function postApiViews({ type = "manga", slug = "el-villano-se-volvio-loco-por-mi" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest({ lang = "es", type = "all", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatestResponse> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatestResponse>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatestResponse, {
    method: "GET",
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest2({ lang = "es", type = "manhwa", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest2Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest2Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest2Response, {
    method: "GET",
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest3({ lang = "es", type = "all", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest3Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest3Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest3Response, {
    method: "GET",
  });
}

/** GET /api/mangas/musa-erratico — estado observado 200. */
export async function getMangasMusaErratico({ mangas = "musa-erratico" }: { mangas?: string } = {}): Promise<GetMangasMusaErraticoResponse> {
  return request<GetMangasMusaErraticoResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasMusaErraticoResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/musa-erratico/reactions — estado observado 200. */
export async function getMusaErraticoReactions({ mangas = "musa-erratico" }: { mangas?: string } = {}): Promise<GetMusaErraticoReactionsResponse> {
  return request<GetMusaErraticoReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetMusaErraticoReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/musa-erratico/list-stats — estado observado 200. */
export async function getMusaErraticoListStats({ mangas = "musa-erratico", musaErratico = "list-stats" }: { mangas?: string; musaErratico?: string } = {}): Promise<GetMusaErraticoListStatsResponse> {
  return request<GetMusaErraticoListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(musaErratico))}`, SHAPE_GetMusaErraticoListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/musa-erratico/read-chapters — estado observado 200. */
export async function getMusaErraticoReadChapters({ mangas = "musa-erratico", musaErratico = "read-chapters" }: { mangas?: string; musaErratico?: string } = {}): Promise<GetMusaErraticoReadChaptersResponse> {
  return request<GetMusaErraticoReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(musaErratico))}`, SHAPE_GetMusaErraticoReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/musa-erratico/reviews — estado observado 200. */
export async function getMusaErraticoReviews({ mangas = "musa-erratico" }: { mangas?: string } = {}): Promise<GetMusaErraticoReviewsResponse> {
  return request<GetMusaErraticoReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetMusaErraticoReviewsResponse, {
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
export async function postApiViews2({ type = "manga", slug = "musa-erratico" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/musa-erratico-capitulo-1-CP0y — estado observado 200. */
export async function getChaptersMusaErraticoCapitulo1CP0y({ chapters = "musa-erratico-capitulo-1-CP0y" }: { chapters?: string } = {}): Promise<GetChaptersMusaErraticoCapitulo1CP0yResponse> {
  return request<GetChaptersMusaErraticoCapitulo1CP0yResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersMusaErraticoCapitulo1CP0yResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews3({ type = "chapter", slug = "musa-erratico-capitulo-1-CP0y" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** POST /api/chapter-reports/public — estado observado 200. */
export async function postChapterReportsPublic({ api = "chapter-reports", chapterSlug = "musa-erratico-capitulo-1-CP0y", type = "images", auto = true }: { api?: string; chapterSlug?: string; type?: string; auto?: boolean } = {}): Promise<PostChapterReportsPublicResponse> {
  return request<PostChapterReportsPublicResponse>(`/api/${encodeURIComponent(String(api))}/public`, SHAPE_PostChapterReportsPublicResponse, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "chapter_slug": chapterSlug, "type": type, "auto": auto }),
  });
}

/** GET /api/chapters/musa-erratico-capitulo-1-CP0y/comments — estado observado 200. */
export async function getMusaErraticoCapitulo1CP0yComments({ chapters = "musa-erratico-capitulo-1-CP0y" }: { chapters?: string } = {}): Promise<GetMusaErraticoCapitulo1CP0yCommentsResponse> {
  return request<GetMusaErraticoCapitulo1CP0yCommentsResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}/comments`, SHAPE_GetMusaErraticoCapitulo1CP0yCommentsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/musa-erratico — estado observado 200. */
export async function getMangasMusaErratico2({ mangas = "musa-erratico" }: { mangas?: string } = {}): Promise<GetMangasMusaErratico2Response> {
  return request<GetMangasMusaErratico2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasMusaErratico2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/musa-erratico/reactions — estado observado 200. */
export async function getMusaErraticoReactions2({ mangas = "musa-erratico" }: { mangas?: string } = {}): Promise<GetMusaErraticoReactions2Response> {
  return request<GetMusaErraticoReactions2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetMusaErraticoReactions2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/musa-erratico/list-stats — estado observado 200. */
export async function getMusaErraticoListStats2({ mangas = "musa-erratico", musaErratico = "list-stats" }: { mangas?: string; musaErratico?: string } = {}): Promise<GetMusaErraticoListStats2Response> {
  return request<GetMusaErraticoListStats2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(musaErratico))}`, SHAPE_GetMusaErraticoListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/musa-erratico/read-chapters — estado observado 200. */
export async function getMusaErraticoReadChapters2({ mangas = "musa-erratico", musaErratico = "read-chapters" }: { mangas?: string; musaErratico?: string } = {}): Promise<GetMusaErraticoReadChapters2Response> {
  return request<GetMusaErraticoReadChapters2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(musaErratico))}`, SHAPE_GetMusaErraticoReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/musa-erratico/reviews — estado observado 200. */
export async function getMusaErraticoReviews2({ mangas = "musa-erratico" }: { mangas?: string } = {}): Promise<GetMusaErraticoReviews2Response> {
  return request<GetMusaErraticoReviews2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetMusaErraticoReviews2Response, {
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
export async function postApiViews4({ type = "manga", slug = "musa-erratico" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest4({ lang = "es", type = "all", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest4Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest4Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest4Response, {
    method: "GET",
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest5({ lang = "es", type = "novela", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest5Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest5Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest5Response, {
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
export async function getApiMangas2({ genre = "fantasia", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas2Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas2Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas2Response, {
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
export async function getApiRanking4(): Promise<GetApiRanking4Response> {
  return request<GetApiRanking4Response>("/api/ranking", SHAPE_GetApiRanking4Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews5({ type = "manga", slug = "you-ling-jiu-dian-novela" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/you-ling-jiu-dian-novela-capitulo-1-kA22 — estado observado 200. */
export async function getChaptersYouLingJiuDianNovelaCapitulo1KA22({ chapters = "you-ling-jiu-dian-novela-capitulo-1-kA22" }: { chapters?: string } = {}): Promise<GetChaptersYouLingJiuDianNovelaCapitulo1KA22Response> {
  return request<GetChaptersYouLingJiuDianNovelaCapitulo1KA22Response>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersYouLingJiuDianNovelaCapitulo1KA22Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews6({ type = "chapter", slug = "you-ling-jiu-dian-novela-capitulo-1-kA22" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/you-ling-jiu-dian-novela-capitulo-2-J1Td — estado observado 200. */
export async function getChaptersYouLingJiuDianNovelaCapitulo2J1Td({ chapters = "you-ling-jiu-dian-novela-capitulo-2-J1Td" }: { chapters?: string } = {}): Promise<GetChaptersYouLingJiuDianNovelaCapitulo2J1TdResponse> {
  return request<GetChaptersYouLingJiuDianNovelaCapitulo2J1TdResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersYouLingJiuDianNovelaCapitulo2J1TdResponse, {
    method: "GET",
  });
}

/** GET /api/chapters/you-ling-jiu-dian-novela-capitulo-1-kA22/comments — estado observado 200. */
export async function getYouLingJiuDianNovelaCapitulo1KA22Comments({ chapters = "you-ling-jiu-dian-novela-capitulo-1-kA22" }: { chapters?: string } = {}): Promise<GetYouLingJiuDianNovelaCapitulo1KA22CommentsResponse> {
  return request<GetYouLingJiuDianNovelaCapitulo1KA22CommentsResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}/comments`, SHAPE_GetYouLingJiuDianNovelaCapitulo1KA22CommentsResponse, {
    method: "GET",
  });
}

/** GET /api/chapters/you-ling-jiu-dian-novela-capitulo-2-J1Td — estado observado 200. */
export async function getChaptersYouLingJiuDianNovelaCapitulo2J1Td2({ chapters = "you-ling-jiu-dian-novela-capitulo-2-J1Td" }: { chapters?: string } = {}): Promise<GetChaptersYouLingJiuDianNovelaCapitulo2J1Td2Response> {
  return request<GetChaptersYouLingJiuDianNovelaCapitulo2J1Td2Response>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersYouLingJiuDianNovelaCapitulo2J1Td2Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews7({ type = "chapter", slug = "you-ling-jiu-dian-novela-capitulo-2-J1Td" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/you-ling-jiu-dian-novela-capitulo-2-J1Td/comments — estado observado 200. */
export async function getYouLingJiuDianNovelaCapitulo2J1TdComments({ chapters = "you-ling-jiu-dian-novela-capitulo-2-J1Td" }: { chapters?: string } = {}): Promise<GetYouLingJiuDianNovelaCapitulo2J1TdCommentsResponse> {
  return request<GetYouLingJiuDianNovelaCapitulo2J1TdCommentsResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}/comments`, SHAPE_GetYouLingJiuDianNovelaCapitulo2J1TdCommentsResponse, {
    method: "GET",
  });
}

/** GET /api/chapters/you-ling-jiu-dian-novela-capitulo-3-JDeE — estado observado 200. */
export async function getChaptersYouLingJiuDianNovelaCapitulo3JDeE({ chapters = "you-ling-jiu-dian-novela-capitulo-3-JDeE" }: { chapters?: string } = {}): Promise<GetChaptersYouLingJiuDianNovelaCapitulo3JDeEResponse> {
  return request<GetChaptersYouLingJiuDianNovelaCapitulo3JDeEResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersYouLingJiuDianNovelaCapitulo3JDeEResponse, {
    method: "GET",
  });
}

/** GET /api/chapters/you-ling-jiu-dian-novela-capitulo-3-JDeE — estado observado 200. */
export async function getChaptersYouLingJiuDianNovelaCapitulo3JDeE2({ chapters = "you-ling-jiu-dian-novela-capitulo-3-JDeE" }: { chapters?: string } = {}): Promise<GetChaptersYouLingJiuDianNovelaCapitulo3JDeE2Response> {
  return request<GetChaptersYouLingJiuDianNovelaCapitulo3JDeE2Response>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersYouLingJiuDianNovelaCapitulo3JDeE2Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews8({ type = "chapter", slug = "you-ling-jiu-dian-novela-capitulo-3-JDeE" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas/you-ling-jiu-dian-novela — estado observado 200. */
export async function getMangasYouLingJiuDianNovela2({ mangas = "you-ling-jiu-dian-novela" }: { mangas?: string } = {}): Promise<GetMangasYouLingJiuDianNovela2Response> {
  return request<GetMangasYouLingJiuDianNovela2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasYouLingJiuDianNovela2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/you-ling-jiu-dian-novela/reactions — estado observado 200. */
export async function getYouLingJiuDianNovelaReactions2({ mangas = "you-ling-jiu-dian-novela" }: { mangas?: string } = {}): Promise<GetYouLingJiuDianNovelaReactions2Response> {
  return request<GetYouLingJiuDianNovelaReactions2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetYouLingJiuDianNovelaReactions2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas3({ genre = "fantasia", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas3Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas3Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas3Response, {
    method: "GET",
  });
}

/** GET /api/mangas/you-ling-jiu-dian-novela/list-stats — estado observado 200. */
export async function getYouLingJiuDianNovelaListStats2({ mangas = "you-ling-jiu-dian-novela", youLingJiuDianNovela = "list-stats" }: { mangas?: string; youLingJiuDianNovela?: string } = {}): Promise<GetYouLingJiuDianNovelaListStats2Response> {
  return request<GetYouLingJiuDianNovelaListStats2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(youLingJiuDianNovela))}`, SHAPE_GetYouLingJiuDianNovelaListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/you-ling-jiu-dian-novela/read-chapters — estado observado 200. */
export async function getYouLingJiuDianNovelaReadChapters2({ mangas = "you-ling-jiu-dian-novela", youLingJiuDianNovela = "read-chapters" }: { mangas?: string; youLingJiuDianNovela?: string } = {}): Promise<GetYouLingJiuDianNovelaReadChapters2Response> {
  return request<GetYouLingJiuDianNovelaReadChapters2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(youLingJiuDianNovela))}`, SHAPE_GetYouLingJiuDianNovelaReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/you-ling-jiu-dian-novela/reviews — estado observado 200. */
export async function getYouLingJiuDianNovelaReviews2({ mangas = "you-ling-jiu-dian-novela" }: { mangas?: string } = {}): Promise<GetYouLingJiuDianNovelaReviews2Response> {
  return request<GetYouLingJiuDianNovelaReviews2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetYouLingJiuDianNovelaReviews2Response, {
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
export async function postApiViews9({ type = "manga", slug = "you-ling-jiu-dian-novela" }: { type?: string; slug?: string } = {}): Promise<null> {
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

/** GET /api/mangas-index — estado observado 200. */
export async function getApiMangasIndex2({ letter = "B", lang = "es", api = "mangas-index" }: { letter?: string; lang?: string; api?: string } = {}): Promise<GetApiMangasIndex2Response> {
  const qs = new URLSearchParams({ "letter": String(letter), "lang": String(lang) }).toString();
  const path = `/api/${encodeURIComponent(String(api))}`;
  return request<GetApiMangasIndex2Response>(`${path}?${qs}`, SHAPE_GetApiMangasIndex2Response, {
    method: "GET",
  });
}

/** GET /api/mangas-index — estado observado 200. */
export async function getApiMangasIndex3({ letter = "C", lang = "es", api = "mangas-index" }: { letter?: string; lang?: string; api?: string } = {}): Promise<GetApiMangasIndex3Response> {
  const qs = new URLSearchParams({ "letter": String(letter), "lang": String(lang) }).toString();
  const path = `/api/${encodeURIComponent(String(api))}`;
  return request<GetApiMangasIndex3Response>(`${path}?${qs}`, SHAPE_GetApiMangasIndex3Response, {
    method: "GET",
  });
}

/** GET /api/mangas-index — estado observado 200. */
export async function getApiMangasIndex4({ letter = "D", lang = "es", api = "mangas-index" }: { letter?: string; lang?: string; api?: string } = {}): Promise<GetApiMangasIndex4Response> {
  const qs = new URLSearchParams({ "letter": String(letter), "lang": String(lang) }).toString();
  const path = `/api/${encodeURIComponent(String(api))}`;
  return request<GetApiMangasIndex4Response>(`${path}?${qs}`, SHAPE_GetApiMangasIndex4Response, {
    method: "GET",
  });
}

/** GET /api/mangas-index — estado observado 200. */
export async function getApiMangasIndex5({ letter = "E", lang = "es", api = "mangas-index" }: { letter?: string; lang?: string; api?: string } = {}): Promise<GetApiMangasIndex5Response> {
  const qs = new URLSearchParams({ "letter": String(letter), "lang": String(lang) }).toString();
  const path = `/api/${encodeURIComponent(String(api))}`;
  return request<GetApiMangasIndex5Response>(`${path}?${qs}`, SHAPE_GetApiMangasIndex5Response, {
    method: "GET",
  });
}

/** GET /api/mangas-index — estado observado 200. */
export async function getApiMangasIndex6({ letter = "F", lang = "es", api = "mangas-index" }: { letter?: string; lang?: string; api?: string } = {}): Promise<GetApiMangasIndex6Response> {
  const qs = new URLSearchParams({ "letter": String(letter), "lang": String(lang) }).toString();
  const path = `/api/${encodeURIComponent(String(api))}`;
  return request<GetApiMangasIndex6Response>(`${path}?${qs}`, SHAPE_GetApiMangasIndex6Response, {
    method: "GET",
  });
}

/** GET /api/mangas-index — estado observado 200. */
export async function getApiMangasIndex7({ letter = "G", lang = "es", api = "mangas-index" }: { letter?: string; lang?: string; api?: string } = {}): Promise<GetApiMangasIndex7Response> {
  const qs = new URLSearchParams({ "letter": String(letter), "lang": String(lang) }).toString();
  const path = `/api/${encodeURIComponent(String(api))}`;
  return request<GetApiMangasIndex7Response>(`${path}?${qs}`, SHAPE_GetApiMangasIndex7Response, {
    method: "GET",
  });
}

/** GET /api/mangas-index — estado observado 200. */
export async function getApiMangasIndex8({ letter = "Q", lang = "es", api = "mangas-index" }: { letter?: string; lang?: string; api?: string } = {}): Promise<GetApiMangasIndex8Response> {
  const qs = new URLSearchParams({ "letter": String(letter), "lang": String(lang) }).toString();
  const path = `/api/${encodeURIComponent(String(api))}`;
  return request<GetApiMangasIndex8Response>(`${path}?${qs}`, SHAPE_GetApiMangasIndex8Response, {
    method: "GET",
  });
}

/** GET /api/mangas-index — estado observado 200. */
export async function getApiMangasIndex9({ letter = "P", lang = "es", api = "mangas-index" }: { letter?: string; lang?: string; api?: string } = {}): Promise<GetApiMangasIndex9Response> {
  const qs = new URLSearchParams({ "letter": String(letter), "lang": String(lang) }).toString();
  const path = `/api/${encodeURIComponent(String(api))}`;
  return request<GetApiMangasIndex9Response>(`${path}?${qs}`, SHAPE_GetApiMangasIndex9Response, {
    method: "GET",
  });
}

/** GET /api/mangas-index — estado observado 200. */
export async function getApiMangasIndex10({ letter = "I", lang = "es", api = "mangas-index" }: { letter?: string; lang?: string; api?: string } = {}): Promise<GetApiMangasIndex10Response> {
  const qs = new URLSearchParams({ "letter": String(letter), "lang": String(lang) }).toString();
  const path = `/api/${encodeURIComponent(String(api))}`;
  return request<GetApiMangasIndex10Response>(`${path}?${qs}`, SHAPE_GetApiMangasIndex10Response, {
    method: "GET",
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest6({ lang = "es", type = "all", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest6Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest6Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest6Response, {
    method: "GET",
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest7({ lang = "es", type = "novela", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest7Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest7Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest7Response, {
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
export async function getApiMangas4({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas4Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas4Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas4Response, {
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
export async function getApiRanking6(): Promise<GetApiRanking6Response> {
  return request<GetApiRanking6Response>("/api/ranking", SHAPE_GetApiRanking6Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews10({ type = "manga", slug = "hilos-del-destino-novela" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/hilos-del-destino-novela-capitulo-0-m852 — estado observado 200. */
export async function getChaptersHilosDelDestinoNovelaCapitulo0M852({ chapters = "hilos-del-destino-novela-capitulo-0-m852" }: { chapters?: string } = {}): Promise<GetChaptersHilosDelDestinoNovelaCapitulo0M852Response> {
  return request<GetChaptersHilosDelDestinoNovelaCapitulo0M852Response>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersHilosDelDestinoNovelaCapitulo0M852Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews11({ type = "chapter", slug = "hilos-del-destino-novela-capitulo-0-m852" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas5({ genre = "romance", perPage = "30", order = "views", lang = "es" }: { genre?: string; perPage?: string; order?: string; lang?: string } = {}): Promise<GetApiMangas5Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "order": String(order), "lang": String(lang) }).toString();
  return request<GetApiMangas5Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas5Response, {
    method: "GET",
  });
}

/** GET /api/mangas/hilos-del-destino-novela — estado observado 200. */
export async function getMangasHilosDelDestinoNovela2({ mangas = "hilos-del-destino-novela" }: { mangas?: string } = {}): Promise<GetMangasHilosDelDestinoNovela2Response> {
  return request<GetMangasHilosDelDestinoNovela2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasHilosDelDestinoNovela2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/hilos-del-destino-novela/reactions — estado observado 200. */
export async function getHilosDelDestinoNovelaReactions2({ mangas = "hilos-del-destino-novela" }: { mangas?: string } = {}): Promise<GetHilosDelDestinoNovelaReactions2Response> {
  return request<GetHilosDelDestinoNovelaReactions2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetHilosDelDestinoNovelaReactions2Response, {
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

/** GET /api/mangas/hilos-del-destino-novela/list-stats — estado observado 200. */
export async function getHilosDelDestinoNovelaListStats2({ mangas = "hilos-del-destino-novela", hilosDelDestinoNovela = "list-stats" }: { mangas?: string; hilosDelDestinoNovela?: string } = {}): Promise<GetHilosDelDestinoNovelaListStats2Response> {
  return request<GetHilosDelDestinoNovelaListStats2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(hilosDelDestinoNovela))}`, SHAPE_GetHilosDelDestinoNovelaListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/hilos-del-destino-novela/read-chapters — estado observado 200. */
export async function getHilosDelDestinoNovelaReadChapters2({ mangas = "hilos-del-destino-novela", hilosDelDestinoNovela = "read-chapters" }: { mangas?: string; hilosDelDestinoNovela?: string } = {}): Promise<GetHilosDelDestinoNovelaReadChapters2Response> {
  return request<GetHilosDelDestinoNovelaReadChapters2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(hilosDelDestinoNovela))}`, SHAPE_GetHilosDelDestinoNovelaReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/hilos-del-destino-novela/reviews — estado observado 200. */
export async function getHilosDelDestinoNovelaReviews2({ mangas = "hilos-del-destino-novela" }: { mangas?: string } = {}): Promise<GetHilosDelDestinoNovelaReviews2Response> {
  return request<GetHilosDelDestinoNovelaReviews2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetHilosDelDestinoNovelaReviews2Response, {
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
export async function postApiViews12({ type = "manga", slug = "hilos-del-destino-novela" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/hilos-del-destino-novela-capitulo-0-m852 — estado observado 200. */
export async function getChaptersHilosDelDestinoNovelaCapitulo0M8522({ chapters = "hilos-del-destino-novela-capitulo-0-m852" }: { chapters?: string } = {}): Promise<GetChaptersHilosDelDestinoNovelaCapitulo0M8522Response> {
  return request<GetChaptersHilosDelDestinoNovelaCapitulo0M8522Response>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersHilosDelDestinoNovelaCapitulo0M8522Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews13({ type = "chapter", slug = "hilos-del-destino-novela-capitulo-0-m852" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas7({ genre = "romance", perPage = "30", order = "views", lang = "es" }: { genre?: string; perPage?: string; order?: string; lang?: string } = {}): Promise<GetApiMangas7Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "order": String(order), "lang": String(lang) }).toString();
  return request<GetApiMangas7Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas7Response, {
    method: "GET",
  });
}

/** GET /api/mangas/hilos-del-destino-novela — estado observado 200. */
export async function getMangasHilosDelDestinoNovela3({ mangas = "hilos-del-destino-novela" }: { mangas?: string } = {}): Promise<GetMangasHilosDelDestinoNovela3Response> {
  return request<GetMangasHilosDelDestinoNovela3Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasHilosDelDestinoNovela3Response, {
    method: "GET",
  });
}

/** GET /api/mangas/hilos-del-destino-novela/reactions — estado observado 200. */
export async function getHilosDelDestinoNovelaReactions3({ mangas = "hilos-del-destino-novela" }: { mangas?: string } = {}): Promise<GetHilosDelDestinoNovelaReactions3Response> {
  return request<GetHilosDelDestinoNovelaReactions3Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetHilosDelDestinoNovelaReactions3Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas8({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas8Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas8Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas8Response, {
    method: "GET",
  });
}

/** GET /api/mangas/hilos-del-destino-novela/list-stats — estado observado 200. */
export async function getHilosDelDestinoNovelaListStats3({ mangas = "hilos-del-destino-novela", hilosDelDestinoNovela = "list-stats" }: { mangas?: string; hilosDelDestinoNovela?: string } = {}): Promise<GetHilosDelDestinoNovelaListStats3Response> {
  return request<GetHilosDelDestinoNovelaListStats3Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(hilosDelDestinoNovela))}`, SHAPE_GetHilosDelDestinoNovelaListStats3Response, {
    method: "GET",
  });
}

/** GET /api/mangas/hilos-del-destino-novela/read-chapters — estado observado 200. */
export async function getHilosDelDestinoNovelaReadChapters3({ mangas = "hilos-del-destino-novela", hilosDelDestinoNovela = "read-chapters" }: { mangas?: string; hilosDelDestinoNovela?: string } = {}): Promise<GetHilosDelDestinoNovelaReadChapters3Response> {
  return request<GetHilosDelDestinoNovelaReadChapters3Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(hilosDelDestinoNovela))}`, SHAPE_GetHilosDelDestinoNovelaReadChapters3Response, {
    method: "GET",
  });
}

/** GET /api/mangas/hilos-del-destino-novela/reviews — estado observado 200. */
export async function getHilosDelDestinoNovelaReviews3({ mangas = "hilos-del-destino-novela" }: { mangas?: string } = {}): Promise<GetHilosDelDestinoNovelaReviews3Response> {
  return request<GetHilosDelDestinoNovelaReviews3Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetHilosDelDestinoNovelaReviews3Response, {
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
export async function postApiViews14({ type = "manga", slug = "hilos-del-destino-novela" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest8({ lang = "es", type = "novela", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest8Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest8Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest8Response, {
    method: "GET",
  });
}

/** GET /api/mangas/cuarenta-milenios-de-cultivo-novela — estado observado 200. */
export async function getMangasCuarentaMileniosDeCultivoNovela({ mangas = "cuarenta-milenios-de-cultivo-novela" }: { mangas?: string } = {}): Promise<GetMangasCuarentaMileniosDeCultivoNovelaResponse> {
  return request<GetMangasCuarentaMileniosDeCultivoNovelaResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasCuarentaMileniosDeCultivoNovelaResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reactions — estado observado 200. */
export async function getCuarentaMileniosDeCultivoNovelaReactions({ mangas = "cuarenta-milenios-de-cultivo-novela" }: { mangas?: string } = {}): Promise<GetCuarentaMileniosDeCultivoNovelaReactionsResponse> {
  return request<GetCuarentaMileniosDeCultivoNovelaReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetCuarentaMileniosDeCultivoNovelaReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas9({ genre = "seinen", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas9Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas9Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas9Response, {
    method: "GET",
  });
}

/** GET /api/mangas/cuarenta-milenios-de-cultivo-novela/list-stats — estado observado 200. */
export async function getCuarentaMileniosDeCultivoNovelaListStats({ mangas = "cuarenta-milenios-de-cultivo-novela", cuarentaMileniosDeCultivoNovela = "list-stats" }: { mangas?: string; cuarentaMileniosDeCultivoNovela?: string } = {}): Promise<GetCuarentaMileniosDeCultivoNovelaListStatsResponse> {
  return request<GetCuarentaMileniosDeCultivoNovelaListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(cuarentaMileniosDeCultivoNovela))}`, SHAPE_GetCuarentaMileniosDeCultivoNovelaListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/cuarenta-milenios-de-cultivo-novela/read-chapters — estado observado 200. */
export async function getCuarentaMileniosDeCultivoNovelaReadChapters({ mangas = "cuarenta-milenios-de-cultivo-novela", cuarentaMileniosDeCultivoNovela = "read-chapters" }: { mangas?: string; cuarentaMileniosDeCultivoNovela?: string } = {}): Promise<GetCuarentaMileniosDeCultivoNovelaReadChaptersResponse> {
  return request<GetCuarentaMileniosDeCultivoNovelaReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(cuarentaMileniosDeCultivoNovela))}`, SHAPE_GetCuarentaMileniosDeCultivoNovelaReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reviews — estado observado 200. */
export async function getCuarentaMileniosDeCultivoNovelaReviews({ mangas = "cuarenta-milenios-de-cultivo-novela" }: { mangas?: string } = {}): Promise<GetCuarentaMileniosDeCultivoNovelaReviewsResponse> {
  return request<GetCuarentaMileniosDeCultivoNovelaReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetCuarentaMileniosDeCultivoNovelaReviewsResponse, {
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
export async function postApiViews15({ type = "manga", slug = "cuarenta-milenios-de-cultivo-novela" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas/cuarenta-milenios-de-cultivo-novela/comments — estado observado 200. */
export async function getCuarentaMileniosDeCultivoNovelaComments({ mangas = "cuarenta-milenios-de-cultivo-novela" }: { mangas?: string } = {}): Promise<GetCuarentaMileniosDeCultivoNovelaCommentsResponse> {
  return request<GetCuarentaMileniosDeCultivoNovelaCommentsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/comments`, SHAPE_GetCuarentaMileniosDeCultivoNovelaCommentsResponse, {
    method: "GET",
  });
}

/** GET /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-1-zyqR — estado observado 200. */
export async function getChaptersCuarentaMileniosDeCultivoNovelaCapitulo1ZyqR({ chapters = "cuarenta-milenios-de-cultivo-novela-capitulo-1-zyqR" }: { chapters?: string } = {}): Promise<GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo1ZyqRResponse> {
  return request<GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo1ZyqRResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo1ZyqRResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews16({ type = "chapter", slug = "cuarenta-milenios-de-cultivo-novela-capitulo-1-zyqR" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-2-nvCR — estado observado 200. */
export async function getChaptersCuarentaMileniosDeCultivoNovelaCapitulo2NvCR({ chapters = "cuarenta-milenios-de-cultivo-novela-capitulo-2-nvCR" }: { chapters?: string } = {}): Promise<GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo2NvCRResponse> {
  return request<GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo2NvCRResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo2NvCRResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews17({ type = "chapter", slug = "cuarenta-milenios-de-cultivo-novela-capitulo-2-nvCR" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas/cuarenta-milenios-de-cultivo-novela — estado observado 200. */
export async function getMangasCuarentaMileniosDeCultivoNovela2({ mangas = "cuarenta-milenios-de-cultivo-novela" }: { mangas?: string } = {}): Promise<GetMangasCuarentaMileniosDeCultivoNovela2Response> {
  return request<GetMangasCuarentaMileniosDeCultivoNovela2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasCuarentaMileniosDeCultivoNovela2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reactions — estado observado 200. */
export async function getCuarentaMileniosDeCultivoNovelaReactions2({ mangas = "cuarenta-milenios-de-cultivo-novela" }: { mangas?: string } = {}): Promise<GetCuarentaMileniosDeCultivoNovelaReactions2Response> {
  return request<GetCuarentaMileniosDeCultivoNovelaReactions2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetCuarentaMileniosDeCultivoNovelaReactions2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas10({ genre = "seinen", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas10Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas10Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas10Response, {
    method: "GET",
  });
}

/** GET /api/mangas/cuarenta-milenios-de-cultivo-novela/list-stats — estado observado 200. */
export async function getCuarentaMileniosDeCultivoNovelaListStats2({ mangas = "cuarenta-milenios-de-cultivo-novela", cuarentaMileniosDeCultivoNovela = "list-stats" }: { mangas?: string; cuarentaMileniosDeCultivoNovela?: string } = {}): Promise<GetCuarentaMileniosDeCultivoNovelaListStats2Response> {
  return request<GetCuarentaMileniosDeCultivoNovelaListStats2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(cuarentaMileniosDeCultivoNovela))}`, SHAPE_GetCuarentaMileniosDeCultivoNovelaListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/cuarenta-milenios-de-cultivo-novela/read-chapters — estado observado 200. */
export async function getCuarentaMileniosDeCultivoNovelaReadChapters2({ mangas = "cuarenta-milenios-de-cultivo-novela", cuarentaMileniosDeCultivoNovela = "read-chapters" }: { mangas?: string; cuarentaMileniosDeCultivoNovela?: string } = {}): Promise<GetCuarentaMileniosDeCultivoNovelaReadChapters2Response> {
  return request<GetCuarentaMileniosDeCultivoNovelaReadChapters2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(cuarentaMileniosDeCultivoNovela))}`, SHAPE_GetCuarentaMileniosDeCultivoNovelaReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reviews — estado observado 200. */
export async function getCuarentaMileniosDeCultivoNovelaReviews2({ mangas = "cuarenta-milenios-de-cultivo-novela" }: { mangas?: string } = {}): Promise<GetCuarentaMileniosDeCultivoNovelaReviews2Response> {
  return request<GetCuarentaMileniosDeCultivoNovelaReviews2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetCuarentaMileniosDeCultivoNovelaReviews2Response, {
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
export async function postApiViews18({ type = "manga", slug = "cuarenta-milenios-de-cultivo-novela" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-2-nvCR — estado observado 200. */
export async function getChaptersCuarentaMileniosDeCultivoNovelaCapitulo2NvCR2({ chapters = "cuarenta-milenios-de-cultivo-novela-capitulo-2-nvCR" }: { chapters?: string } = {}): Promise<GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo2NvCR2Response> {
  return request<GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo2NvCR2Response>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo2NvCR2Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews19({ type = "chapter", slug = "cuarenta-milenios-de-cultivo-novela-capitulo-2-nvCR" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/cuarenta-milenios-de-cultivo-novela-capitulo-1-zyqR — estado observado 200. */
export async function getChaptersCuarentaMileniosDeCultivoNovelaCapitulo1ZyqR2({ chapters = "cuarenta-milenios-de-cultivo-novela-capitulo-1-zyqR" }: { chapters?: string } = {}): Promise<GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo1ZyqR2Response> {
  return request<GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo1ZyqR2Response>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersCuarentaMileniosDeCultivoNovelaCapitulo1ZyqR2Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews20({ type = "chapter", slug = "cuarenta-milenios-de-cultivo-novela-capitulo-1-zyqR" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas/cuarenta-milenios-de-cultivo-novela — estado observado 200. */
export async function getMangasCuarentaMileniosDeCultivoNovela3({ mangas = "cuarenta-milenios-de-cultivo-novela" }: { mangas?: string } = {}): Promise<GetMangasCuarentaMileniosDeCultivoNovela3Response> {
  return request<GetMangasCuarentaMileniosDeCultivoNovela3Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasCuarentaMileniosDeCultivoNovela3Response, {
    method: "GET",
  });
}

/** GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reactions — estado observado 200. */
export async function getCuarentaMileniosDeCultivoNovelaReactions3({ mangas = "cuarenta-milenios-de-cultivo-novela" }: { mangas?: string } = {}): Promise<GetCuarentaMileniosDeCultivoNovelaReactions3Response> {
  return request<GetCuarentaMileniosDeCultivoNovelaReactions3Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetCuarentaMileniosDeCultivoNovelaReactions3Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas11({ genre = "seinen", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas11Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas11Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas11Response, {
    method: "GET",
  });
}

/** GET /api/mangas/cuarenta-milenios-de-cultivo-novela/list-stats — estado observado 200. */
export async function getCuarentaMileniosDeCultivoNovelaListStats3({ mangas = "cuarenta-milenios-de-cultivo-novela", cuarentaMileniosDeCultivoNovela = "list-stats" }: { mangas?: string; cuarentaMileniosDeCultivoNovela?: string } = {}): Promise<GetCuarentaMileniosDeCultivoNovelaListStats3Response> {
  return request<GetCuarentaMileniosDeCultivoNovelaListStats3Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(cuarentaMileniosDeCultivoNovela))}`, SHAPE_GetCuarentaMileniosDeCultivoNovelaListStats3Response, {
    method: "GET",
  });
}

/** GET /api/mangas/cuarenta-milenios-de-cultivo-novela/read-chapters — estado observado 200. */
export async function getCuarentaMileniosDeCultivoNovelaReadChapters3({ mangas = "cuarenta-milenios-de-cultivo-novela", cuarentaMileniosDeCultivoNovela = "read-chapters" }: { mangas?: string; cuarentaMileniosDeCultivoNovela?: string } = {}): Promise<GetCuarentaMileniosDeCultivoNovelaReadChapters3Response> {
  return request<GetCuarentaMileniosDeCultivoNovelaReadChapters3Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(cuarentaMileniosDeCultivoNovela))}`, SHAPE_GetCuarentaMileniosDeCultivoNovelaReadChapters3Response, {
    method: "GET",
  });
}

/** GET /api/mangas/cuarenta-milenios-de-cultivo-novela/reviews — estado observado 200. */
export async function getCuarentaMileniosDeCultivoNovelaReviews3({ mangas = "cuarenta-milenios-de-cultivo-novela" }: { mangas?: string } = {}): Promise<GetCuarentaMileniosDeCultivoNovelaReviews3Response> {
  return request<GetCuarentaMileniosDeCultivoNovelaReviews3Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetCuarentaMileniosDeCultivoNovelaReviews3Response, {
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
export async function postApiViews21({ type = "manga", slug = "cuarenta-milenios-de-cultivo-novela" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest9({ lang = "es", type = "novela", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest9Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest9Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest9Response, {
    method: "GET",
  });
}

/** GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela — estado observado 200. */
export async function getMangasUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovela({ mangas = "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela" }: { mangas?: string } = {}): Promise<GetMangasUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaResponse> {
  return request<GetMangasUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/reactions — estado observado 200. */
export async function getUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReactions({ mangas = "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela" }: { mangas?: string } = {}): Promise<GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReactionsResponse> {
  return request<GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas12({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas12Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas12Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas12Response, {
    method: "GET",
  });
}

/** GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/list-stats — estado observado 200. */
export async function getUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaListStats({ mangas = "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela", urbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovela = "list-stats" }: { mangas?: string; urbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovela?: string } = {}): Promise<GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaListStatsResponse> {
  return request<GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(urbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovela))}`, SHAPE_GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/read-chapters — estado observado 200. */
export async function getUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReadChapters({ mangas = "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela", urbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovela = "read-chapters" }: { mangas?: string; urbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovela?: string } = {}): Promise<GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReadChaptersResponse> {
  return request<GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(urbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovela))}`, SHAPE_GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/reviews — estado observado 200. */
export async function getUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReviews({ mangas = "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela" }: { mangas?: string } = {}): Promise<GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReviewsResponse> {
  return request<GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaReviewsResponse, {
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
export async function postApiViews22({ type = "manga", slug = "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela/comments — estado observado 200. */
export async function getUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaComments({ mangas = "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela" }: { mangas?: string } = {}): Promise<GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCommentsResponse> {
  return request<GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCommentsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/comments`, SHAPE_GetUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCommentsResponse, {
    method: "GET",
  });
}

/** GET /api/chapters/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela-capitulo-1-0ig4 — estado observado 200. */
export async function getChaptersUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCapitulo10ig4({ chapters = "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela-capitulo-1-0ig4" }: { chapters?: string } = {}): Promise<GetChaptersUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCapitulo10ig4Response> {
  return request<GetChaptersUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCapitulo10ig4Response>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCapitulo10ig4Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews23({ type = "chapter", slug = "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela-capitulo-1-0ig4" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela-capitulo-2-d3Mv — estado observado 200. */
export async function getChaptersUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCapitulo2D3Mv({ chapters = "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela-capitulo-2-d3Mv" }: { chapters?: string } = {}): Promise<GetChaptersUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCapitulo2D3MvResponse> {
  return request<GetChaptersUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCapitulo2D3MvResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersUrbanTengoUnBuzonEspaciotemporalYPuedoEscribirleAMiYoDelPasadoNovelaCapitulo2D3MvResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews24({ type = "chapter", slug = "urban-tengo-un-buzon-espaciotemporal-y-puedo-escribirle-a-mi-yo-del-pasado-novela-capitulo-2-d3Mv" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/groups — estado observado 200. */
export async function getApiGroups(): Promise<GetApiGroupsResponse> {
  return request<GetApiGroupsResponse>("/api/groups", SHAPE_GetApiGroupsResponse, {
    method: "GET",
  });
}

/** GET /api/groups/insomnio-colectivo — estado observado 200. */
export async function getGroupsInsomnioColectivo({ groups = "insomnio-colectivo" }: { groups?: string } = {}): Promise<GetGroupsInsomnioColectivoResponse> {
  return request<GetGroupsInsomnioColectivoResponse>(`/api/groups/${encodeURIComponent(String(groups))}`, SHAPE_GetGroupsInsomnioColectivoResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/regresion-del-heredero-del-clan-yong — estado observado 200. */
export async function getMangasRegresionDelHerederoDelClanYong({ mangas = "regresion-del-heredero-del-clan-yong" }: { mangas?: string } = {}): Promise<GetMangasRegresionDelHerederoDelClanYongResponse> {
  return request<GetMangasRegresionDelHerederoDelClanYongResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasRegresionDelHerederoDelClanYongResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/regresion-del-heredero-del-clan-yong/reactions — estado observado 200. */
export async function getRegresionDelHerederoDelClanYongReactions({ mangas = "regresion-del-heredero-del-clan-yong" }: { mangas?: string } = {}): Promise<GetRegresionDelHerederoDelClanYongReactionsResponse> {
  return request<GetRegresionDelHerederoDelClanYongReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetRegresionDelHerederoDelClanYongReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas13({ genre = "drama", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas13Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas13Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas13Response, {
    method: "GET",
  });
}

/** GET /api/mangas/regresion-del-heredero-del-clan-yong/list-stats — estado observado 200. */
export async function getRegresionDelHerederoDelClanYongListStats({ mangas = "regresion-del-heredero-del-clan-yong", regresionDelHerederoDelClanYong = "list-stats" }: { mangas?: string; regresionDelHerederoDelClanYong?: string } = {}): Promise<GetRegresionDelHerederoDelClanYongListStatsResponse> {
  return request<GetRegresionDelHerederoDelClanYongListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(regresionDelHerederoDelClanYong))}`, SHAPE_GetRegresionDelHerederoDelClanYongListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/regresion-del-heredero-del-clan-yong/read-chapters — estado observado 200. */
export async function getRegresionDelHerederoDelClanYongReadChapters({ mangas = "regresion-del-heredero-del-clan-yong", regresionDelHerederoDelClanYong = "read-chapters" }: { mangas?: string; regresionDelHerederoDelClanYong?: string } = {}): Promise<GetRegresionDelHerederoDelClanYongReadChaptersResponse> {
  return request<GetRegresionDelHerederoDelClanYongReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(regresionDelHerederoDelClanYong))}`, SHAPE_GetRegresionDelHerederoDelClanYongReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/regresion-del-heredero-del-clan-yong/reviews — estado observado 200. */
export async function getRegresionDelHerederoDelClanYongReviews({ mangas = "regresion-del-heredero-del-clan-yong" }: { mangas?: string } = {}): Promise<GetRegresionDelHerederoDelClanYongReviewsResponse> {
  return request<GetRegresionDelHerederoDelClanYongReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetRegresionDelHerederoDelClanYongReviewsResponse, {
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
export async function postApiViews25({ type = "manga", slug = "regresion-del-heredero-del-clan-yong" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/regresion-del-heredero-del-clan-yong-capitulo-1 — estado observado 200. */
export async function getChaptersRegresionDelHerederoDelClanYongCapitulo({ chapters = "regresion-del-heredero-del-clan-yong-capitulo-1" }: { chapters?: string } = {}): Promise<GetChaptersRegresionDelHerederoDelClanYongCapituloResponse> {
  return request<GetChaptersRegresionDelHerederoDelClanYongCapituloResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersRegresionDelHerederoDelClanYongCapituloResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews26({ type = "chapter", slug = "regresion-del-heredero-del-clan-yong-capitulo-1" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/regresion-del-heredero-del-clan-yong-capitulo-1/comments — estado observado 200. */
export async function getRegresionDelHerederoDelClanYongCapitulo1Comments({ chapters = "regresion-del-heredero-del-clan-yong-capitulo-1" }: { chapters?: string } = {}): Promise<GetRegresionDelHerederoDelClanYongCapitulo1CommentsResponse> {
  return request<GetRegresionDelHerederoDelClanYongCapitulo1CommentsResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}/comments`, SHAPE_GetRegresionDelHerederoDelClanYongCapitulo1CommentsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/regresion-del-heredero-del-clan-yong — estado observado 200. */
export async function getMangasRegresionDelHerederoDelClanYong2({ mangas = "regresion-del-heredero-del-clan-yong" }: { mangas?: string } = {}): Promise<GetMangasRegresionDelHerederoDelClanYong2Response> {
  return request<GetMangasRegresionDelHerederoDelClanYong2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasRegresionDelHerederoDelClanYong2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/regresion-del-heredero-del-clan-yong/reactions — estado observado 200. */
export async function getRegresionDelHerederoDelClanYongReactions2({ mangas = "regresion-del-heredero-del-clan-yong" }: { mangas?: string } = {}): Promise<GetRegresionDelHerederoDelClanYongReactions2Response> {
  return request<GetRegresionDelHerederoDelClanYongReactions2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetRegresionDelHerederoDelClanYongReactions2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas14({ genre = "drama", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas14Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas14Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas14Response, {
    method: "GET",
  });
}

/** GET /api/mangas/regresion-del-heredero-del-clan-yong/list-stats — estado observado 200. */
export async function getRegresionDelHerederoDelClanYongListStats2({ mangas = "regresion-del-heredero-del-clan-yong", regresionDelHerederoDelClanYong = "list-stats" }: { mangas?: string; regresionDelHerederoDelClanYong?: string } = {}): Promise<GetRegresionDelHerederoDelClanYongListStats2Response> {
  return request<GetRegresionDelHerederoDelClanYongListStats2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(regresionDelHerederoDelClanYong))}`, SHAPE_GetRegresionDelHerederoDelClanYongListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/regresion-del-heredero-del-clan-yong/read-chapters — estado observado 200. */
export async function getRegresionDelHerederoDelClanYongReadChapters2({ mangas = "regresion-del-heredero-del-clan-yong", regresionDelHerederoDelClanYong = "read-chapters" }: { mangas?: string; regresionDelHerederoDelClanYong?: string } = {}): Promise<GetRegresionDelHerederoDelClanYongReadChapters2Response> {
  return request<GetRegresionDelHerederoDelClanYongReadChapters2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(regresionDelHerederoDelClanYong))}`, SHAPE_GetRegresionDelHerederoDelClanYongReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/regresion-del-heredero-del-clan-yong/reviews — estado observado 200. */
export async function getRegresionDelHerederoDelClanYongReviews2({ mangas = "regresion-del-heredero-del-clan-yong" }: { mangas?: string } = {}): Promise<GetRegresionDelHerederoDelClanYongReviews2Response> {
  return request<GetRegresionDelHerederoDelClanYongReviews2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetRegresionDelHerederoDelClanYongReviews2Response, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking14(): Promise<GetApiRanking14Response> {
  return request<GetApiRanking14Response>("/api/ranking", SHAPE_GetApiRanking14Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews27({ type = "manga", slug = "regresion-del-heredero-del-clan-yong" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/groups/insomnio-colectivo — estado observado 200. */
export async function getGroupsInsomnioColectivo2({ groups = "insomnio-colectivo" }: { groups?: string } = {}): Promise<GetGroupsInsomnioColectivo2Response> {
  return request<GetGroupsInsomnioColectivo2Response>(`/api/groups/${encodeURIComponent(String(groups))}`, SHAPE_GetGroupsInsomnioColectivo2Response, {
    method: "GET",
  });
}

/** GET /api/groups — estado observado 200. */
export async function getApiGroups2(): Promise<GetApiGroups2Response> {
  return request<GetApiGroups2Response>("/api/groups", SHAPE_GetApiGroups2Response, {
    method: "GET",
  });
}

/** GET /api/groups/shadow-scan — estado observado 200. */
export async function getGroupsShadowScan({ groups = "shadow-scan" }: { groups?: string } = {}): Promise<GetGroupsShadowScanResponse> {
  return request<GetGroupsShadowScanResponse>(`/api/groups/${encodeURIComponent(String(groups))}`, SHAPE_GetGroupsShadowScanResponse, {
    method: "GET",
  });
}

/** GET /api/groups — estado observado 200. */
export async function getApiGroups3(): Promise<GetApiGroups3Response> {
  return request<GetApiGroups3Response>("/api/groups", SHAPE_GetApiGroups3Response, {
    method: "GET",
  });
}

/** GET /api/groups/scan-solecito — estado observado 200. */
export async function getGroupsScanSolecito({ groups = "scan-solecito" }: { groups?: string } = {}): Promise<GetGroupsScanSolecitoResponse> {
  return request<GetGroupsScanSolecitoResponse>(`/api/groups/${encodeURIComponent(String(groups))}`, SHAPE_GetGroupsScanSolecitoResponse, {
    method: "GET",
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest10({ lang = "es", type = "all", page = "1" }: { lang?: string; type?: string; page?: string } = {}): Promise<GetChaptersLatest10Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page) }).toString();
  return request<GetChaptersLatest10Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest10Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas15({ order = "views_today", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas15Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas15Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas15Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas16({ order = "views_week", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas16Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas16Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas16Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas17({ order = "views_month", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas17Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas17Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas17Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas18({ order = "new", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas18Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas18Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas18Response, {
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
export async function getCommentsHighlights({ tab = "top", limit = "6", lang = "es" }: { tab?: string; limit?: string; lang?: string } = {}): Promise<GetCommentsHighlightsResponse> {
  const qs = new URLSearchParams({ "tab": String(tab), "limit": String(limit), "lang": String(lang) }).toString();
  return request<GetCommentsHighlightsResponse>(`/api/comments/highlights?${qs}`, SHAPE_GetCommentsHighlightsResponse, {
    method: "GET",
  });
}
````
