# Sin_nombre_4385cb.zip — Cliente API TypeScript

Contenido completo del zip, un archivo por sección y en el mismo orden lógico.

## Estructura

```
Sin_nombre_4385cb.zip
├── package.json
├── tsconfig.json
├── README.md
├── demo.ts
└── api_client.ts
```

## Índice

1. [package.json](#1-package-json) — 241 bytes
2. [tsconfig.json](#2-tsconfig-json) — 319 bytes
3. [README.md](#3-readme-md) — 24,852 bytes
4. [demo.ts](#4-demo-ts) — 42,823 bytes
5. [api_client.ts](#5-api-client-ts) — 531,612 bytes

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
| 1 | GET | /api/mangas?order=views&per_page=6&lang=e… | 200 | query: order, per_page, lang |
| 2 | GET | /api/search?lang=en&q=Bestias… | 200 | query: lang, q |
| 3 | GET | /api/mangas?lang=en&per_page=24&order=dat… | 200 | query: lang, per_page, order, page, q |
| 4 | GET | /api/chapters/latest?lang=en&type=all&page=1… | 200 | query: lang, type, page |
| 5 | GET | /api/mangas?order=views_today&per_page=12… | 200 | query: order, per_page, lang |
| 6 | GET | /api/mangas?order=views_week&per_page=12&… | 200 | query: order, per_page, lang |
| 7 | GET | /api/mangas?order=views_month&per_page=12… | 200 | query: order, per_page, lang |
| 8 | GET | /api/mangas?order=new&per_page=12&lang=en… | 200 | query: order, per_page, lang |
| 9 | GET | /api/groups | 200 | — |
| 10 | GET | /api/comments/highlights?tab=top&limit=6&lang=en… | 200 | query: tab, limit, lang |
| 11 | GET | /api/genres?lang=es… | 200 | query: lang |
| 12 | GET | /api/mangas?order=views&per_page=18&lang=… | 200 | query: order, per_page, lang |
| 13 | GET | /api/notifications | 200 | — |
| 14 | GET | /api/chapters/latest?lang=es&type=all&page=1… | 200 | query: lang, type, page |
| 15 | GET | /api/mangas?order=views_today&per_page=12… | 200 | query: order, per_page, lang |
| 16 | GET | /api/mangas?order=views_week&per_page=12&… | 200 | query: order, per_page, lang |
| 17 | GET | /api/mangas?order=views_month&per_page=12… | 200 | query: order, per_page, lang |
| 18 | GET | /api/mangas?order=new&per_page=12&lang=es… | 200 | query: order, per_page, lang |
| 19 | GET | /api/groups | 200 | — |
| 20 | GET | /api/comments/highlights?tab=top&limit=6&lang=es… | 200 | query: tab, limit, lang |
| 21 | GET | /api/search?lang=es&q=Bestias… | 200 | query: lang, q |
| 22 | GET | /api/mangas?lang=es&per_page=24&order=dat… | 200 | query: lang, per_page, order, page, q |
| 23 | GET | /api/mangas/bestias-que-cruzan-la-linea | 200 | ruta: mangas |
| 24 | GET | /api/mangas/bestias-que-cruzan-la-linea/reactions | 200 | ruta: mangas |
| 25 | GET | /api/mangas?genre=drama&per_page=14&lang=… | 200 | query: genre, per_page, lang |
| 26 | GET | /api/mangas/bestias-que-cruzan-la-linea/list-stats | 200 | ruta: mangas, bestias_que_cruzan_la_linea |
| 27 | GET | /api/mangas/bestias-que-cruzan-la-linea/read-chapters | 200 | ruta: mangas, bestias_que_cruzan_la_linea |
| 28 | GET | /api/mangas/bestias-que-cruzan-la-linea/reviews | 200 | ruta: mangas |
| 29 | GET | /api/ranking | 200 | — |
| 30 | POST | /api/views | 204 | cuerpo JSON |
| 31 | GET | /api/chapters/latest?lang=es&type=all&page=1… | 200 | query: lang, type, page |
| 32 | GET | /api/mangas?order=views_today&per_page=12… | 200 | query: order, per_page, lang |
| 33 | GET | /api/mangas?order=views_week&per_page=12&… | 200 | query: order, per_page, lang |
| 34 | GET | /api/mangas?order=views_month&per_page=12… | 200 | query: order, per_page, lang |
| 35 | GET | /api/mangas?order=new&per_page=12&lang=es… | 200 | query: order, per_page, lang |
| 36 | GET | /api/groups | 200 | — |
| 37 | GET | /api/comments/highlights?tab=top&limit=6&lang=es… | 200 | query: tab, limit, lang |
| 38 | GET | /api/chapters/someone-stop-her-chapter-122-9Ag4 | 200 | ruta: chapters |
| 39 | POST | /api/views | 204 | cuerpo JSON |
| 40 | GET | /api/mangas?genre=en-drama&per_page=30&or… | 200 | query: genre, per_page, order, lang |
| 41 | GET | /api/mangas?genre=en-romance&per_page=30&… | 200 | query: genre, per_page, order, lang |
| 42 | GET | /api/mangas?per_page=30&order=views&lang=… | 200 | query: per_page, order, lang |
| 43 | GET | /api/chapters/latest?lang=es&type=all&page=1… | 200 | query: lang, type, page |
| 44 | GET | /api/mangas?order=views_today&per_page=12… | 200 | query: order, per_page, lang |
| 45 | GET | /api/mangas?order=views_week&per_page=12&… | 200 | query: order, per_page, lang |
| 46 | GET | /api/mangas?order=views_month&per_page=12… | 200 | query: order, per_page, lang |
| 47 | GET | /api/mangas?order=new&per_page=12&lang=es… | 200 | query: order, per_page, lang |
| 48 | GET | /api/groups | 200 | — |
| 49 | GET | /api/comments/highlights?tab=top&limit=6&lang=es… | 200 | query: tab, limit, lang |
| 50 | GET | /api/mangas/solicitud-especial-para-recien-casados | 200 | ruta: mangas |
| 51 | GET | /api/mangas/solicitud-especial-para-recien-casados/reactions | 200 | ruta: mangas |
| 52 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 53 | GET | /api/mangas/solicitud-especial-para-recien-casados/list-stats | 200 | ruta: mangas, solicitud_especial_para_recien_casados |
| 54 | GET | /api/mangas/solicitud-especial-para-recien-casados/read-chapters | 200 | ruta: mangas, solicitud_especial_para_recien_casados |
| 55 | GET | /api/mangas/solicitud-especial-para-recien-casados/reviews | 200 | ruta: mangas |
| 56 | GET | /api/ranking | 200 | — |
| 57 | POST | /api/views | 204 | cuerpo JSON |
| 58 | GET | /api/chapters/solicitud-especial-para-recien-casados-capitulo-1-G4RD | 200 | ruta: chapters |
| 59 | POST | /api/views | 204 | cuerpo JSON |
| 60 | GET | /api/chapters/solicitud-especial-para-recien-casados-capitulo-1-G4RD/comments | 200 | ruta: chapters |
| 61 | GET | /api/mangas/solicitud-especial-para-recien-casados | 200 | ruta: mangas |
| 62 | GET | /api/mangas/solicitud-especial-para-recien-casados/reactions | 200 | ruta: mangas |
| 63 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 64 | GET | /api/mangas/solicitud-especial-para-recien-casados/list-stats | 200 | ruta: mangas, solicitud_especial_para_recien_casados |
| 65 | GET | /api/mangas/solicitud-especial-para-recien-casados/read-chapters | 200 | ruta: mangas, solicitud_especial_para_recien_casados |
| 66 | GET | /api/mangas/solicitud-especial-para-recien-casados/reviews | 200 | ruta: mangas |
| 67 | GET | /api/ranking | 200 | — |
| 68 | POST | /api/views | 204 | cuerpo JSON |
| 69 | GET | /api/chapters/latest?lang=es&type=all&page=1… | 200 | query: lang, type, page |
| 70 | GET | /api/mangas?order=views_today&per_page=12… | 200 | query: order, per_page, lang |
| 71 | GET | /api/mangas?order=views_week&per_page=12&… | 200 | query: order, per_page, lang |
| 72 | GET | /api/mangas?order=views_month&per_page=12… | 200 | query: order, per_page, lang |
| 73 | GET | /api/mangas?order=new&per_page=12&lang=es… | 200 | query: order, per_page, lang |
| 74 | GET | /api/groups | 200 | — |
| 75 | GET | /api/comments/highlights?tab=top&limit=6&lang=es… | 200 | query: tab, limit, lang |
| 76 | GET | /api/mangas/caida-oscura-18 | 200 | ruta: mangas |
| 77 | GET | /api/mangas/caida-oscura-18/reactions | 200 | ruta: mangas |
| 78 | GET | /api/mangas?genre=18&per_page=14&lang=es… | 200 | query: genre, per_page, lang |
| 79 | GET | /api/mangas/caida-oscura-18/list-stats | 200 | ruta: mangas, caida_oscura_18 |
| 80 | GET | /api/mangas/caida-oscura-18/read-chapters | 200 | ruta: mangas, caida_oscura_18 |
| 81 | GET | /api/mangas/caida-oscura-18/reviews | 200 | ruta: mangas |
| 82 | GET | /api/ranking | 200 | — |
| 83 | POST | /api/views | 204 | cuerpo JSON |
| 84 | GET | /api/chapters/caida-oscura-18-capitulo-1 | 200 | ruta: chapters |
| 85 | POST | /api/views | 204 | cuerpo JSON |
| 86 | GET | /api/chapters/latest?lang=es&type=all&page=1… | 200 | query: lang, type, page |
| 87 | GET | /api/mangas?order=views_today&per_page=12… | 200 | query: order, per_page, lang |
| 88 | GET | /api/mangas?order=views_week&per_page=12&… | 200 | query: order, per_page, lang |
| 89 | GET | /api/mangas?order=views_month&per_page=12… | 200 | query: order, per_page, lang |
| 90 | GET | /api/mangas?order=new&per_page=12&lang=es… | 200 | query: order, per_page, lang |
| 91 | GET | /api/groups | 200 | — |
| 92 | GET | /api/comments/highlights?tab=top&limit=6&lang=es… | 200 | query: tab, limit, lang |
| 93 | GET | /api/notifications | 200 | — |
| 94 | GET | /api/chapters/un-juego-de-roles-para-romper-esta-maldicion-capitulo-8-H45E | 200 | ruta: chapters |
| 95 | POST | /api/views | 204 | cuerpo JSON |
| 96 | GET | /api/mangas?genre=romance&per_page=30&ord… | 200 | query: genre, per_page, order, lang |
| 97 | GET | /api/chapters/latest?lang=es&type=all&page=1… | 200 | query: lang, type, page |
| 98 | GET | /api/mangas?order=views_today&per_page=12… | 200 | query: order, per_page, lang |
| 99 | GET | /api/mangas?order=views_week&per_page=12&… | 200 | query: order, per_page, lang |
| 100 | GET | /api/mangas?order=views_month&per_page=12… | 200 | query: order, per_page, lang |
| 101 | GET | /api/mangas?order=new&per_page=12&lang=es… | 200 | query: order, per_page, lang |
| 102 | GET | /api/groups | 200 | — |
| 103 | GET | /api/comments/highlights?tab=top&limit=6&lang=es… | 200 | query: tab, limit, lang |
| 104 | GET | /api/genres?lang=es… | 200 | query: lang |
| 105 | GET | /api/mangas?order=date&per_page=30&page=1… | 200 | query: order, per_page, page, lang |
| 106 | GET | /api/mangas/cuna-todopoderoso | 200 | ruta: mangas |
| 107 | GET | /api/mangas/cuna-todopoderoso/reactions | 200 | ruta: mangas |
| 108 | GET | /api/mangas?genre=guideverse&per_page=14&… | 200 | query: genre, per_page, lang |
| 109 | GET | /api/mangas/cuna-todopoderoso/list-stats | 200 | ruta: mangas, cuna_todopoderoso |
| 110 | GET | /api/mangas/cuna-todopoderoso/read-chapters | 200 | ruta: mangas, cuna_todopoderoso |
| 111 | GET | /api/mangas/cuna-todopoderoso/reviews | 200 | ruta: mangas |
| 112 | GET | /api/ranking | 200 | — |
| 113 | POST | /api/views | 204 | cuerpo JSON |
| 114 | GET | /api/chapters/cuna-todopoderoso-capitulo-30-Ozqt | 200 | ruta: chapters |
| 115 | POST | /api/views | 204 | cuerpo JSON |
| 116 | GET | /api/mangas/cuna-todopoderoso | 200 | ruta: mangas |
| 117 | GET | /api/mangas/cuna-todopoderoso/reactions | 200 | ruta: mangas |
| 118 | GET | /api/mangas?genre=guideverse&per_page=14&… | 200 | query: genre, per_page, lang |
| 119 | GET | /api/mangas/cuna-todopoderoso/list-stats | 200 | ruta: mangas, cuna_todopoderoso |
| 120 | GET | /api/mangas/cuna-todopoderoso/read-chapters | 200 | ruta: mangas, cuna_todopoderoso |
| 121 | GET | /api/mangas/cuna-todopoderoso/reviews | 200 | ruta: mangas |
| 122 | GET | /api/ranking | 200 | — |
| 123 | POST | /api/views | 204 | cuerpo JSON |
| 124 | GET | /api/chapters/latest?lang=es&type=all&page=1&per_p… | 200 | query: lang, type, page, per_page |
| 125 | GET | /api/mangas/un-juego-de-roles-para-romper-esta-maldicion | 200 | ruta: mangas |
| 126 | GET | /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reactions | 200 | ruta: mangas |
| 127 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 128 | GET | /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/list-stats | 200 | ruta: mangas, un_juego_de_roles_para_romper_esta_maldicion |
| 129 | GET | /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/read-chapters | 200 | ruta: mangas, un_juego_de_roles_para_romper_esta_maldicion |
| 130 | GET | /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reviews | 200 | ruta: mangas |
| 131 | GET | /api/ranking | 200 | — |
| 132 | POST | /api/views | 204 | cuerpo JSON |
| 133 | GET | /api/chapters/un-juego-de-roles-para-romper-esta-maldicion-capitulo-1-nGBM | 200 | ruta: chapters |
| 134 | POST | /api/views | 204 | cuerpo JSON |
| 135 | GET | /api/mangas/un-juego-de-roles-para-romper-esta-maldicion | 200 | ruta: mangas |
| 136 | GET | /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reactions | 200 | ruta: mangas |
| 137 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 138 | GET | /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/list-stats | 200 | ruta: mangas, un_juego_de_roles_para_romper_esta_maldicion |
| 139 | GET | /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/read-chapters | 200 | ruta: mangas, un_juego_de_roles_para_romper_esta_maldicion |
| 140 | GET | /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reviews | 200 | ruta: mangas |
| 141 | GET | /api/ranking | 200 | — |
| 142 | POST | /api/views | 204 | cuerpo JSON |
| 143 | GET | /api/chapters/latest?lang=es&type=all&page=1&per_p… | 200 | query: lang, type, page, per_page |
| 144 | GET | /api/chapters/latest?lang=es&type=manhwa&page=1&pe… | 200 | query: lang, type, page, per_page |
| 145 | GET | /api/mangas/amor-intrusivo-agregar-a-lista | 200 | ruta: mangas |
| 146 | GET | /api/mangas/amor-intrusivo-agregar-a-lista/reactions | 200 | ruta: mangas |
| 147 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 148 | GET | /api/mangas/amor-intrusivo-agregar-a-lista/list-stats | 200 | ruta: mangas, amor_intrusivo_agregar_a_lista |
| 149 | GET | /api/mangas/amor-intrusivo-agregar-a-lista/read-chapters | 200 | ruta: mangas, amor_intrusivo_agregar_a_lista |
| 150 | GET | /api/mangas/amor-intrusivo-agregar-a-lista/reviews | 200 | ruta: mangas |
| 151 | GET | /api/ranking | 200 | — |
| 152 | POST | /api/views | 204 | cuerpo JSON |
| 153 | GET | /api/chapters/amor-intrusivo-capitulo-1 | 200 | ruta: chapters |
| 154 | POST | /api/views | 204 | cuerpo JSON |
| 155 | GET | /api/mangas/amor-intrusivo-agregar-a-lista | 200 | ruta: mangas |
| 156 | GET | /api/mangas/amor-intrusivo-agregar-a-lista/reactions | 200 | ruta: mangas |
| 157 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 158 | GET | /api/mangas/amor-intrusivo-agregar-a-lista/list-stats | 200 | ruta: mangas, amor_intrusivo_agregar_a_lista |
| 159 | GET | /api/mangas/amor-intrusivo-agregar-a-lista/read-chapters | 200 | ruta: mangas, amor_intrusivo_agregar_a_lista |
| 160 | GET | /api/mangas/amor-intrusivo-agregar-a-lista/reviews | 200 | ruta: mangas |
| 161 | GET | /api/ranking | 200 | — |
| 162 | POST | /api/views | 204 | cuerpo JSON |
| 163 | GET | /api/chapters/latest?lang=es&type=manhwa&page=1&pe… | 200 | query: lang, type, page, per_page |
| 164 | GET | /api/chapters/latest?lang=es&type=manga&page=1&per… | 200 | query: lang, type, page, per_page |
| 165 | GET | /api/mangas/robando-a-la-novia | 200 | ruta: mangas |
| 166 | GET | /api/mangas/robando-a-la-novia/reactions | 200 | ruta: mangas |
| 167 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 168 | GET | /api/mangas/robando-a-la-novia/list-stats | 200 | ruta: mangas, robando_a_la_novia |
| 169 | GET | /api/mangas/robando-a-la-novia/read-chapters | 200 | ruta: mangas, robando_a_la_novia |
| 170 | GET | /api/mangas/robando-a-la-novia/reviews | 200 | ruta: mangas |
| 171 | GET | /api/ranking | 200 | — |
| 172 | POST | /api/views | 204 | cuerpo JSON |
| 173 | GET | /api/chapters/robando-a-la-novia-chapter-1-wYix | 200 | ruta: chapters |
| 174 | POST | /api/views | 204 | cuerpo JSON |
| 175 | GET | /api/mangas/robando-a-la-novia | 200 | ruta: mangas |
| 176 | GET | /api/mangas/robando-a-la-novia/reactions | 200 | ruta: mangas |
| 177 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 178 | GET | /api/mangas/robando-a-la-novia/list-stats | 200 | ruta: mangas, robando_a_la_novia |
| 179 | GET | /api/mangas/robando-a-la-novia/read-chapters | 200 | ruta: mangas, robando_a_la_novia |
| 180 | GET | /api/mangas/robando-a-la-novia/reviews | 200 | ruta: mangas |
| 181 | GET | /api/ranking | 200 | — |
| 182 | POST | /api/views | 204 | cuerpo JSON |
| 183 | GET | /api/chapters/latest?lang=es&type=manga&page=1&per… | 200 | query: lang, type, page, per_page |
| 184 | GET | /api/chapters/latest?lang=es&type=manhua&page=1&pe… | 200 | query: lang, type, page, per_page |
| 185 | GET | /api/mangas/nova | 200 | — |
| 186 | GET | /api/mangas/nova/reactions | 200 | — |
| 187 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 188 | GET | /api/mangas/nova/list-stats | 200 | ruta: nova |
| 189 | GET | /api/mangas/nova/read-chapters | 200 | ruta: nova |
| 190 | GET | /api/mangas/nova/reviews | 200 | — |
| 191 | GET | /api/ranking | 200 | — |
| 192 | POST | /api/views | 204 | cuerpo JSON |
| 193 | GET | /api/chapters/nova-capitulo-1-CNav | 200 | ruta: chapters |
| 194 | POST | /api/views | 204 | cuerpo JSON |
| 195 | GET | /api/mangas/nova | 200 | — |
| 196 | GET | /api/mangas/nova/reactions | 200 | — |
| 197 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 198 | GET | /api/mangas/nova/list-stats | 200 | ruta: nova |
| 199 | GET | /api/mangas/nova/read-chapters | 200 | ruta: nova |
| 200 | GET | /api/mangas/nova/reviews | 200 | — |
| 201 | GET | /api/ranking | 200 | — |
| 202 | POST | /api/views | 204 | cuerpo JSON |
| 203 | GET | /api/chapters/latest?lang=es&type=manhua&page=1&pe… | 200 | query: lang, type, page, per_page |
| 204 | GET | /api/chapters/latest?lang=es&type=novela&page=1&pe… | 200 | query: lang, type, page, per_page |
| 205 | GET | /api/mangas/hilos-del-destino-novela | 200 | ruta: mangas |
| 206 | GET | /api/mangas/hilos-del-destino-novela/reactions | 200 | ruta: mangas |
| 207 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 208 | GET | /api/mangas/hilos-del-destino-novela/list-stats | 200 | ruta: mangas, hilos_del_destino_novela |
| 209 | GET | /api/mangas/hilos-del-destino-novela/read-chapters | 200 | ruta: mangas, hilos_del_destino_novela |
| 210 | GET | /api/mangas/hilos-del-destino-novela/reviews | 200 | ruta: mangas |
| 211 | GET | /api/ranking | 200 | — |
| 212 | POST | /api/views | 204 | cuerpo JSON |
| 213 | GET | /api/chapters/hilos-del-destino-novela-capitulo-0-m852 | 200 | ruta: chapters |
| 214 | POST | /api/views | 204 | cuerpo JSON |
| 215 | GET | /api/mangas?genre=romance&per_page=30&ord… | 200 | query: genre, per_page, order, lang |
| 216 | GET | /api/mangas/hilos-del-destino-novela | 200 | ruta: mangas |
| 217 | GET | /api/mangas/hilos-del-destino-novela/reactions | 200 | ruta: mangas |
| 218 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 219 | GET | /api/mangas/hilos-del-destino-novela/list-stats | 200 | ruta: mangas, hilos_del_destino_novela |
| 220 | GET | /api/mangas/hilos-del-destino-novela/read-chapters | 200 | ruta: mangas, hilos_del_destino_novela |
| 221 | GET | /api/mangas/hilos-del-destino-novela/reviews | 200 | ruta: mangas |
| 222 | GET | /api/ranking | 200 | — |
| 223 | POST | /api/views | 204 | cuerpo JSON |
| 224 | GET | /api/chapters/latest?lang=es&type=novela&page=1&pe… | 200 | query: lang, type, page, per_page |
| 225 | GET | /api/chapters/latest?lang=es&type=manhua&page=1&pe… | 200 | query: lang, type, page, per_page |
| 226 | GET | /api/genres?lang=es… | 200 | query: lang |
| 227 | GET | /api/mangas?genre=shonen&order=views&per_… | 200 | query: genre, order, per_page, page, lang |
| 228 | GET | /api/mangas/naruto | 200 | — |
| 229 | GET | /api/mangas/naruto/reactions | 200 | — |
| 230 | GET | /api/mangas?genre=drama&per_page=14&lang=… | 200 | query: genre, per_page, lang |
| 231 | GET | /api/mangas/naruto/list-stats | 200 | ruta: naruto |
| 232 | GET | /api/mangas/naruto/read-chapters | 200 | ruta: naruto |
| 233 | GET | /api/mangas/naruto/reviews | 200 | — |
| 234 | GET | /api/ranking | 200 | — |
| 235 | POST | /api/views | 204 | cuerpo JSON |
| 236 | GET | /api/chapters/naruto-capitulo-99991-dyfu | 200 | ruta: chapters |
| 237 | POST | /api/views | 204 | cuerpo JSON |
| 238 | GET | /api/mangas?genre=drama&per_page=30&order… | 200 | query: genre, per_page, order, lang |
| 239 | GET | /api/mangas/naruto | 200 | — |
| 240 | GET | /api/mangas/naruto/reactions | 200 | — |
| 241 | GET | /api/mangas?genre=drama&per_page=14&lang=… | 200 | query: genre, per_page, lang |
| 242 | GET | /api/mangas/naruto/list-stats | 200 | ruta: naruto |
| 243 | GET | /api/mangas/naruto/read-chapters | 200 | ruta: naruto |
| 244 | GET | /api/mangas/naruto/reviews | 200 | — |
| 245 | GET | /api/ranking | 200 | — |
| 246 | POST | /api/views | 204 | cuerpo JSON |
| 247 | GET | /api/mangas?genre=shonen&order=views&per_… | 200 | query: genre, order, per_page, page, lang |
| 248 | GET | /api/genres?lang=es… | 200 | query: lang |
| 249 | GET | /api/mangas?genre=seinen&order=views&per_… | 200 | query: genre, order, per_page, page, lang |
| 250 | GET | /api/mangas/realmente-me-estas-diciendo-que-lo-haga | 200 | ruta: mangas |
| 251 | GET | /api/mangas/realmente-me-estas-diciendo-que-lo-haga/reactions | 200 | ruta: mangas |
| 252 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 253 | GET | /api/mangas/realmente-me-estas-diciendo-que-lo-haga/list-stats | 200 | ruta: mangas, realmente_me_estas_diciendo_que_lo_haga |
| 254 | GET | /api/mangas/realmente-me-estas-diciendo-que-lo-haga/read-chapters | 200 | ruta: mangas, realmente_me_estas_diciendo_que_lo_haga |
| 255 | GET | /api/mangas/realmente-me-estas-diciendo-que-lo-haga/reviews | 200 | ruta: mangas |
| 256 | GET | /api/ranking | 200 | — |
| 257 | POST | /api/views | 204 | cuerpo JSON |
| 258 | GET | /api/mangas?genre=seinen&order=views&per_… | 200 | query: genre, order, per_page, page, lang |
| 259 | GET | /api/mangas/mi-esposa-es-una-chica-magica | 200 | ruta: mangas |
| 260 | GET | /api/mangas/mi-esposa-es-una-chica-magica/reactions | 200 | ruta: mangas |
| 261 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 262 | GET | /api/mangas/mi-esposa-es-una-chica-magica/list-stats | 200 | ruta: mangas, mi_esposa_es_una_chica_magica |
| 263 | GET | /api/mangas/mi-esposa-es-una-chica-magica/read-chapters | 200 | ruta: mangas, mi_esposa_es_una_chica_magica |
| 264 | GET | /api/mangas/mi-esposa-es-una-chica-magica/reviews | 200 | ruta: mangas |
| 265 | GET | /api/ranking | 200 | — |
| 266 | POST | /api/views | 204 | cuerpo JSON |
| 267 | GET | /api/chapters/mi-esposa-es-una-chica-magica-capitulo-0 | 200 | ruta: chapters |
| 268 | POST | /api/views | 204 | cuerpo JSON |
| 269 | POST | /api/chapter-reports/public | 200 | ruta: api · cuerpo JSON |
| 270 | GET | /api/mangas/mi-esposa-es-una-chica-magica | 200 | ruta: mangas |
| 271 | GET | /api/mangas/mi-esposa-es-una-chica-magica/reactions | 200 | ruta: mangas |
| 272 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 273 | GET | /api/mangas/mi-esposa-es-una-chica-magica/list-stats | 200 | ruta: mangas, mi_esposa_es_una_chica_magica |
| 274 | GET | /api/mangas/mi-esposa-es-una-chica-magica/read-chapters | 200 | ruta: mangas, mi_esposa_es_una_chica_magica |
| 275 | GET | /api/mangas/mi-esposa-es-una-chica-magica/reviews | 200 | ruta: mangas |
| 276 | GET | /api/ranking | 200 | — |
| 277 | POST | /api/views | 204 | cuerpo JSON |
| 278 | GET | /api/mangas?genre=seinen&order=views&per_… | 200 | query: genre, order, per_page, page, lang |
| 279 | GET | /api/genres?lang=es… | 200 | query: lang |
| 280 | GET | /api/mangas?genre=josei&order=views&per_p… | 200 | query: genre, order, per_page, page, lang |
| 281 | GET | /api/mangas/complejo-de-amigos-de-la-infancia | 200 | ruta: mangas |
| 282 | GET | /api/mangas/complejo-de-amigos-de-la-infancia/reactions | 200 | ruta: mangas |
| 283 | GET | /api/mangas?genre=romance&per_page=14&lan… | 200 | query: genre, per_page, lang |
| 284 | GET | /api/mangas/complejo-de-amigos-de-la-infancia/list-stats | 200 | ruta: mangas, complejo_de_amigos_de_la_infancia |
| 285 | GET | /api/mangas/complejo-de-amigos-de-la-infancia/read-chapters | 200 | ruta: mangas, complejo_de_amigos_de_la_infancia |
| 286 | GET | /api/mangas/complejo-de-amigos-de-la-infancia/reviews | 200 | ruta: mangas |
| 287 | GET | /api/ranking | 200 | — |
| 288 | POST | /api/views | 204 | cuerpo JSON |

## Autenticación detectada

- No se detectaron credenciales en el tráfico capturado.

## Notas

- Los valores observados (query, segmentos de ruta y cuerpo) van como **valores por defecto** de cada función: sobrescríbelos al llamar (p. ej. `get_v1_products(limit="10")`).
- Los endpoints con estado **204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204, 204** responden sin cuerpo: la función devuelve `None`/`null` sin intentar leer la respuesta.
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
  getApiSearch,
  getApiMangas2,
  getChaptersLatest,
  getApiMangas3,
  getApiMangas4,
  getApiMangas5,
  getApiMangas6,
  getApiGroups,
  getCommentsHighlights,
  getApiGenres,
  getApiMangas7,
  getApiNotifications,
  getChaptersLatest2,
  getApiMangas8,
  getApiMangas9,
  getApiMangas10,
  getApiMangas11,
  getApiGroups2,
  getCommentsHighlights2,
  getApiSearch2,
  getApiMangas12,
  getMangasBestiasQueCruzanLaLinea,
  getBestiasQueCruzanLaLineaReactions,
  getApiMangas13,
  getBestiasQueCruzanLaLineaListStats,
  getBestiasQueCruzanLaLineaReadChapters,
  getBestiasQueCruzanLaLineaReviews,
  getApiRanking,
  postApiViews,
  getChaptersLatest3,
  getApiMangas14,
  getApiMangas15,
  getApiMangas16,
  getApiMangas17,
  getApiGroups3,
  getCommentsHighlights3,
  getChaptersSomeoneStopHerChapter1229Ag4,
  postApiViews2,
  getApiMangas18,
  getApiMangas19,
  getApiMangas20,
  getChaptersLatest4,
  getApiMangas21,
  getApiMangas22,
  getApiMangas23,
  getApiMangas24,
  getApiGroups4,
  getCommentsHighlights4,
  getMangasSolicitudEspecialParaRecienCasados,
  getSolicitudEspecialParaRecienCasadosReactions,
  getApiMangas25,
  getSolicitudEspecialParaRecienCasadosListStats,
  getSolicitudEspecialParaRecienCasadosReadChapters,
  getSolicitudEspecialParaRecienCasadosReviews,
  getApiRanking2,
  postApiViews3,
  getChaptersSolicitudEspecialParaRecienCasadosCapitulo1G4RD,
  postApiViews4,
  getSolicitudEspecialParaRecienCasadosCapitulo1G4RDComments,
  getMangasSolicitudEspecialParaRecienCasados2,
  getSolicitudEspecialParaRecienCasadosReactions2,
  getApiMangas26,
  getSolicitudEspecialParaRecienCasadosListStats2,
  getSolicitudEspecialParaRecienCasadosReadChapters2,
  getSolicitudEspecialParaRecienCasadosReviews2,
  getApiRanking3,
  postApiViews5,
  getChaptersLatest5,
  getApiMangas27,
  getApiMangas28,
  getApiMangas29,
  getApiMangas30,
  getApiGroups5,
  getCommentsHighlights5,
  getMangasCaidaOscura,
  getCaidaOscura18Reactions,
  getApiMangas31,
  getCaidaOscura18ListStats,
  getCaidaOscura18ReadChapters,
  getCaidaOscura18Reviews,
  getApiRanking4,
  postApiViews6,
  getChaptersCaidaOscura18Capitulo,
  postApiViews7,
  getChaptersLatest6,
  getApiMangas32,
  getApiMangas33,
  getApiMangas34,
  getApiMangas35,
  getApiGroups6,
  getCommentsHighlights6,
  getApiNotifications2,
  getChaptersUnJuegoDeRolesParaRomperEstaMaldicionCapitulo8H45E,
  postApiViews8,
  getApiMangas36,
  getChaptersLatest7,
  getApiMangas37,
  getApiMangas38,
  getApiMangas39,
  getApiMangas40,
  getApiGroups7,
  getCommentsHighlights7,
  getApiGenres2,
  getApiMangas41,
  getMangasCunaTodopoderoso,
  getCunaTodopoderosoReactions,
  getApiMangas42,
  getCunaTodopoderosoListStats,
  getCunaTodopoderosoReadChapters,
  getCunaTodopoderosoReviews,
  getApiRanking5,
  postApiViews9,
  getChaptersCunaTodopoderosoCapitulo30Ozqt,
  postApiViews10,
  getMangasCunaTodopoderoso2,
  getCunaTodopoderosoReactions2,
  getApiMangas43,
  getCunaTodopoderosoListStats2,
  getCunaTodopoderosoReadChapters2,
  getCunaTodopoderosoReviews2,
  getApiRanking6,
  postApiViews11,
  getChaptersLatest8,
  getMangasUnJuegoDeRolesParaRomperEstaMaldicion,
  getUnJuegoDeRolesParaRomperEstaMaldicionReactions,
  getApiMangas44,
  getUnJuegoDeRolesParaRomperEstaMaldicionListStats,
  getUnJuegoDeRolesParaRomperEstaMaldicionReadChapters,
  getUnJuegoDeRolesParaRomperEstaMaldicionReviews,
  getApiRanking7,
  postApiViews12,
  getChaptersUnJuegoDeRolesParaRomperEstaMaldicionCapitulo1NGBM,
  postApiViews13,
  getMangasUnJuegoDeRolesParaRomperEstaMaldicion2,
  getUnJuegoDeRolesParaRomperEstaMaldicionReactions2,
  getApiMangas45,
  getUnJuegoDeRolesParaRomperEstaMaldicionListStats2,
  getUnJuegoDeRolesParaRomperEstaMaldicionReadChapters2,
  getUnJuegoDeRolesParaRomperEstaMaldicionReviews2,
  getApiRanking8,
  postApiViews14,
  getChaptersLatest9,
  getChaptersLatest10,
  getMangasAmorIntrusivoAgregarALista,
  getAmorIntrusivoAgregarAListaReactions,
  getApiMangas46,
  getAmorIntrusivoAgregarAListaListStats,
  getAmorIntrusivoAgregarAListaReadChapters,
  getAmorIntrusivoAgregarAListaReviews,
  getApiRanking9,
  postApiViews15,
  getChaptersAmorIntrusivoCapitulo,
  postApiViews16,
  getMangasAmorIntrusivoAgregarALista2,
  getAmorIntrusivoAgregarAListaReactions2,
  getApiMangas47,
  getAmorIntrusivoAgregarAListaListStats2,
  getAmorIntrusivoAgregarAListaReadChapters2,
  getAmorIntrusivoAgregarAListaReviews2,
  getApiRanking10,
  postApiViews17,
  getChaptersLatest11,
  getChaptersLatest12,
  getMangasRobandoALaNovia,
  getRobandoALaNoviaReactions,
  getApiMangas48,
  getRobandoALaNoviaListStats,
  getRobandoALaNoviaReadChapters,
  getRobandoALaNoviaReviews,
  getApiRanking11,
  postApiViews18,
  getChaptersRobandoALaNoviaChapter1WYix,
  postApiViews19,
  getMangasRobandoALaNovia2,
  getRobandoALaNoviaReactions2,
  getApiMangas49,
  getRobandoALaNoviaListStats2,
  getRobandoALaNoviaReadChapters2,
  getRobandoALaNoviaReviews2,
  getApiRanking12,
  postApiViews20,
  getChaptersLatest13,
  getChaptersLatest14,
  getMangasNova,
  getNovaReactions,
  getApiMangas50,
  getNovaListStats,
  getNovaReadChapters,
  getNovaReviews,
  getApiRanking13,
  postApiViews21,
  getChaptersNovaCapitulo1CNav,
  postApiViews22,
  getMangasNova2,
  getNovaReactions2,
  getApiMangas51,
  getNovaListStats2,
  getNovaReadChapters2,
  getNovaReviews2,
  getApiRanking14,
  postApiViews23,
  getChaptersLatest15,
  getChaptersLatest16,
  getMangasHilosDelDestinoNovela,
  getHilosDelDestinoNovelaReactions,
  getApiMangas52,
  getHilosDelDestinoNovelaListStats,
  getHilosDelDestinoNovelaReadChapters,
  getHilosDelDestinoNovelaReviews,
  getApiRanking15,
  postApiViews24,
  getChaptersHilosDelDestinoNovelaCapitulo0M852,
  postApiViews25,
  getApiMangas53,
  getMangasHilosDelDestinoNovela2,
  getHilosDelDestinoNovelaReactions2,
  getApiMangas54,
  getHilosDelDestinoNovelaListStats2,
  getHilosDelDestinoNovelaReadChapters2,
  getHilosDelDestinoNovelaReviews2,
  getApiRanking16,
  postApiViews26,
  getChaptersLatest17,
  getChaptersLatest18,
  getApiGenres3,
  getApiMangas55,
  getMangasNaruto,
  getNarutoReactions,
  getApiMangas56,
  getNarutoListStats,
  getNarutoReadChapters,
  getNarutoReviews,
  getApiRanking17,
  postApiViews27,
  getChaptersNarutoCapitulo99991Dyfu,
  postApiViews28,
  getApiMangas57,
  getMangasNaruto2,
  getNarutoReactions2,
  getApiMangas58,
  getNarutoListStats2,
  getNarutoReadChapters2,
  getNarutoReviews2,
  getApiRanking18,
  postApiViews29,
  getApiMangas59,
  getApiGenres4,
  getApiMangas60,
  getMangasRealmenteMeEstasDiciendoQueLoHaga,
  getRealmenteMeEstasDiciendoQueLoHagaReactions,
  getApiMangas61,
  getRealmenteMeEstasDiciendoQueLoHagaListStats,
  getRealmenteMeEstasDiciendoQueLoHagaReadChapters,
  getRealmenteMeEstasDiciendoQueLoHagaReviews,
  getApiRanking19,
  postApiViews30,
  getApiMangas62,
  getMangasMiEsposaEsUnaChicaMagica,
  getMiEsposaEsUnaChicaMagicaReactions,
  getApiMangas63,
  getMiEsposaEsUnaChicaMagicaListStats,
  getMiEsposaEsUnaChicaMagicaReadChapters,
  getMiEsposaEsUnaChicaMagicaReviews,
  getApiRanking20,
  postApiViews31,
  getChaptersMiEsposaEsUnaChicaMagicaCapitulo,
  postApiViews32,
  postChapterReportsPublic,
  getMangasMiEsposaEsUnaChicaMagica2,
  getMiEsposaEsUnaChicaMagicaReactions2,
  getApiMangas64,
  getMiEsposaEsUnaChicaMagicaListStats2,
  getMiEsposaEsUnaChicaMagicaReadChapters2,
  getMiEsposaEsUnaChicaMagicaReviews2,
  getApiRanking21,
  postApiViews33,
  getApiMangas65,
  getApiGenres5,
  getApiMangas66,
  getMangasComplejoDeAmigosDeLaInfancia,
  getComplejoDeAmigosDeLaInfanciaReactions,
  getApiMangas67,
  getComplejoDeAmigosDeLaInfanciaListStats,
  getComplejoDeAmigosDeLaInfanciaReadChapters,
  getComplejoDeAmigosDeLaInfanciaReviews,
  getApiRanking22,
  postApiViews34,
} from "./api_client.js";

async function main(): Promise<void> {
  const endpoints: Array<[string, () => Promise<unknown>]> = [
  ["GET /api/mangas", () => getApiMangas({ order: "views", perPage: "6", lang: "en" })],
  ["GET /api/search", () => getApiSearch({ lang: "en", q: "Bestias" })],
  ["GET /api/mangas", () => getApiMangas2({ lang: "en", perPage: "24", order: "date", page: "1", q: "Bestias" })],
  ["GET /api/chapters/latest", () => getChaptersLatest({ lang: "en", type: "all", page: "1" })],
  ["GET /api/mangas", () => getApiMangas3({ order: "views_today", perPage: "12", lang: "en" })],
  ["GET /api/mangas", () => getApiMangas4({ order: "views_week", perPage: "12", lang: "en" })],
  ["GET /api/mangas", () => getApiMangas5({ order: "views_month", perPage: "12", lang: "en" })],
  ["GET /api/mangas", () => getApiMangas6({ order: "new", perPage: "12", lang: "en" })],
  ["GET /api/groups", () => getApiGroups()],
  ["GET /api/comments/highlights", () => getCommentsHighlights({ tab: "top", limit: "6", lang: "en" })],
  ["GET /api/genres", () => getApiGenres({ lang: "es" })],
  ["GET /api/mangas", () => getApiMangas7({ order: "views", perPage: "18", lang: "es" })],
  ["GET /api/notifications", () => getApiNotifications()],
  ["GET /api/chapters/latest", () => getChaptersLatest2({ lang: "es", type: "all", page: "1" })],
  ["GET /api/mangas", () => getApiMangas8({ order: "views_today", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas9({ order: "views_week", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas10({ order: "views_month", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas11({ order: "new", perPage: "12", lang: "es" })],
  ["GET /api/groups", () => getApiGroups2()],
  ["GET /api/comments/highlights", () => getCommentsHighlights2({ tab: "top", limit: "6", lang: "es" })],
  ["GET /api/search", () => getApiSearch2({ lang: "es", q: "Bestias" })],
  ["GET /api/mangas", () => getApiMangas12({ lang: "es", perPage: "24", order: "date", page: "1", q: "Bestias" })],
  ["GET /api/mangas/bestias-que-cruzan-la-linea", () => getMangasBestiasQueCruzanLaLinea({ mangas: "bestias-que-cruzan-la-linea" })],
  ["GET /api/mangas/bestias-que-cruzan-la-linea/reactions", () => getBestiasQueCruzanLaLineaReactions({ mangas: "bestias-que-cruzan-la-linea" })],
  ["GET /api/mangas", () => getApiMangas13({ genre: "drama", perPage: "14", lang: "es" })],
  ["GET /api/mangas/bestias-que-cruzan-la-linea/list-stats", () => getBestiasQueCruzanLaLineaListStats({ mangas: "bestias-que-cruzan-la-linea", bestiasQueCruzanLaLinea: "list-stats" })],
  ["GET /api/mangas/bestias-que-cruzan-la-linea/read-chapters", () => getBestiasQueCruzanLaLineaReadChapters({ mangas: "bestias-que-cruzan-la-linea", bestiasQueCruzanLaLinea: "read-chapters" })],
  ["GET /api/mangas/bestias-que-cruzan-la-linea/reviews", () => getBestiasQueCruzanLaLineaReviews({ mangas: "bestias-que-cruzan-la-linea" })],
  ["GET /api/ranking", () => getApiRanking()],
  ["POST /api/views", () => postApiViews({ type: "manga", slug: "bestias-que-cruzan-la-linea" })],
  ["GET /api/chapters/latest", () => getChaptersLatest3({ lang: "es", type: "all", page: "1" })],
  ["GET /api/mangas", () => getApiMangas14({ order: "views_today", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas15({ order: "views_week", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas16({ order: "views_month", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas17({ order: "new", perPage: "12", lang: "es" })],
  ["GET /api/groups", () => getApiGroups3()],
  ["GET /api/comments/highlights", () => getCommentsHighlights3({ tab: "top", limit: "6", lang: "es" })],
  ["GET /api/chapters/someone-stop-her-chapter-122-9Ag4", () => getChaptersSomeoneStopHerChapter1229Ag4({ chapters: "someone-stop-her-chapter-122-9Ag4" })],
  ["POST /api/views", () => postApiViews2({ type: "chapter", slug: "someone-stop-her-chapter-122-9Ag4" })],
  ["GET /api/mangas", () => getApiMangas18({ genre: "en-drama", perPage: "30", order: "views", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas19({ genre: "en-romance", perPage: "30", order: "views", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas20({ perPage: "30", order: "views", lang: "es" })],
  ["GET /api/chapters/latest", () => getChaptersLatest4({ lang: "es", type: "all", page: "1" })],
  ["GET /api/mangas", () => getApiMangas21({ order: "views_today", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas22({ order: "views_week", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas23({ order: "views_month", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas24({ order: "new", perPage: "12", lang: "es" })],
  ["GET /api/groups", () => getApiGroups4()],
  ["GET /api/comments/highlights", () => getCommentsHighlights4({ tab: "top", limit: "6", lang: "es" })],
  ["GET /api/mangas/solicitud-especial-para-recien-casados", () => getMangasSolicitudEspecialParaRecienCasados({ mangas: "solicitud-especial-para-recien-casados" })],
  ["GET /api/mangas/solicitud-especial-para-recien-casados/reactions", () => getSolicitudEspecialParaRecienCasadosReactions({ mangas: "solicitud-especial-para-recien-casados" })],
  ["GET /api/mangas", () => getApiMangas25({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/solicitud-especial-para-recien-casados/list-stats", () => getSolicitudEspecialParaRecienCasadosListStats({ mangas: "solicitud-especial-para-recien-casados", solicitudEspecialParaRecienCasados: "list-stats" })],
  ["GET /api/mangas/solicitud-especial-para-recien-casados/read-chapters", () => getSolicitudEspecialParaRecienCasadosReadChapters({ mangas: "solicitud-especial-para-recien-casados", solicitudEspecialParaRecienCasados: "read-chapters" })],
  ["GET /api/mangas/solicitud-especial-para-recien-casados/reviews", () => getSolicitudEspecialParaRecienCasadosReviews({ mangas: "solicitud-especial-para-recien-casados" })],
  ["GET /api/ranking", () => getApiRanking2()],
  ["POST /api/views", () => postApiViews3({ type: "manga", slug: "solicitud-especial-para-recien-casados" })],
  ["GET /api/chapters/solicitud-especial-para-recien-casados-capitulo-1-G4RD", () => getChaptersSolicitudEspecialParaRecienCasadosCapitulo1G4RD({ chapters: "solicitud-especial-para-recien-casados-capitulo-1-G4RD" })],
  ["POST /api/views", () => postApiViews4({ type: "chapter", slug: "solicitud-especial-para-recien-casados-capitulo-1-G4RD" })],
  ["GET /api/chapters/solicitud-especial-para-recien-casados-capitulo-1-G4RD/comments", () => getSolicitudEspecialParaRecienCasadosCapitulo1G4RDComments({ chapters: "solicitud-especial-para-recien-casados-capitulo-1-G4RD" })],
  ["GET /api/mangas/solicitud-especial-para-recien-casados", () => getMangasSolicitudEspecialParaRecienCasados2({ mangas: "solicitud-especial-para-recien-casados" })],
  ["GET /api/mangas/solicitud-especial-para-recien-casados/reactions", () => getSolicitudEspecialParaRecienCasadosReactions2({ mangas: "solicitud-especial-para-recien-casados" })],
  ["GET /api/mangas", () => getApiMangas26({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/solicitud-especial-para-recien-casados/list-stats", () => getSolicitudEspecialParaRecienCasadosListStats2({ mangas: "solicitud-especial-para-recien-casados", solicitudEspecialParaRecienCasados: "list-stats" })],
  ["GET /api/mangas/solicitud-especial-para-recien-casados/read-chapters", () => getSolicitudEspecialParaRecienCasadosReadChapters2({ mangas: "solicitud-especial-para-recien-casados", solicitudEspecialParaRecienCasados: "read-chapters" })],
  ["GET /api/mangas/solicitud-especial-para-recien-casados/reviews", () => getSolicitudEspecialParaRecienCasadosReviews2({ mangas: "solicitud-especial-para-recien-casados" })],
  ["GET /api/ranking", () => getApiRanking3()],
  ["POST /api/views", () => postApiViews5({ type: "manga", slug: "solicitud-especial-para-recien-casados" })],
  ["GET /api/chapters/latest", () => getChaptersLatest5({ lang: "es", type: "all", page: "1" })],
  ["GET /api/mangas", () => getApiMangas27({ order: "views_today", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas28({ order: "views_week", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas29({ order: "views_month", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas30({ order: "new", perPage: "12", lang: "es" })],
  ["GET /api/groups", () => getApiGroups5()],
  ["GET /api/comments/highlights", () => getCommentsHighlights5({ tab: "top", limit: "6", lang: "es" })],
  ["GET /api/mangas/caida-oscura-18", () => getMangasCaidaOscura({ mangas: "caida-oscura-18" })],
  ["GET /api/mangas/caida-oscura-18/reactions", () => getCaidaOscura18Reactions({ mangas: "caida-oscura-18" })],
  ["GET /api/mangas", () => getApiMangas31({ genre: "18", perPage: "14", lang: "es" })],
  ["GET /api/mangas/caida-oscura-18/list-stats", () => getCaidaOscura18ListStats({ mangas: "caida-oscura-18", caidaOscura18: "list-stats" })],
  ["GET /api/mangas/caida-oscura-18/read-chapters", () => getCaidaOscura18ReadChapters({ mangas: "caida-oscura-18", caidaOscura18: "read-chapters" })],
  ["GET /api/mangas/caida-oscura-18/reviews", () => getCaidaOscura18Reviews({ mangas: "caida-oscura-18" })],
  ["GET /api/ranking", () => getApiRanking4()],
  ["POST /api/views", () => postApiViews6({ type: "manga", slug: "caida-oscura-18" })],
  ["GET /api/chapters/caida-oscura-18-capitulo-1", () => getChaptersCaidaOscura18Capitulo({ chapters: "caida-oscura-18-capitulo-1" })],
  ["POST /api/views", () => postApiViews7({ type: "chapter", slug: "caida-oscura-18-capitulo-1" })],
  ["GET /api/chapters/latest", () => getChaptersLatest6({ lang: "es", type: "all", page: "1" })],
  ["GET /api/mangas", () => getApiMangas32({ order: "views_today", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas33({ order: "views_week", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas34({ order: "views_month", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas35({ order: "new", perPage: "12", lang: "es" })],
  ["GET /api/groups", () => getApiGroups6()],
  ["GET /api/comments/highlights", () => getCommentsHighlights6({ tab: "top", limit: "6", lang: "es" })],
  ["GET /api/notifications", () => getApiNotifications2()],
  ["GET /api/chapters/un-juego-de-roles-para-romper-esta-maldicion-capitulo-8-H45E", () => getChaptersUnJuegoDeRolesParaRomperEstaMaldicionCapitulo8H45E({ chapters: "un-juego-de-roles-para-romper-esta-maldicion-capitulo-8-H45E" })],
  ["POST /api/views", () => postApiViews8({ type: "chapter", slug: "un-juego-de-roles-para-romper-esta-maldicion-capitulo-8-H45E" })],
  ["GET /api/mangas", () => getApiMangas36({ genre: "romance", perPage: "30", order: "views", lang: "es" })],
  ["GET /api/chapters/latest", () => getChaptersLatest7({ lang: "es", type: "all", page: "1" })],
  ["GET /api/mangas", () => getApiMangas37({ order: "views_today", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas38({ order: "views_week", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas39({ order: "views_month", perPage: "12", lang: "es" })],
  ["GET /api/mangas", () => getApiMangas40({ order: "new", perPage: "12", lang: "es" })],
  ["GET /api/groups", () => getApiGroups7()],
  ["GET /api/comments/highlights", () => getCommentsHighlights7({ tab: "top", limit: "6", lang: "es" })],
  ["GET /api/genres", () => getApiGenres2({ lang: "es" })],
  ["GET /api/mangas", () => getApiMangas41({ order: "date", perPage: "30", page: "1", lang: "es" })],
  ["GET /api/mangas/cuna-todopoderoso", () => getMangasCunaTodopoderoso({ mangas: "cuna-todopoderoso" })],
  ["GET /api/mangas/cuna-todopoderoso/reactions", () => getCunaTodopoderosoReactions({ mangas: "cuna-todopoderoso" })],
  ["GET /api/mangas", () => getApiMangas42({ genre: "guideverse", perPage: "14", lang: "es" })],
  ["GET /api/mangas/cuna-todopoderoso/list-stats", () => getCunaTodopoderosoListStats({ mangas: "cuna-todopoderoso", cunaTodopoderoso: "list-stats" })],
  ["GET /api/mangas/cuna-todopoderoso/read-chapters", () => getCunaTodopoderosoReadChapters({ mangas: "cuna-todopoderoso", cunaTodopoderoso: "read-chapters" })],
  ["GET /api/mangas/cuna-todopoderoso/reviews", () => getCunaTodopoderosoReviews({ mangas: "cuna-todopoderoso" })],
  ["GET /api/ranking", () => getApiRanking5()],
  ["POST /api/views", () => postApiViews9({ type: "manga", slug: "cuna-todopoderoso" })],
  ["GET /api/chapters/cuna-todopoderoso-capitulo-30-Ozqt", () => getChaptersCunaTodopoderosoCapitulo30Ozqt({ chapters: "cuna-todopoderoso-capitulo-30-Ozqt" })],
  ["POST /api/views", () => postApiViews10({ type: "chapter", slug: "cuna-todopoderoso-capitulo-30-Ozqt" })],
  ["GET /api/mangas/cuna-todopoderoso", () => getMangasCunaTodopoderoso2({ mangas: "cuna-todopoderoso" })],
  ["GET /api/mangas/cuna-todopoderoso/reactions", () => getCunaTodopoderosoReactions2({ mangas: "cuna-todopoderoso" })],
  ["GET /api/mangas", () => getApiMangas43({ genre: "guideverse", perPage: "14", lang: "es" })],
  ["GET /api/mangas/cuna-todopoderoso/list-stats", () => getCunaTodopoderosoListStats2({ mangas: "cuna-todopoderoso", cunaTodopoderoso: "list-stats" })],
  ["GET /api/mangas/cuna-todopoderoso/read-chapters", () => getCunaTodopoderosoReadChapters2({ mangas: "cuna-todopoderoso", cunaTodopoderoso: "read-chapters" })],
  ["GET /api/mangas/cuna-todopoderoso/reviews", () => getCunaTodopoderosoReviews2({ mangas: "cuna-todopoderoso" })],
  ["GET /api/ranking", () => getApiRanking6()],
  ["POST /api/views", () => postApiViews11({ type: "manga", slug: "cuna-todopoderoso" })],
  ["GET /api/chapters/latest", () => getChaptersLatest8({ lang: "es", type: "all", page: "1", perPage: "24" })],
  ["GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion", () => getMangasUnJuegoDeRolesParaRomperEstaMaldicion({ mangas: "un-juego-de-roles-para-romper-esta-maldicion" })],
  ["GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reactions", () => getUnJuegoDeRolesParaRomperEstaMaldicionReactions({ mangas: "un-juego-de-roles-para-romper-esta-maldicion" })],
  ["GET /api/mangas", () => getApiMangas44({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/list-stats", () => getUnJuegoDeRolesParaRomperEstaMaldicionListStats({ mangas: "un-juego-de-roles-para-romper-esta-maldicion", unJuegoDeRolesParaRomperEstaMaldicion: "list-stats" })],
  ["GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/read-chapters", () => getUnJuegoDeRolesParaRomperEstaMaldicionReadChapters({ mangas: "un-juego-de-roles-para-romper-esta-maldicion", unJuegoDeRolesParaRomperEstaMaldicion: "read-chapters" })],
  ["GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reviews", () => getUnJuegoDeRolesParaRomperEstaMaldicionReviews({ mangas: "un-juego-de-roles-para-romper-esta-maldicion" })],
  ["GET /api/ranking", () => getApiRanking7()],
  ["POST /api/views", () => postApiViews12({ type: "manga", slug: "un-juego-de-roles-para-romper-esta-maldicion" })],
  ["GET /api/chapters/un-juego-de-roles-para-romper-esta-maldicion-capitulo-1-nGBM", () => getChaptersUnJuegoDeRolesParaRomperEstaMaldicionCapitulo1NGBM({ chapters: "un-juego-de-roles-para-romper-esta-maldicion-capitulo-1-nGBM" })],
  ["POST /api/views", () => postApiViews13({ type: "chapter", slug: "un-juego-de-roles-para-romper-esta-maldicion-capitulo-1-nGBM" })],
  ["GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion", () => getMangasUnJuegoDeRolesParaRomperEstaMaldicion2({ mangas: "un-juego-de-roles-para-romper-esta-maldicion" })],
  ["GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reactions", () => getUnJuegoDeRolesParaRomperEstaMaldicionReactions2({ mangas: "un-juego-de-roles-para-romper-esta-maldicion" })],
  ["GET /api/mangas", () => getApiMangas45({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/list-stats", () => getUnJuegoDeRolesParaRomperEstaMaldicionListStats2({ mangas: "un-juego-de-roles-para-romper-esta-maldicion", unJuegoDeRolesParaRomperEstaMaldicion: "list-stats" })],
  ["GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/read-chapters", () => getUnJuegoDeRolesParaRomperEstaMaldicionReadChapters2({ mangas: "un-juego-de-roles-para-romper-esta-maldicion", unJuegoDeRolesParaRomperEstaMaldicion: "read-chapters" })],
  ["GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reviews", () => getUnJuegoDeRolesParaRomperEstaMaldicionReviews2({ mangas: "un-juego-de-roles-para-romper-esta-maldicion" })],
  ["GET /api/ranking", () => getApiRanking8()],
  ["POST /api/views", () => postApiViews14({ type: "manga", slug: "un-juego-de-roles-para-romper-esta-maldicion" })],
  ["GET /api/chapters/latest", () => getChaptersLatest9({ lang: "es", type: "all", page: "1", perPage: "24" })],
  ["GET /api/chapters/latest", () => getChaptersLatest10({ lang: "es", type: "manhwa", page: "1", perPage: "24" })],
  ["GET /api/mangas/amor-intrusivo-agregar-a-lista", () => getMangasAmorIntrusivoAgregarALista({ mangas: "amor-intrusivo-agregar-a-lista" })],
  ["GET /api/mangas/amor-intrusivo-agregar-a-lista/reactions", () => getAmorIntrusivoAgregarAListaReactions({ mangas: "amor-intrusivo-agregar-a-lista" })],
  ["GET /api/mangas", () => getApiMangas46({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/amor-intrusivo-agregar-a-lista/list-stats", () => getAmorIntrusivoAgregarAListaListStats({ mangas: "amor-intrusivo-agregar-a-lista", amorIntrusivoAgregarALista: "list-stats" })],
  ["GET /api/mangas/amor-intrusivo-agregar-a-lista/read-chapters", () => getAmorIntrusivoAgregarAListaReadChapters({ mangas: "amor-intrusivo-agregar-a-lista", amorIntrusivoAgregarALista: "read-chapters" })],
  ["GET /api/mangas/amor-intrusivo-agregar-a-lista/reviews", () => getAmorIntrusivoAgregarAListaReviews({ mangas: "amor-intrusivo-agregar-a-lista" })],
  ["GET /api/ranking", () => getApiRanking9()],
  ["POST /api/views", () => postApiViews15({ type: "manga", slug: "amor-intrusivo-agregar-a-lista" })],
  ["GET /api/chapters/amor-intrusivo-capitulo-1", () => getChaptersAmorIntrusivoCapitulo({ chapters: "amor-intrusivo-capitulo-1" })],
  ["POST /api/views", () => postApiViews16({ type: "chapter", slug: "amor-intrusivo-capitulo-1" })],
  ["GET /api/mangas/amor-intrusivo-agregar-a-lista", () => getMangasAmorIntrusivoAgregarALista2({ mangas: "amor-intrusivo-agregar-a-lista" })],
  ["GET /api/mangas/amor-intrusivo-agregar-a-lista/reactions", () => getAmorIntrusivoAgregarAListaReactions2({ mangas: "amor-intrusivo-agregar-a-lista" })],
  ["GET /api/mangas", () => getApiMangas47({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/amor-intrusivo-agregar-a-lista/list-stats", () => getAmorIntrusivoAgregarAListaListStats2({ mangas: "amor-intrusivo-agregar-a-lista", amorIntrusivoAgregarALista: "list-stats" })],
  ["GET /api/mangas/amor-intrusivo-agregar-a-lista/read-chapters", () => getAmorIntrusivoAgregarAListaReadChapters2({ mangas: "amor-intrusivo-agregar-a-lista", amorIntrusivoAgregarALista: "read-chapters" })],
  ["GET /api/mangas/amor-intrusivo-agregar-a-lista/reviews", () => getAmorIntrusivoAgregarAListaReviews2({ mangas: "amor-intrusivo-agregar-a-lista" })],
  ["GET /api/ranking", () => getApiRanking10()],
  ["POST /api/views", () => postApiViews17({ type: "manga", slug: "amor-intrusivo-agregar-a-lista" })],
  ["GET /api/chapters/latest", () => getChaptersLatest11({ lang: "es", type: "manhwa", page: "1", perPage: "24" })],
  ["GET /api/chapters/latest", () => getChaptersLatest12({ lang: "es", type: "manga", page: "1", perPage: "24" })],
  ["GET /api/mangas/robando-a-la-novia", () => getMangasRobandoALaNovia({ mangas: "robando-a-la-novia" })],
  ["GET /api/mangas/robando-a-la-novia/reactions", () => getRobandoALaNoviaReactions({ mangas: "robando-a-la-novia" })],
  ["GET /api/mangas", () => getApiMangas48({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/robando-a-la-novia/list-stats", () => getRobandoALaNoviaListStats({ mangas: "robando-a-la-novia", robandoALaNovia: "list-stats" })],
  ["GET /api/mangas/robando-a-la-novia/read-chapters", () => getRobandoALaNoviaReadChapters({ mangas: "robando-a-la-novia", robandoALaNovia: "read-chapters" })],
  ["GET /api/mangas/robando-a-la-novia/reviews", () => getRobandoALaNoviaReviews({ mangas: "robando-a-la-novia" })],
  ["GET /api/ranking", () => getApiRanking11()],
  ["POST /api/views", () => postApiViews18({ type: "manga", slug: "robando-a-la-novia" })],
  ["GET /api/chapters/robando-a-la-novia-chapter-1-wYix", () => getChaptersRobandoALaNoviaChapter1WYix({ chapters: "robando-a-la-novia-chapter-1-wYix" })],
  ["POST /api/views", () => postApiViews19({ type: "chapter", slug: "robando-a-la-novia-chapter-1-wYix" })],
  ["GET /api/mangas/robando-a-la-novia", () => getMangasRobandoALaNovia2({ mangas: "robando-a-la-novia" })],
  ["GET /api/mangas/robando-a-la-novia/reactions", () => getRobandoALaNoviaReactions2({ mangas: "robando-a-la-novia" })],
  ["GET /api/mangas", () => getApiMangas49({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/robando-a-la-novia/list-stats", () => getRobandoALaNoviaListStats2({ mangas: "robando-a-la-novia", robandoALaNovia: "list-stats" })],
  ["GET /api/mangas/robando-a-la-novia/read-chapters", () => getRobandoALaNoviaReadChapters2({ mangas: "robando-a-la-novia", robandoALaNovia: "read-chapters" })],
  ["GET /api/mangas/robando-a-la-novia/reviews", () => getRobandoALaNoviaReviews2({ mangas: "robando-a-la-novia" })],
  ["GET /api/ranking", () => getApiRanking12()],
  ["POST /api/views", () => postApiViews20({ type: "manga", slug: "robando-a-la-novia" })],
  ["GET /api/chapters/latest", () => getChaptersLatest13({ lang: "es", type: "manga", page: "1", perPage: "24" })],
  ["GET /api/chapters/latest", () => getChaptersLatest14({ lang: "es", type: "manhua", page: "1", perPage: "24" })],
  ["GET /api/mangas/nova", () => getMangasNova()],
  ["GET /api/mangas/nova/reactions", () => getNovaReactions()],
  ["GET /api/mangas", () => getApiMangas50({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/nova/list-stats", () => getNovaListStats({ nova: "list-stats" })],
  ["GET /api/mangas/nova/read-chapters", () => getNovaReadChapters({ nova: "read-chapters" })],
  ["GET /api/mangas/nova/reviews", () => getNovaReviews()],
  ["GET /api/ranking", () => getApiRanking13()],
  ["POST /api/views", () => postApiViews21({ type: "manga", slug: "nova" })],
  ["GET /api/chapters/nova-capitulo-1-CNav", () => getChaptersNovaCapitulo1CNav({ chapters: "nova-capitulo-1-CNav" })],
  ["POST /api/views", () => postApiViews22({ type: "chapter", slug: "nova-capitulo-1-CNav" })],
  ["GET /api/mangas/nova", () => getMangasNova2()],
  ["GET /api/mangas/nova/reactions", () => getNovaReactions2()],
  ["GET /api/mangas", () => getApiMangas51({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/nova/list-stats", () => getNovaListStats2({ nova: "list-stats" })],
  ["GET /api/mangas/nova/read-chapters", () => getNovaReadChapters2({ nova: "read-chapters" })],
  ["GET /api/mangas/nova/reviews", () => getNovaReviews2()],
  ["GET /api/ranking", () => getApiRanking14()],
  ["POST /api/views", () => postApiViews23({ type: "manga", slug: "nova" })],
  ["GET /api/chapters/latest", () => getChaptersLatest15({ lang: "es", type: "manhua", page: "1", perPage: "24" })],
  ["GET /api/chapters/latest", () => getChaptersLatest16({ lang: "es", type: "novela", page: "1", perPage: "24" })],
  ["GET /api/mangas/hilos-del-destino-novela", () => getMangasHilosDelDestinoNovela({ mangas: "hilos-del-destino-novela" })],
  ["GET /api/mangas/hilos-del-destino-novela/reactions", () => getHilosDelDestinoNovelaReactions({ mangas: "hilos-del-destino-novela" })],
  ["GET /api/mangas", () => getApiMangas52({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/hilos-del-destino-novela/list-stats", () => getHilosDelDestinoNovelaListStats({ mangas: "hilos-del-destino-novela", hilosDelDestinoNovela: "list-stats" })],
  ["GET /api/mangas/hilos-del-destino-novela/read-chapters", () => getHilosDelDestinoNovelaReadChapters({ mangas: "hilos-del-destino-novela", hilosDelDestinoNovela: "read-chapters" })],
  ["GET /api/mangas/hilos-del-destino-novela/reviews", () => getHilosDelDestinoNovelaReviews({ mangas: "hilos-del-destino-novela" })],
  ["GET /api/ranking", () => getApiRanking15()],
  ["POST /api/views", () => postApiViews24({ type: "manga", slug: "hilos-del-destino-novela" })],
  ["GET /api/chapters/hilos-del-destino-novela-capitulo-0-m852", () => getChaptersHilosDelDestinoNovelaCapitulo0M852({ chapters: "hilos-del-destino-novela-capitulo-0-m852" })],
  ["POST /api/views", () => postApiViews25({ type: "chapter", slug: "hilos-del-destino-novela-capitulo-0-m852" })],
  ["GET /api/mangas", () => getApiMangas53({ genre: "romance", perPage: "30", order: "views", lang: "es" })],
  ["GET /api/mangas/hilos-del-destino-novela", () => getMangasHilosDelDestinoNovela2({ mangas: "hilos-del-destino-novela" })],
  ["GET /api/mangas/hilos-del-destino-novela/reactions", () => getHilosDelDestinoNovelaReactions2({ mangas: "hilos-del-destino-novela" })],
  ["GET /api/mangas", () => getApiMangas54({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/hilos-del-destino-novela/list-stats", () => getHilosDelDestinoNovelaListStats2({ mangas: "hilos-del-destino-novela", hilosDelDestinoNovela: "list-stats" })],
  ["GET /api/mangas/hilos-del-destino-novela/read-chapters", () => getHilosDelDestinoNovelaReadChapters2({ mangas: "hilos-del-destino-novela", hilosDelDestinoNovela: "read-chapters" })],
  ["GET /api/mangas/hilos-del-destino-novela/reviews", () => getHilosDelDestinoNovelaReviews2({ mangas: "hilos-del-destino-novela" })],
  ["GET /api/ranking", () => getApiRanking16()],
  ["POST /api/views", () => postApiViews26({ type: "manga", slug: "hilos-del-destino-novela" })],
  ["GET /api/chapters/latest", () => getChaptersLatest17({ lang: "es", type: "novela", page: "1", perPage: "24" })],
  ["GET /api/chapters/latest", () => getChaptersLatest18({ lang: "es", type: "manhua", page: "1", perPage: "24" })],
  ["GET /api/genres", () => getApiGenres3({ lang: "es" })],
  ["GET /api/mangas", () => getApiMangas55({ genre: "shonen", order: "views", perPage: "36", page: "1", lang: "es" })],
  ["GET /api/mangas/naruto", () => getMangasNaruto()],
  ["GET /api/mangas/naruto/reactions", () => getNarutoReactions()],
  ["GET /api/mangas", () => getApiMangas56({ genre: "drama", perPage: "14", lang: "es" })],
  ["GET /api/mangas/naruto/list-stats", () => getNarutoListStats({ naruto: "list-stats" })],
  ["GET /api/mangas/naruto/read-chapters", () => getNarutoReadChapters({ naruto: "read-chapters" })],
  ["GET /api/mangas/naruto/reviews", () => getNarutoReviews()],
  ["GET /api/ranking", () => getApiRanking17()],
  ["POST /api/views", () => postApiViews27({ type: "manga", slug: "naruto" })],
  ["GET /api/chapters/naruto-capitulo-99991-dyfu", () => getChaptersNarutoCapitulo99991Dyfu({ chapters: "naruto-capitulo-99991-dyfu" })],
  ["POST /api/views", () => postApiViews28({ type: "chapter", slug: "naruto-capitulo-99991-dyfu" })],
  ["GET /api/mangas", () => getApiMangas57({ genre: "drama", perPage: "30", order: "views", lang: "es" })],
  ["GET /api/mangas/naruto", () => getMangasNaruto2()],
  ["GET /api/mangas/naruto/reactions", () => getNarutoReactions2()],
  ["GET /api/mangas", () => getApiMangas58({ genre: "drama", perPage: "14", lang: "es" })],
  ["GET /api/mangas/naruto/list-stats", () => getNarutoListStats2({ naruto: "list-stats" })],
  ["GET /api/mangas/naruto/read-chapters", () => getNarutoReadChapters2({ naruto: "read-chapters" })],
  ["GET /api/mangas/naruto/reviews", () => getNarutoReviews2()],
  ["GET /api/ranking", () => getApiRanking18()],
  ["POST /api/views", () => postApiViews29({ type: "manga", slug: "naruto" })],
  ["GET /api/mangas", () => getApiMangas59({ genre: "shonen", order: "views", perPage: "36", page: "1", lang: "es" })],
  ["GET /api/genres", () => getApiGenres4({ lang: "es" })],
  ["GET /api/mangas", () => getApiMangas60({ genre: "seinen", order: "views", perPage: "36", page: "1", lang: "es" })],
  ["GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga", () => getMangasRealmenteMeEstasDiciendoQueLoHaga({ mangas: "realmente-me-estas-diciendo-que-lo-haga" })],
  ["GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga/reactions", () => getRealmenteMeEstasDiciendoQueLoHagaReactions({ mangas: "realmente-me-estas-diciendo-que-lo-haga" })],
  ["GET /api/mangas", () => getApiMangas61({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga/list-stats", () => getRealmenteMeEstasDiciendoQueLoHagaListStats({ mangas: "realmente-me-estas-diciendo-que-lo-haga", realmenteMeEstasDiciendoQueLoHaga: "list-stats" })],
  ["GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga/read-chapters", () => getRealmenteMeEstasDiciendoQueLoHagaReadChapters({ mangas: "realmente-me-estas-diciendo-que-lo-haga", realmenteMeEstasDiciendoQueLoHaga: "read-chapters" })],
  ["GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga/reviews", () => getRealmenteMeEstasDiciendoQueLoHagaReviews({ mangas: "realmente-me-estas-diciendo-que-lo-haga" })],
  ["GET /api/ranking", () => getApiRanking19()],
  ["POST /api/views", () => postApiViews30({ type: "manga", slug: "realmente-me-estas-diciendo-que-lo-haga" })],
  ["GET /api/mangas", () => getApiMangas62({ genre: "seinen", order: "views", perPage: "36", page: "1", lang: "es" })],
  ["GET /api/mangas/mi-esposa-es-una-chica-magica", () => getMangasMiEsposaEsUnaChicaMagica({ mangas: "mi-esposa-es-una-chica-magica" })],
  ["GET /api/mangas/mi-esposa-es-una-chica-magica/reactions", () => getMiEsposaEsUnaChicaMagicaReactions({ mangas: "mi-esposa-es-una-chica-magica" })],
  ["GET /api/mangas", () => getApiMangas63({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/mi-esposa-es-una-chica-magica/list-stats", () => getMiEsposaEsUnaChicaMagicaListStats({ mangas: "mi-esposa-es-una-chica-magica", miEsposaEsUnaChicaMagica: "list-stats" })],
  ["GET /api/mangas/mi-esposa-es-una-chica-magica/read-chapters", () => getMiEsposaEsUnaChicaMagicaReadChapters({ mangas: "mi-esposa-es-una-chica-magica", miEsposaEsUnaChicaMagica: "read-chapters" })],
  ["GET /api/mangas/mi-esposa-es-una-chica-magica/reviews", () => getMiEsposaEsUnaChicaMagicaReviews({ mangas: "mi-esposa-es-una-chica-magica" })],
  ["GET /api/ranking", () => getApiRanking20()],
  ["POST /api/views", () => postApiViews31({ type: "manga", slug: "mi-esposa-es-una-chica-magica" })],
  ["GET /api/chapters/mi-esposa-es-una-chica-magica-capitulo-0", () => getChaptersMiEsposaEsUnaChicaMagicaCapitulo({ chapters: "mi-esposa-es-una-chica-magica-capitulo-0" })],
  ["POST /api/views", () => postApiViews32({ type: "chapter", slug: "mi-esposa-es-una-chica-magica-capitulo-0" })],
  ["POST /api/chapter-reports/public", () => postChapterReportsPublic({ api: "chapter-reports", chapterSlug: "mi-esposa-es-una-chica-magica-capitulo-0", type: "images", auto: true })],
  ["GET /api/mangas/mi-esposa-es-una-chica-magica", () => getMangasMiEsposaEsUnaChicaMagica2({ mangas: "mi-esposa-es-una-chica-magica" })],
  ["GET /api/mangas/mi-esposa-es-una-chica-magica/reactions", () => getMiEsposaEsUnaChicaMagicaReactions2({ mangas: "mi-esposa-es-una-chica-magica" })],
  ["GET /api/mangas", () => getApiMangas64({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/mi-esposa-es-una-chica-magica/list-stats", () => getMiEsposaEsUnaChicaMagicaListStats2({ mangas: "mi-esposa-es-una-chica-magica", miEsposaEsUnaChicaMagica: "list-stats" })],
  ["GET /api/mangas/mi-esposa-es-una-chica-magica/read-chapters", () => getMiEsposaEsUnaChicaMagicaReadChapters2({ mangas: "mi-esposa-es-una-chica-magica", miEsposaEsUnaChicaMagica: "read-chapters" })],
  ["GET /api/mangas/mi-esposa-es-una-chica-magica/reviews", () => getMiEsposaEsUnaChicaMagicaReviews2({ mangas: "mi-esposa-es-una-chica-magica" })],
  ["GET /api/ranking", () => getApiRanking21()],
  ["POST /api/views", () => postApiViews33({ type: "manga", slug: "mi-esposa-es-una-chica-magica" })],
  ["GET /api/mangas", () => getApiMangas65({ genre: "seinen", order: "views", perPage: "36", page: "1", lang: "es" })],
  ["GET /api/genres", () => getApiGenres5({ lang: "es" })],
  ["GET /api/mangas", () => getApiMangas66({ genre: "josei", order: "views", perPage: "36", page: "1", lang: "es" })],
  ["GET /api/mangas/complejo-de-amigos-de-la-infancia", () => getMangasComplejoDeAmigosDeLaInfancia({ mangas: "complejo-de-amigos-de-la-infancia" })],
  ["GET /api/mangas/complejo-de-amigos-de-la-infancia/reactions", () => getComplejoDeAmigosDeLaInfanciaReactions({ mangas: "complejo-de-amigos-de-la-infancia" })],
  ["GET /api/mangas", () => getApiMangas67({ genre: "romance", perPage: "14", lang: "es" })],
  ["GET /api/mangas/complejo-de-amigos-de-la-infancia/list-stats", () => getComplejoDeAmigosDeLaInfanciaListStats({ mangas: "complejo-de-amigos-de-la-infancia", complejoDeAmigosDeLaInfancia: "list-stats" })],
  ["GET /api/mangas/complejo-de-amigos-de-la-infancia/read-chapters", () => getComplejoDeAmigosDeLaInfanciaReadChapters({ mangas: "complejo-de-amigos-de-la-infancia", complejoDeAmigosDeLaInfancia: "read-chapters" })],
  ["GET /api/mangas/complejo-de-amigos-de-la-infancia/reviews", () => getComplejoDeAmigosDeLaInfanciaReviews({ mangas: "complejo-de-amigos-de-la-infancia" })],
  ["GET /api/ranking", () => getApiRanking22()],
  ["POST /api/views", () => postApiViews34({ type: "manga", slug: "complejo-de-amigos-de-la-infancia" })],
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
 * Endpoints: 288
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
const SHAPE_GetApiMangasResponse: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangasResponse {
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

/** Forma observada de la respuesta de GET /api/search. */
const SHAPE_GetApiSearchResponse: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}}};

/** Respuesta observada de GET /api/search (null observado → unknown). */
export interface GetApiSearchResponse {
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
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas2Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas2Response {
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
    "next": unknown;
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
  })[];
    "path": string;
    "per_page": number;
    "to": number;
    "total": number;
  };
  };

/** Forma observada de la respuesta de GET /api/chapters/latest. */
const SHAPE_GetChaptersLatestResponse: Shape = {"data":{"__array":{"slug":"string","title":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

/** Respuesta observada de GET /api/chapters/latest (null observado → unknown). */
export interface GetChaptersLatestResponse {
    "data": ({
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
const SHAPE_GetApiMangas3Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas3Response {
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

/** Forma observada de la respuesta de GET /api/genres. */
const SHAPE_GetApiGenresResponse: Shape = {"__array":{"name":"string","slug":"string","count":"number"}};

/** Respuesta observada de GET /api/genres (null observado → unknown). */
export interface GetApiGenresResponse {
    "name": string;
    "slug": string;
    "count": number;
  }[];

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

/** Forma observada de la respuesta de GET /api/notifications. */
const SHAPE_GetApiNotificationsResponse: Shape = {"data":{"__array":{"manga_title":"string","manga_slug":"string","cover":"string","chapter_number":"string","chapter_slug":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/notifications (null observado → unknown). */
export interface GetApiNotificationsResponse {
    "data": {
    "manga_title": string;
    "manga_slug": string;
    "cover": string;
    "chapter_number": string;
    "chapter_slug": string;
    "published_at": string;
  }[];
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

/** Forma observada de la respuesta de GET /api/search. */
const SHAPE_GetApiSearch2Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}}};

/** Respuesta observada de GET /api/search (null observado → unknown). */
export interface GetApiSearch2Response {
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
  })[];
    "path": string;
    "per_page": number;
    "to": number;
    "total": number;
  };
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
  })[];
    "has_more": boolean;
    "page": number;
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

/** Forma observada de la respuesta de GET /api/chapters/someone-stop-her-chapter-122-9Ag4. */
const SHAPE_GetChaptersSomeoneStopHerChapter1229Ag4Response: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","lang_info":{"name":"string","code":"string","flag":"string","color":"string"},"reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"prev":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/someone-stop-her-chapter-122-9Ag4 (null observado → unknown). */
export interface GetChaptersSomeoneStopHerChapter1229Ag4Response {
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
    "prev": {
    "number": string;
    "chapter_type": string;
    "slug": string;
  };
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
const SHAPE_GetApiMangas18Response: Shape = {"links":{"first":"string","last":"string"},"meta":{"current_page":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas18Response {
    "data": unknown[];
    "links": {
    "first": string;
    "last": string;
    "prev": unknown;
    "next": unknown;
  };
    "meta": {
    "current_page": number;
    "from": unknown;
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
  })[];
    "path": string;
    "per_page": number;
    "to": unknown;
    "total": number;
  };
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas19Response: Shape = {"links":{"first":"string","last":"string"},"meta":{"current_page":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas19Response {
    "data": unknown[];
    "links": {
    "first": string;
    "last": string;
    "prev": unknown;
    "next": unknown;
  };
    "meta": {
    "current_page": number;
    "from": unknown;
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
  })[];
    "path": string;
    "per_page": number;
    "to": unknown;
    "total": number;
  };
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas20Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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

/** Forma observada de la respuesta de GET /api/mangas/solicitud-especial-para-recien-casados. */
const SHAPE_GetMangasSolicitudEspecialParaRecienCasadosResponse: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/solicitud-especial-para-recien-casados (null observado → unknown). */
export interface GetMangasSolicitudEspecialParaRecienCasadosResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/solicitud-especial-para-recien-casados/reactions. */
const SHAPE_GetSolicitudEspecialParaRecienCasadosReactionsResponse: Shape = {"reactions":{"r1":"number","r3":"number"}};

/** Respuesta observada de GET /api/mangas/solicitud-especial-para-recien-casados/reactions (null observado → unknown). */
export interface GetSolicitudEspecialParaRecienCasadosReactionsResponse {
    "reactions": {
    "r1": number;
    "r3": number;
  };
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas25Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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

/** Forma observada de la respuesta de GET /api/mangas/solicitud-especial-para-recien-casados/list-stats. */
const SHAPE_GetSolicitudEspecialParaRecienCasadosListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/solicitud-especial-para-recien-casados/list-stats (null observado → unknown). */
export interface GetSolicitudEspecialParaRecienCasadosListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/solicitud-especial-para-recien-casados/read-chapters. */
const SHAPE_GetSolicitudEspecialParaRecienCasadosReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/solicitud-especial-para-recien-casados/read-chapters (null observado → unknown). */
export interface GetSolicitudEspecialParaRecienCasadosReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/solicitud-especial-para-recien-casados/reviews. */
const SHAPE_GetSolicitudEspecialParaRecienCasadosReviewsResponse: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/solicitud-especial-para-recien-casados/reviews (null observado → unknown). */
export interface GetSolicitudEspecialParaRecienCasadosReviewsResponse {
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

/** Forma observada de la respuesta de GET /api/chapters/solicitud-especial-para-recien-casados-capitulo-1-G4RD. */
const SHAPE_GetChaptersSolicitudEspecialParaRecienCasadosCapitulo1G4RDResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/solicitud-especial-para-recien-casados-capitulo-1-G4RD (null observado → unknown). */
export interface GetChaptersSolicitudEspecialParaRecienCasadosCapitulo1G4RDResponse {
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

/** Forma observada de la respuesta de GET /api/chapters/solicitud-especial-para-recien-casados-capitulo-1-G4RD/comments. */
const SHAPE_GetSolicitudEspecialParaRecienCasadosCapitulo1G4RDCommentsResponse: Shape = {"data":{"__array":{"id":"number","author":"string","author_avatar":"string","body":"string","pinned":"boolean","author_vip":"boolean","mine":"boolean","score":"number","my_vote":"number","created_at":"string"}}};

/** Respuesta observada de GET /api/chapters/solicitud-especial-para-recien-casados-capitulo-1-G4RD/comments (null observado → unknown). */
export interface GetSolicitudEspecialParaRecienCasadosCapitulo1G4RDCommentsResponse {
    "data": {
    "id": number;
    "author": string;
    "author_avatar": string;
    "body": string;
    "image_url": unknown;
    "gif_url": unknown;
    "pinned": boolean;
    "parent_id": unknown;
    "reactions": Record<string, never>;
    "my": unknown[];
    "author_rank": unknown;
    "author_vip": boolean;
    "author_color": unknown;
    "author_effect": unknown;
    "author_frame": unknown;
    "mine": boolean;
    "score": number;
    "my_vote": number;
    "created_at": string;
  }[];
  };

/** Forma observada de la respuesta de GET /api/mangas/solicitud-especial-para-recien-casados. */
const SHAPE_GetMangasSolicitudEspecialParaRecienCasados2Response: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/solicitud-especial-para-recien-casados (null observado → unknown). */
export interface GetMangasSolicitudEspecialParaRecienCasados2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/solicitud-especial-para-recien-casados/reactions. */
const SHAPE_GetSolicitudEspecialParaRecienCasadosReactions2Response: Shape = {"reactions":{"r1":"number","r3":"number"}};

/** Respuesta observada de GET /api/mangas/solicitud-especial-para-recien-casados/reactions (null observado → unknown). */
export interface GetSolicitudEspecialParaRecienCasadosReactions2Response {
    "reactions": {
    "r1": number;
    "r3": number;
  };
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas26Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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

/** Forma observada de la respuesta de GET /api/mangas/solicitud-especial-para-recien-casados/list-stats. */
const SHAPE_GetSolicitudEspecialParaRecienCasadosListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/solicitud-especial-para-recien-casados/list-stats (null observado → unknown). */
export interface GetSolicitudEspecialParaRecienCasadosListStats2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/solicitud-especial-para-recien-casados/read-chapters. */
const SHAPE_GetSolicitudEspecialParaRecienCasadosReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/solicitud-especial-para-recien-casados/read-chapters (null observado → unknown). */
export interface GetSolicitudEspecialParaRecienCasadosReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/solicitud-especial-para-recien-casados/reviews. */
const SHAPE_GetSolicitudEspecialParaRecienCasadosReviews2Response: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/solicitud-especial-para-recien-casados/reviews (null observado → unknown). */
export interface GetSolicitudEspecialParaRecienCasadosReviews2Response {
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
  })[];
    "has_more": boolean;
    "page": number;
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
const SHAPE_GetApiMangas29Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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
const SHAPE_GetApiMangas30Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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

/** Forma observada de la respuesta de GET /api/chapters/caida-oscura-18-capitulo-1. */
const SHAPE_GetChaptersCaidaOscura18CapituloResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}},"download_url":"string"};

/** Respuesta observada de GET /api/chapters/caida-oscura-18-capitulo-1 (null observado → unknown). */
export interface GetChaptersCaidaOscura18CapituloResponse {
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
  })[];
    "has_more": boolean;
    "page": number;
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

/** Forma observada de la respuesta de GET /api/notifications. */
const SHAPE_GetApiNotifications2Response: Shape = {"data":{"__array":{"manga_title":"string","manga_slug":"string","cover":"string","chapter_number":"string","chapter_slug":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/notifications (null observado → unknown). */
export interface GetApiNotifications2Response {
    "data": {
    "manga_title": string;
    "manga_slug": string;
    "cover": string;
    "chapter_number": string;
    "chapter_slug": string;
    "published_at": string;
  }[];
  };

/** Forma observada de la respuesta de GET /api/chapters/un-juego-de-roles-para-romper-esta-maldicion-capitulo-8-H45E. */
const SHAPE_GetChaptersUnJuegoDeRolesParaRomperEstaMaldicionCapitulo8H45EResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"prev":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/un-juego-de-roles-para-romper-esta-maldicion-capitulo-8-H45E (null observado → unknown). */
export interface GetChaptersUnJuegoDeRolesParaRomperEstaMaldicionCapitulo8H45EResponse {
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
    "prev": {
    "number": string;
    "chapter_type": string;
    "slug": string;
  };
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
const SHAPE_GetApiMangas36Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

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
  })[];
    "has_more": boolean;
    "page": number;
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

/** Forma observada de la respuesta de GET /api/genres. */
const SHAPE_GetApiGenres2Response: Shape = {"__array":{"name":"string","slug":"string","count":"number"}};

/** Respuesta observada de GET /api/genres (null observado → unknown). */
export interface GetApiGenres2Response {
    "name": string;
    "slug": string;
    "count": number;
  }[];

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

/** Forma observada de la respuesta de GET /api/mangas/cuna-todopoderoso. */
const SHAPE_GetMangasCunaTodopoderosoResponse: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/cuna-todopoderoso (null observado → unknown). */
export interface GetMangasCunaTodopoderosoResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/cuna-todopoderoso/reactions. */
const SHAPE_GetCunaTodopoderosoReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/cuna-todopoderoso/reactions (null observado → unknown). */
export interface GetCunaTodopoderosoReactionsResponse {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas42Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas42Response {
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
  })[];
    "links": {
    "first": string;
    "last": string;
    "prev": unknown;
    "next": unknown;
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
  })[];
    "path": string;
    "per_page": number;
    "to": number;
    "total": number;
  };
  };

/** Forma observada de la respuesta de GET /api/mangas/cuna-todopoderoso/list-stats. */
const SHAPE_GetCunaTodopoderosoListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/cuna-todopoderoso/list-stats (null observado → unknown). */
export interface GetCunaTodopoderosoListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/cuna-todopoderoso/read-chapters. */
const SHAPE_GetCunaTodopoderosoReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/cuna-todopoderoso/read-chapters (null observado → unknown). */
export interface GetCunaTodopoderosoReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/cuna-todopoderoso/reviews. */
const SHAPE_GetCunaTodopoderosoReviewsResponse: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/cuna-todopoderoso/reviews (null observado → unknown). */
export interface GetCunaTodopoderosoReviewsResponse {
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

/** Forma observada de la respuesta de GET /api/chapters/cuna-todopoderoso-capitulo-30-Ozqt. */
const SHAPE_GetChaptersCunaTodopoderosoCapitulo30OzqtResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/cuna-todopoderoso-capitulo-30-Ozqt (null observado → unknown). */
export interface GetChaptersCunaTodopoderosoCapitulo30OzqtResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/cuna-todopoderoso. */
const SHAPE_GetMangasCunaTodopoderoso2Response: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/cuna-todopoderoso (null observado → unknown). */
export interface GetMangasCunaTodopoderoso2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/cuna-todopoderoso/reactions. */
const SHAPE_GetCunaTodopoderosoReactions2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/cuna-todopoderoso/reactions (null observado → unknown). */
export interface GetCunaTodopoderosoReactions2Response {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas43Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas43Response {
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
  })[];
    "links": {
    "first": string;
    "last": string;
    "prev": unknown;
    "next": unknown;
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
  })[];
    "path": string;
    "per_page": number;
    "to": number;
    "total": number;
  };
  };

/** Forma observada de la respuesta de GET /api/mangas/cuna-todopoderoso/list-stats. */
const SHAPE_GetCunaTodopoderosoListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/cuna-todopoderoso/list-stats (null observado → unknown). */
export interface GetCunaTodopoderosoListStats2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/cuna-todopoderoso/read-chapters. */
const SHAPE_GetCunaTodopoderosoReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/cuna-todopoderoso/read-chapters (null observado → unknown). */
export interface GetCunaTodopoderosoReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/cuna-todopoderoso/reviews. */
const SHAPE_GetCunaTodopoderosoReviews2Response: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/cuna-todopoderoso/reviews (null observado → unknown). */
export interface GetCunaTodopoderosoReviews2Response {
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
  })[];
    "has_more": boolean;
    "page": number;
  };

/** Forma observada de la respuesta de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion. */
const SHAPE_GetMangasUnJuegoDeRolesParaRomperEstaMaldicionResponse: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion (null observado → unknown). */
export interface GetMangasUnJuegoDeRolesParaRomperEstaMaldicionResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reactions. */
const SHAPE_GetUnJuegoDeRolesParaRomperEstaMaldicionReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reactions (null observado → unknown). */
export interface GetUnJuegoDeRolesParaRomperEstaMaldicionReactionsResponse {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas44Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas44Response {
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

/** Forma observada de la respuesta de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/list-stats. */
const SHAPE_GetUnJuegoDeRolesParaRomperEstaMaldicionListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/list-stats (null observado → unknown). */
export interface GetUnJuegoDeRolesParaRomperEstaMaldicionListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/read-chapters. */
const SHAPE_GetUnJuegoDeRolesParaRomperEstaMaldicionReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/read-chapters (null observado → unknown). */
export interface GetUnJuegoDeRolesParaRomperEstaMaldicionReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reviews. */
const SHAPE_GetUnJuegoDeRolesParaRomperEstaMaldicionReviewsResponse: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reviews (null observado → unknown). */
export interface GetUnJuegoDeRolesParaRomperEstaMaldicionReviewsResponse {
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

/** Forma observada de la respuesta de GET /api/chapters/un-juego-de-roles-para-romper-esta-maldicion-capitulo-1-nGBM. */
const SHAPE_GetChaptersUnJuegoDeRolesParaRomperEstaMaldicionCapitulo1NGBMResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/un-juego-de-roles-para-romper-esta-maldicion-capitulo-1-nGBM (null observado → unknown). */
export interface GetChaptersUnJuegoDeRolesParaRomperEstaMaldicionCapitulo1NGBMResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion. */
const SHAPE_GetMangasUnJuegoDeRolesParaRomperEstaMaldicion2Response: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion (null observado → unknown). */
export interface GetMangasUnJuegoDeRolesParaRomperEstaMaldicion2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reactions. */
const SHAPE_GetUnJuegoDeRolesParaRomperEstaMaldicionReactions2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reactions (null observado → unknown). */
export interface GetUnJuegoDeRolesParaRomperEstaMaldicionReactions2Response {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas45Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas45Response {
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

/** Forma observada de la respuesta de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/list-stats. */
const SHAPE_GetUnJuegoDeRolesParaRomperEstaMaldicionListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/list-stats (null observado → unknown). */
export interface GetUnJuegoDeRolesParaRomperEstaMaldicionListStats2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/read-chapters. */
const SHAPE_GetUnJuegoDeRolesParaRomperEstaMaldicionReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/read-chapters (null observado → unknown). */
export interface GetUnJuegoDeRolesParaRomperEstaMaldicionReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reviews. */
const SHAPE_GetUnJuegoDeRolesParaRomperEstaMaldicionReviews2Response: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reviews (null observado → unknown). */
export interface GetUnJuegoDeRolesParaRomperEstaMaldicionReviews2Response {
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
const SHAPE_GetChaptersLatest9Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","demography":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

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
  })[];
    "has_more": boolean;
    "page": number;
  };

/** Forma observada de la respuesta de GET /api/mangas/amor-intrusivo-agregar-a-lista. */
const SHAPE_GetMangasAmorIntrusivoAgregarAListaResponse: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/amor-intrusivo-agregar-a-lista (null observado → unknown). */
export interface GetMangasAmorIntrusivoAgregarAListaResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/amor-intrusivo-agregar-a-lista/reactions. */
const SHAPE_GetAmorIntrusivoAgregarAListaReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/amor-intrusivo-agregar-a-lista/reactions (null observado → unknown). */
export interface GetAmorIntrusivoAgregarAListaReactionsResponse {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas46Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas46Response {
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

/** Forma observada de la respuesta de GET /api/mangas/amor-intrusivo-agregar-a-lista/list-stats. */
const SHAPE_GetAmorIntrusivoAgregarAListaListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/amor-intrusivo-agregar-a-lista/list-stats (null observado → unknown). */
export interface GetAmorIntrusivoAgregarAListaListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/amor-intrusivo-agregar-a-lista/read-chapters. */
const SHAPE_GetAmorIntrusivoAgregarAListaReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/amor-intrusivo-agregar-a-lista/read-chapters (null observado → unknown). */
export interface GetAmorIntrusivoAgregarAListaReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/amor-intrusivo-agregar-a-lista/reviews. */
const SHAPE_GetAmorIntrusivoAgregarAListaReviewsResponse: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/amor-intrusivo-agregar-a-lista/reviews (null observado → unknown). */
export interface GetAmorIntrusivoAgregarAListaReviewsResponse {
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

/** Forma observada de la respuesta de GET /api/chapters/amor-intrusivo-capitulo-1. */
const SHAPE_GetChaptersAmorIntrusivoCapituloResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/amor-intrusivo-capitulo-1 (null observado → unknown). */
export interface GetChaptersAmorIntrusivoCapituloResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/amor-intrusivo-agregar-a-lista. */
const SHAPE_GetMangasAmorIntrusivoAgregarALista2Response: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/amor-intrusivo-agregar-a-lista (null observado → unknown). */
export interface GetMangasAmorIntrusivoAgregarALista2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/amor-intrusivo-agregar-a-lista/reactions. */
const SHAPE_GetAmorIntrusivoAgregarAListaReactions2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/amor-intrusivo-agregar-a-lista/reactions (null observado → unknown). */
export interface GetAmorIntrusivoAgregarAListaReactions2Response {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas47Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas47Response {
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

/** Forma observada de la respuesta de GET /api/mangas/amor-intrusivo-agregar-a-lista/list-stats. */
const SHAPE_GetAmorIntrusivoAgregarAListaListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/amor-intrusivo-agregar-a-lista/list-stats (null observado → unknown). */
export interface GetAmorIntrusivoAgregarAListaListStats2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/amor-intrusivo-agregar-a-lista/read-chapters. */
const SHAPE_GetAmorIntrusivoAgregarAListaReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/amor-intrusivo-agregar-a-lista/read-chapters (null observado → unknown). */
export interface GetAmorIntrusivoAgregarAListaReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/amor-intrusivo-agregar-a-lista/reviews. */
const SHAPE_GetAmorIntrusivoAgregarAListaReviews2Response: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/amor-intrusivo-agregar-a-lista/reviews (null observado → unknown). */
export interface GetAmorIntrusivoAgregarAListaReviews2Response {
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

/** Forma observada de la respuesta de GET /api/chapters/latest. */
const SHAPE_GetChaptersLatest11Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","demography":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

/** Respuesta observada de GET /api/chapters/latest (null observado → unknown). */
export interface GetChaptersLatest11Response {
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

/** Forma observada de la respuesta de GET /api/chapters/latest. */
const SHAPE_GetChaptersLatest12Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

/** Respuesta observada de GET /api/chapters/latest (null observado → unknown). */
export interface GetChaptersLatest12Response {
    "data": {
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
  }[];
    "has_more": boolean;
    "page": number;
  };

/** Forma observada de la respuesta de GET /api/mangas/robando-a-la-novia. */
const SHAPE_GetMangasRobandoALaNoviaResponse: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/robando-a-la-novia (null observado → unknown). */
export interface GetMangasRobandoALaNoviaResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/robando-a-la-novia/reactions. */
const SHAPE_GetRobandoALaNoviaReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/robando-a-la-novia/reactions (null observado → unknown). */
export interface GetRobandoALaNoviaReactionsResponse {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas48Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas48Response {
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

/** Forma observada de la respuesta de GET /api/mangas/robando-a-la-novia/list-stats. */
const SHAPE_GetRobandoALaNoviaListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/robando-a-la-novia/list-stats (null observado → unknown). */
export interface GetRobandoALaNoviaListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/robando-a-la-novia/read-chapters. */
const SHAPE_GetRobandoALaNoviaReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/robando-a-la-novia/read-chapters (null observado → unknown). */
export interface GetRobandoALaNoviaReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/robando-a-la-novia/reviews. */
const SHAPE_GetRobandoALaNoviaReviewsResponse: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/robando-a-la-novia/reviews (null observado → unknown). */
export interface GetRobandoALaNoviaReviewsResponse {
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

/** Forma observada de la respuesta de GET /api/chapters/robando-a-la-novia-chapter-1-wYix. */
const SHAPE_GetChaptersRobandoALaNoviaChapter1WYixResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","group_credit":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/robando-a-la-novia-chapter-1-wYix (null observado → unknown). */
export interface GetChaptersRobandoALaNoviaChapter1WYixResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/robando-a-la-novia. */
const SHAPE_GetMangasRobandoALaNovia2Response: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/robando-a-la-novia (null observado → unknown). */
export interface GetMangasRobandoALaNovia2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/robando-a-la-novia/reactions. */
const SHAPE_GetRobandoALaNoviaReactions2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/robando-a-la-novia/reactions (null observado → unknown). */
export interface GetRobandoALaNoviaReactions2Response {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas49Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas49Response {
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

/** Forma observada de la respuesta de GET /api/mangas/robando-a-la-novia/list-stats. */
const SHAPE_GetRobandoALaNoviaListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/robando-a-la-novia/list-stats (null observado → unknown). */
export interface GetRobandoALaNoviaListStats2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/robando-a-la-novia/read-chapters. */
const SHAPE_GetRobandoALaNoviaReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/robando-a-la-novia/read-chapters (null observado → unknown). */
export interface GetRobandoALaNoviaReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/robando-a-la-novia/reviews. */
const SHAPE_GetRobandoALaNoviaReviews2Response: Shape = {"count":"number"};

/** Respuesta observada de GET /api/mangas/robando-a-la-novia/reviews (null observado → unknown). */
export interface GetRobandoALaNoviaReviews2Response {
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

/** Forma observada de la respuesta de GET /api/chapters/latest. */
const SHAPE_GetChaptersLatest13Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

/** Respuesta observada de GET /api/chapters/latest (null observado → unknown). */
export interface GetChaptersLatest13Response {
    "data": {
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
  }[];
    "has_more": boolean;
    "page": number;
  };

/** Forma observada de la respuesta de GET /api/chapters/latest. */
const SHAPE_GetChaptersLatest14Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

/** Respuesta observada de GET /api/chapters/latest (null observado → unknown). */
export interface GetChaptersLatest14Response {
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

/** Forma observada de la respuesta de GET /api/mangas/nova. */
const SHAPE_GetMangasNovaResponse: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/nova (null observado → unknown). */
export interface GetMangasNovaResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/nova/reactions. */
const SHAPE_GetNovaReactionsResponse: Shape = {"reactions":{"r3":"number"}};

/** Respuesta observada de GET /api/mangas/nova/reactions (null observado → unknown). */
export interface GetNovaReactionsResponse {
    "reactions": {
    "r3": number;
  };
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas50Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas50Response {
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

/** Forma observada de la respuesta de GET /api/mangas/nova/list-stats. */
const SHAPE_GetNovaListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/nova/list-stats (null observado → unknown). */
export interface GetNovaListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/nova/read-chapters. */
const SHAPE_GetNovaReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/nova/read-chapters (null observado → unknown). */
export interface GetNovaReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/nova/reviews. */
const SHAPE_GetNovaReviewsResponse: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/nova/reviews (null observado → unknown). */
export interface GetNovaReviewsResponse {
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

/** Forma observada de la respuesta de GET /api/chapters/nova-capitulo-1-CNav. */
const SHAPE_GetChaptersNovaCapitulo1CNavResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/nova-capitulo-1-CNav (null observado → unknown). */
export interface GetChaptersNovaCapitulo1CNavResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/nova. */
const SHAPE_GetMangasNova2Response: Shape = {"data":{"slug":"string","title":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/nova (null observado → unknown). */
export interface GetMangasNova2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/nova/reactions. */
const SHAPE_GetNovaReactions2Response: Shape = {"reactions":{"r3":"number"}};

/** Respuesta observada de GET /api/mangas/nova/reactions (null observado → unknown). */
export interface GetNovaReactions2Response {
    "reactions": {
    "r3": number;
  };
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas51Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas51Response {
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

/** Forma observada de la respuesta de GET /api/mangas/nova/list-stats. */
const SHAPE_GetNovaListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/nova/list-stats (null observado → unknown). */
export interface GetNovaListStats2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/nova/read-chapters. */
const SHAPE_GetNovaReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/nova/read-chapters (null observado → unknown). */
export interface GetNovaReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/nova/reviews. */
const SHAPE_GetNovaReviews2Response: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/nova/reviews (null observado → unknown). */
export interface GetNovaReviews2Response {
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

/** Forma observada de la respuesta de GET /api/chapters/latest. */
const SHAPE_GetChaptersLatest15Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

/** Respuesta observada de GET /api/chapters/latest (null observado → unknown). */
export interface GetChaptersLatest15Response {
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
const SHAPE_GetChaptersLatest16Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

/** Respuesta observada de GET /api/chapters/latest (null observado → unknown). */
export interface GetChaptersLatest16Response {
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
const SHAPE_GetApiMangas52Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas52Response {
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
const SHAPE_GetApiRanking15Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking15Response {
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
const SHAPE_GetApiMangas53Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas53Response {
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
const SHAPE_GetApiMangas54Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas54Response {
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
const SHAPE_GetApiRanking16Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking16Response {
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
const SHAPE_GetChaptersLatest17Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

/** Respuesta observada de GET /api/chapters/latest (null observado → unknown). */
export interface GetChaptersLatest17Response {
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
const SHAPE_GetChaptersLatest18Response: Shape = {"data":{"__array":{"slug":"string","title":"string","cover":"string","type":"string","chapter":"string","chapter_slug":"string","published_at":"string","adult":"boolean","status":"string","total_chapters":"number"}},"has_more":"boolean","page":"number"};

/** Respuesta observada de GET /api/chapters/latest (null observado → unknown). */
export interface GetChaptersLatest18Response {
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

/** Forma observada de la respuesta de GET /api/genres. */
const SHAPE_GetApiGenres3Response: Shape = {"__array":{"name":"string","slug":"string","count":"number"}};

/** Respuesta observada de GET /api/genres (null observado → unknown). */
export interface GetApiGenres3Response {
    "name": string;
    "slug": string;
    "count": number;
  }[];

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas55Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas55Response {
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
    "demography": string;
    "adult": boolean;
  } | {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": unknown;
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

/** Forma observada de la respuesta de GET /api/mangas/naruto. */
const SHAPE_GetMangasNarutoResponse: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/naruto (null observado → unknown). */
export interface GetMangasNarutoResponse {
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
    "title": unknown;
    "lang": string;
    "views": number;
    "page_count": number;
    "published_at": string;
    "group_credit": unknown;
    "translator_credit": unknown;
    "submitted_by": {
    "id": number;
    "name": string;
    "avatar": string;
  };
  })[];
  };
  };

/** Forma observada de la respuesta de GET /api/mangas/naruto/reactions. */
const SHAPE_GetNarutoReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/naruto/reactions (null observado → unknown). */
export interface GetNarutoReactionsResponse {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas56Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas56Response {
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

/** Forma observada de la respuesta de GET /api/mangas/naruto/list-stats. */
const SHAPE_GetNarutoListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/naruto/list-stats (null observado → unknown). */
export interface GetNarutoListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/naruto/read-chapters. */
const SHAPE_GetNarutoReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/naruto/read-chapters (null observado → unknown). */
export interface GetNarutoReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/naruto/reviews. */
const SHAPE_GetNarutoReviewsResponse: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/naruto/reviews (null observado → unknown). */
export interface GetNarutoReviewsResponse {
    "count": number;
    "average": number;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRanking17Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking17Response {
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

/** Forma observada de la respuesta de GET /api/chapters/naruto-capitulo-99991-dyfu. */
const SHAPE_GetChaptersNarutoCapitulo99991DyfuResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","lang":"string","reader_type":"string","pages":{"__array":"string"},"page_count":"number","views":"number","published_at":"string","submitted_by":{"id":"number","name":"string","avatar":"string"},"manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/naruto-capitulo-99991-dyfu (null observado → unknown). */
export interface GetChaptersNarutoCapitulo99991DyfuResponse {
    "data": {
    "slug": string;
    "number": string;
    "chapter_type": string;
    "volume": unknown;
    "title": unknown;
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
    "submitted_by": {
    "id": number;
    "name": string;
    "avatar": string;
  };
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
const SHAPE_GetApiMangas57Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas57Response {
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

/** Forma observada de la respuesta de GET /api/mangas/naruto. */
const SHAPE_GetMangasNaruto2Response: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/naruto (null observado → unknown). */
export interface GetMangasNaruto2Response {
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
    "title": unknown;
    "lang": string;
    "views": number;
    "page_count": number;
    "published_at": string;
    "group_credit": unknown;
    "translator_credit": unknown;
    "submitted_by": {
    "id": number;
    "name": string;
    "avatar": string;
  };
  })[];
  };
  };

/** Forma observada de la respuesta de GET /api/mangas/naruto/reactions. */
const SHAPE_GetNarutoReactions2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/naruto/reactions (null observado → unknown). */
export interface GetNarutoReactions2Response {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas58Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas58Response {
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

/** Forma observada de la respuesta de GET /api/mangas/naruto/list-stats. */
const SHAPE_GetNarutoListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/naruto/list-stats (null observado → unknown). */
export interface GetNarutoListStats2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/naruto/read-chapters. */
const SHAPE_GetNarutoReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/naruto/read-chapters (null observado → unknown). */
export interface GetNarutoReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/naruto/reviews. */
const SHAPE_GetNarutoReviews2Response: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/naruto/reviews (null observado → unknown). */
export interface GetNarutoReviews2Response {
    "count": number;
    "average": number;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRanking18Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking18Response {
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
const SHAPE_GetApiMangas59Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas59Response {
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
    "demography": string;
    "adult": boolean;
  } | {
    "slug": string;
    "lang": string;
    "title": string;
    "cover": string;
    "type": string;
    "synopsis": string;
    "status": unknown;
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

/** Forma observada de la respuesta de GET /api/genres. */
const SHAPE_GetApiGenres4Response: Shape = {"__array":{"name":"string","slug":"string","count":"number"}};

/** Respuesta observada de GET /api/genres (null observado → unknown). */
export interface GetApiGenres4Response {
    "name": string;
    "slug": string;
    "count": number;
  }[];

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas60Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas60Response {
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

/** Forma observada de la respuesta de GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga. */
const SHAPE_GetMangasRealmenteMeEstasDiciendoQueLoHagaResponse: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","score":"number","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga (null observado → unknown). */
export interface GetMangasRealmenteMeEstasDiciendoQueLoHagaResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga/reactions. */
const SHAPE_GetRealmenteMeEstasDiciendoQueLoHagaReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga/reactions (null observado → unknown). */
export interface GetRealmenteMeEstasDiciendoQueLoHagaReactionsResponse {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas61Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas61Response {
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

/** Forma observada de la respuesta de GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga/list-stats. */
const SHAPE_GetRealmenteMeEstasDiciendoQueLoHagaListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga/list-stats (null observado → unknown). */
export interface GetRealmenteMeEstasDiciendoQueLoHagaListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga/read-chapters. */
const SHAPE_GetRealmenteMeEstasDiciendoQueLoHagaReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga/read-chapters (null observado → unknown). */
export interface GetRealmenteMeEstasDiciendoQueLoHagaReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga/reviews. */
const SHAPE_GetRealmenteMeEstasDiciendoQueLoHagaReviewsResponse: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga/reviews (null observado → unknown). */
export interface GetRealmenteMeEstasDiciendoQueLoHagaReviewsResponse {
    "count": number;
    "average": number;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRanking19Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking19Response {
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
const SHAPE_GetApiMangas62Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas62Response {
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

/** Forma observada de la respuesta de GET /api/mangas/mi-esposa-es-una-chica-magica. */
const SHAPE_GetMangasMiEsposaEsUnaChicaMagicaResponse: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/mi-esposa-es-una-chica-magica (null observado → unknown). */
export interface GetMangasMiEsposaEsUnaChicaMagicaResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/mi-esposa-es-una-chica-magica/reactions. */
const SHAPE_GetMiEsposaEsUnaChicaMagicaReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/mi-esposa-es-una-chica-magica/reactions (null observado → unknown). */
export interface GetMiEsposaEsUnaChicaMagicaReactionsResponse {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas63Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas63Response {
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

/** Forma observada de la respuesta de GET /api/mangas/mi-esposa-es-una-chica-magica/list-stats. */
const SHAPE_GetMiEsposaEsUnaChicaMagicaListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/mi-esposa-es-una-chica-magica/list-stats (null observado → unknown). */
export interface GetMiEsposaEsUnaChicaMagicaListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/mi-esposa-es-una-chica-magica/read-chapters. */
const SHAPE_GetMiEsposaEsUnaChicaMagicaReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/mi-esposa-es-una-chica-magica/read-chapters (null observado → unknown). */
export interface GetMiEsposaEsUnaChicaMagicaReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/mi-esposa-es-una-chica-magica/reviews. */
const SHAPE_GetMiEsposaEsUnaChicaMagicaReviewsResponse: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/mi-esposa-es-una-chica-magica/reviews (null observado → unknown). */
export interface GetMiEsposaEsUnaChicaMagicaReviewsResponse {
    "count": number;
    "average": number;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRanking20Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking20Response {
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

/** Forma observada de la respuesta de GET /api/chapters/mi-esposa-es-una-chica-magica-capitulo-0. */
const SHAPE_GetChaptersMiEsposaEsUnaChicaMagicaCapituloResponse: Shape = {"data":{"slug":"string","number":"string","chapter_type":"string","title":"string","lang":"string","reader_type":"string","page_count":"number","views":"number","published_at":"string","manga":{"slug":"string","title":"string","cover":"string","type":"string","status":"string","synopsis":"string","total_chapters":"number","genres":{"__array":{"name":"string","slug":"string"}}}},"adult":"boolean","nav":{"next":{"number":"string","chapter_type":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","lang":"string","published_at":"string"}}};

/** Respuesta observada de GET /api/chapters/mi-esposa-es-una-chica-magica-capitulo-0 (null observado → unknown). */
export interface GetChaptersMiEsposaEsUnaChicaMagicaCapituloResponse {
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

/** Forma observada de la respuesta de POST /api/chapter-reports/public. */
const SHAPE_PostChapterReportsPublicResponse: Shape = {"ok":"boolean","id":"number","hits":"number"};

/** Respuesta observada de POST /api/chapter-reports/public (null observado → unknown). */
export interface PostChapterReportsPublicResponse {
    "ok": boolean;
    "id": number;
    "hits": number;
  };

/** Forma observada de la respuesta de GET /api/mangas/mi-esposa-es-una-chica-magica. */
const SHAPE_GetMangasMiEsposaEsUnaChicaMagica2Response: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/mi-esposa-es-una-chica-magica (null observado → unknown). */
export interface GetMangasMiEsposaEsUnaChicaMagica2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/mi-esposa-es-una-chica-magica/reactions. */
const SHAPE_GetMiEsposaEsUnaChicaMagicaReactions2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/mi-esposa-es-una-chica-magica/reactions (null observado → unknown). */
export interface GetMiEsposaEsUnaChicaMagicaReactions2Response {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas64Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas64Response {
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

/** Forma observada de la respuesta de GET /api/mangas/mi-esposa-es-una-chica-magica/list-stats. */
const SHAPE_GetMiEsposaEsUnaChicaMagicaListStats2Response: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/mi-esposa-es-una-chica-magica/list-stats (null observado → unknown). */
export interface GetMiEsposaEsUnaChicaMagicaListStats2Response {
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

/** Forma observada de la respuesta de GET /api/mangas/mi-esposa-es-una-chica-magica/read-chapters. */
const SHAPE_GetMiEsposaEsUnaChicaMagicaReadChapters2Response: Shape = null;

/** Respuesta observada de GET /api/mangas/mi-esposa-es-una-chica-magica/read-chapters (null observado → unknown). */
export interface GetMiEsposaEsUnaChicaMagicaReadChapters2Response {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/mi-esposa-es-una-chica-magica/reviews. */
const SHAPE_GetMiEsposaEsUnaChicaMagicaReviews2Response: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/mi-esposa-es-una-chica-magica/reviews (null observado → unknown). */
export interface GetMiEsposaEsUnaChicaMagicaReviews2Response {
    "count": number;
    "average": number;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRanking21Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking21Response {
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
const SHAPE_GetApiMangas65Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas65Response {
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

/** Forma observada de la respuesta de GET /api/genres. */
const SHAPE_GetApiGenres5Response: Shape = {"__array":{"name":"string","slug":"string","count":"number"}};

/** Respuesta observada de GET /api/genres (null observado → unknown). */
export interface GetApiGenres5Response {
    "name": string;
    "slug": string;
    "count": number;
  }[];

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas66Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas66Response {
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

/** Forma observada de la respuesta de GET /api/mangas/complejo-de-amigos-de-la-infancia. */
const SHAPE_GetMangasComplejoDeAmigosDeLaInfanciaResponse: Shape = {"data":{"slug":"string","title":"string","title_en":"string","title_ja":"string","lang":"string","synopsis":"string","cover":"string","type":"string","status":"string","score":"number","views":"number","source":"string","total_chapters":"number","last_updated":"string","adult":"boolean","genres":{"__array":{"name":"string","slug":"string"}},"available_langs":{"__array":{"slug":"string","name":"string","code":"string","flag":"string","color":"string","flag_url":"string"}},"chapters":{"__array":{"number":"string","chapter_type":"string","slug":"string","title":"string","lang":"string","views":"number","page_count":"number","published_at":"string"}}}};

/** Respuesta observada de GET /api/mangas/complejo-de-amigos-de-la-infancia (null observado → unknown). */
export interface GetMangasComplejoDeAmigosDeLaInfanciaResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/complejo-de-amigos-de-la-infancia/reactions. */
const SHAPE_GetComplejoDeAmigosDeLaInfanciaReactionsResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/complejo-de-amigos-de-la-infancia/reactions (null observado → unknown). */
export interface GetComplejoDeAmigosDeLaInfanciaReactionsResponse {
    "reactions": unknown[];
    "my": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas. */
const SHAPE_GetApiMangas67Response: Shape = {"data":{"__array":{"slug":"string","lang":"string","title":"string","cover":"string","type":"string","synopsis":"string","status":"string","score":"number","views":"number","views_today":"number","views_week":"number","views_month":"number","total_chapters":"number","last_updated":"string","demography":"string","adult":"boolean"}},"links":{"first":"string","last":"string","next":"string"},"meta":{"current_page":"number","from":"number","last_page":"number","links":{"__array":{"label":"string","active":"boolean"}},"path":"string","per_page":"number","to":"number","total":"number"}};

/** Respuesta observada de GET /api/mangas (null observado → unknown). */
export interface GetApiMangas67Response {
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

/** Forma observada de la respuesta de GET /api/mangas/complejo-de-amigos-de-la-infancia/list-stats. */
const SHAPE_GetComplejoDeAmigosDeLaInfanciaListStatsResponse: Shape = {"counts":{"leido":"number","leyendo":"number","pendiente":"number","siguiendo":"number","favorito":"number","lo_tengo":"number","abandonado":"number"}};

/** Respuesta observada de GET /api/mangas/complejo-de-amigos-de-la-infancia/list-stats (null observado → unknown). */
export interface GetComplejoDeAmigosDeLaInfanciaListStatsResponse {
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

/** Forma observada de la respuesta de GET /api/mangas/complejo-de-amigos-de-la-infancia/read-chapters. */
const SHAPE_GetComplejoDeAmigosDeLaInfanciaReadChaptersResponse: Shape = null;

/** Respuesta observada de GET /api/mangas/complejo-de-amigos-de-la-infancia/read-chapters (null observado → unknown). */
export interface GetComplejoDeAmigosDeLaInfanciaReadChaptersResponse {
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/mangas/complejo-de-amigos-de-la-infancia/reviews. */
const SHAPE_GetComplejoDeAmigosDeLaInfanciaReviewsResponse: Shape = {"count":"number","average":"number"};

/** Respuesta observada de GET /api/mangas/complejo-de-amigos-de-la-infancia/reviews (null observado → unknown). */
export interface GetComplejoDeAmigosDeLaInfanciaReviewsResponse {
    "count": number;
    "average": number;
    "mine": unknown;
    "data": unknown[];
  };

/** Forma observada de la respuesta de GET /api/ranking. */
const SHAPE_GetApiRanking22Response: Shape = {"data":{"__array":{"position":"number","id":"number","name":"string","avatar":"string","xp":"number","level":"number","title":"string","rarity":"string","achievements_count":"number","vip":{"active":"boolean"}}},"total_achievements":"number"};

/** Respuesta observada de GET /api/ranking (null observado → unknown). */
export interface GetApiRanking22Response {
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

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas({ order = "views", perPage = "6", lang = "en" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangasResponse> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangasResponse>(`/api/mangas?${qs}`, SHAPE_GetApiMangasResponse, {
    method: "GET",
  });
}

/** GET /api/search — estado observado 200. */
export async function getApiSearch({ lang = "en", q = "Bestias" }: { lang?: string; q?: string } = {}): Promise<GetApiSearchResponse> {
  const qs = new URLSearchParams({ "lang": String(lang), "q": String(q) }).toString();
  return request<GetApiSearchResponse>(`/api/search?${qs}`, SHAPE_GetApiSearchResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas2({ lang = "en", perPage = "24", order = "date", page = "1", q = "Bestias" }: { lang?: string; perPage?: string; order?: string; page?: string; q?: string } = {}): Promise<GetApiMangas2Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "per_page": String(perPage), "order": String(order), "page": String(page), "q": String(q) }).toString();
  return request<GetApiMangas2Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas2Response, {
    method: "GET",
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
export async function getApiMangas3({ order = "views_today", perPage = "12", lang = "en" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas3Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas3Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas3Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas4({ order = "views_week", perPage = "12", lang = "en" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas4Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas4Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas4Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas5({ order = "views_month", perPage = "12", lang = "en" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas5Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas5Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas5Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas6({ order = "new", perPage = "12", lang = "en" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas6Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas6Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas6Response, {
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

/** GET /api/genres — estado observado 200. */
export async function getApiGenres({ lang = "es" }: { lang?: string } = {}): Promise<GetApiGenresResponse> {
  const qs = new URLSearchParams({ "lang": String(lang) }).toString();
  return request<GetApiGenresResponse>(`/api/genres?${qs}`, SHAPE_GetApiGenresResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas7({ order = "views", perPage = "18", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas7Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas7Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas7Response, {
    method: "GET",
  });
}

/** GET /api/notifications — estado observado 200. */
export async function getApiNotifications(): Promise<GetApiNotificationsResponse> {
  return request<GetApiNotificationsResponse>("/api/notifications", SHAPE_GetApiNotificationsResponse, {
    method: "GET",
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

/** GET /api/search — estado observado 200. */
export async function getApiSearch2({ lang = "es", q = "Bestias" }: { lang?: string; q?: string } = {}): Promise<GetApiSearch2Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "q": String(q) }).toString();
  return request<GetApiSearch2Response>(`/api/search?${qs}`, SHAPE_GetApiSearch2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas12({ lang = "es", perPage = "24", order = "date", page = "1", q = "Bestias" }: { lang?: string; perPage?: string; order?: string; page?: string; q?: string } = {}): Promise<GetApiMangas12Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "per_page": String(perPage), "order": String(order), "page": String(page), "q": String(q) }).toString();
  return request<GetApiMangas12Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas12Response, {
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
export async function getApiMangas13({ genre = "drama", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas13Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas13Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas13Response, {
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
export async function getApiRanking(): Promise<GetApiRankingResponse> {
  return request<GetApiRankingResponse>("/api/ranking", SHAPE_GetApiRankingResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews({ type = "manga", slug = "bestias-que-cruzan-la-linea" }: { type?: string; slug?: string } = {}): Promise<null> {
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
export async function getApiMangas14({ order = "views_today", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas14Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas14Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas14Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas15({ order = "views_week", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas15Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas15Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas15Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas16({ order = "views_month", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas16Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas16Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas16Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas17({ order = "new", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas17Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas17Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas17Response, {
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

/** GET /api/chapters/someone-stop-her-chapter-122-9Ag4 — estado observado 200. */
export async function getChaptersSomeoneStopHerChapter1229Ag4({ chapters = "someone-stop-her-chapter-122-9Ag4" }: { chapters?: string } = {}): Promise<GetChaptersSomeoneStopHerChapter1229Ag4Response> {
  return request<GetChaptersSomeoneStopHerChapter1229Ag4Response>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersSomeoneStopHerChapter1229Ag4Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews2({ type = "chapter", slug = "someone-stop-her-chapter-122-9Ag4" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas18({ genre = "en-drama", perPage = "30", order = "views", lang = "es" }: { genre?: string; perPage?: string; order?: string; lang?: string } = {}): Promise<GetApiMangas18Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "order": String(order), "lang": String(lang) }).toString();
  return request<GetApiMangas18Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas18Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas19({ genre = "en-romance", perPage = "30", order = "views", lang = "es" }: { genre?: string; perPage?: string; order?: string; lang?: string } = {}): Promise<GetApiMangas19Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "order": String(order), "lang": String(lang) }).toString();
  return request<GetApiMangas19Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas19Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas20({ perPage = "30", order = "views", lang = "es" }: { perPage?: string; order?: string; lang?: string } = {}): Promise<GetApiMangas20Response> {
  const qs = new URLSearchParams({ "per_page": String(perPage), "order": String(order), "lang": String(lang) }).toString();
  return request<GetApiMangas20Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas20Response, {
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

/** GET /api/mangas/solicitud-especial-para-recien-casados — estado observado 200. */
export async function getMangasSolicitudEspecialParaRecienCasados({ mangas = "solicitud-especial-para-recien-casados" }: { mangas?: string } = {}): Promise<GetMangasSolicitudEspecialParaRecienCasadosResponse> {
  return request<GetMangasSolicitudEspecialParaRecienCasadosResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasSolicitudEspecialParaRecienCasadosResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/solicitud-especial-para-recien-casados/reactions — estado observado 200. */
export async function getSolicitudEspecialParaRecienCasadosReactions({ mangas = "solicitud-especial-para-recien-casados" }: { mangas?: string } = {}): Promise<GetSolicitudEspecialParaRecienCasadosReactionsResponse> {
  return request<GetSolicitudEspecialParaRecienCasadosReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetSolicitudEspecialParaRecienCasadosReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas25({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas25Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas25Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas25Response, {
    method: "GET",
  });
}

/** GET /api/mangas/solicitud-especial-para-recien-casados/list-stats — estado observado 200. */
export async function getSolicitudEspecialParaRecienCasadosListStats({ mangas = "solicitud-especial-para-recien-casados", solicitudEspecialParaRecienCasados = "list-stats" }: { mangas?: string; solicitudEspecialParaRecienCasados?: string } = {}): Promise<GetSolicitudEspecialParaRecienCasadosListStatsResponse> {
  return request<GetSolicitudEspecialParaRecienCasadosListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(solicitudEspecialParaRecienCasados))}`, SHAPE_GetSolicitudEspecialParaRecienCasadosListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/solicitud-especial-para-recien-casados/read-chapters — estado observado 200. */
export async function getSolicitudEspecialParaRecienCasadosReadChapters({ mangas = "solicitud-especial-para-recien-casados", solicitudEspecialParaRecienCasados = "read-chapters" }: { mangas?: string; solicitudEspecialParaRecienCasados?: string } = {}): Promise<GetSolicitudEspecialParaRecienCasadosReadChaptersResponse> {
  return request<GetSolicitudEspecialParaRecienCasadosReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(solicitudEspecialParaRecienCasados))}`, SHAPE_GetSolicitudEspecialParaRecienCasadosReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/solicitud-especial-para-recien-casados/reviews — estado observado 200. */
export async function getSolicitudEspecialParaRecienCasadosReviews({ mangas = "solicitud-especial-para-recien-casados" }: { mangas?: string } = {}): Promise<GetSolicitudEspecialParaRecienCasadosReviewsResponse> {
  return request<GetSolicitudEspecialParaRecienCasadosReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetSolicitudEspecialParaRecienCasadosReviewsResponse, {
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
export async function postApiViews3({ type = "manga", slug = "solicitud-especial-para-recien-casados" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/solicitud-especial-para-recien-casados-capitulo-1-G4RD — estado observado 200. */
export async function getChaptersSolicitudEspecialParaRecienCasadosCapitulo1G4RD({ chapters = "solicitud-especial-para-recien-casados-capitulo-1-G4RD" }: { chapters?: string } = {}): Promise<GetChaptersSolicitudEspecialParaRecienCasadosCapitulo1G4RDResponse> {
  return request<GetChaptersSolicitudEspecialParaRecienCasadosCapitulo1G4RDResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersSolicitudEspecialParaRecienCasadosCapitulo1G4RDResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews4({ type = "chapter", slug = "solicitud-especial-para-recien-casados-capitulo-1-G4RD" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/solicitud-especial-para-recien-casados-capitulo-1-G4RD/comments — estado observado 200. */
export async function getSolicitudEspecialParaRecienCasadosCapitulo1G4RDComments({ chapters = "solicitud-especial-para-recien-casados-capitulo-1-G4RD" }: { chapters?: string } = {}): Promise<GetSolicitudEspecialParaRecienCasadosCapitulo1G4RDCommentsResponse> {
  return request<GetSolicitudEspecialParaRecienCasadosCapitulo1G4RDCommentsResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}/comments`, SHAPE_GetSolicitudEspecialParaRecienCasadosCapitulo1G4RDCommentsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/solicitud-especial-para-recien-casados — estado observado 200. */
export async function getMangasSolicitudEspecialParaRecienCasados2({ mangas = "solicitud-especial-para-recien-casados" }: { mangas?: string } = {}): Promise<GetMangasSolicitudEspecialParaRecienCasados2Response> {
  return request<GetMangasSolicitudEspecialParaRecienCasados2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasSolicitudEspecialParaRecienCasados2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/solicitud-especial-para-recien-casados/reactions — estado observado 200. */
export async function getSolicitudEspecialParaRecienCasadosReactions2({ mangas = "solicitud-especial-para-recien-casados" }: { mangas?: string } = {}): Promise<GetSolicitudEspecialParaRecienCasadosReactions2Response> {
  return request<GetSolicitudEspecialParaRecienCasadosReactions2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetSolicitudEspecialParaRecienCasadosReactions2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas26({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas26Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas26Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas26Response, {
    method: "GET",
  });
}

/** GET /api/mangas/solicitud-especial-para-recien-casados/list-stats — estado observado 200. */
export async function getSolicitudEspecialParaRecienCasadosListStats2({ mangas = "solicitud-especial-para-recien-casados", solicitudEspecialParaRecienCasados = "list-stats" }: { mangas?: string; solicitudEspecialParaRecienCasados?: string } = {}): Promise<GetSolicitudEspecialParaRecienCasadosListStats2Response> {
  return request<GetSolicitudEspecialParaRecienCasadosListStats2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(solicitudEspecialParaRecienCasados))}`, SHAPE_GetSolicitudEspecialParaRecienCasadosListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/solicitud-especial-para-recien-casados/read-chapters — estado observado 200. */
export async function getSolicitudEspecialParaRecienCasadosReadChapters2({ mangas = "solicitud-especial-para-recien-casados", solicitudEspecialParaRecienCasados = "read-chapters" }: { mangas?: string; solicitudEspecialParaRecienCasados?: string } = {}): Promise<GetSolicitudEspecialParaRecienCasadosReadChapters2Response> {
  return request<GetSolicitudEspecialParaRecienCasadosReadChapters2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(solicitudEspecialParaRecienCasados))}`, SHAPE_GetSolicitudEspecialParaRecienCasadosReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/solicitud-especial-para-recien-casados/reviews — estado observado 200. */
export async function getSolicitudEspecialParaRecienCasadosReviews2({ mangas = "solicitud-especial-para-recien-casados" }: { mangas?: string } = {}): Promise<GetSolicitudEspecialParaRecienCasadosReviews2Response> {
  return request<GetSolicitudEspecialParaRecienCasadosReviews2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetSolicitudEspecialParaRecienCasadosReviews2Response, {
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
export async function postApiViews5({ type = "manga", slug = "solicitud-especial-para-recien-casados" }: { type?: string; slug?: string } = {}): Promise<null> {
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
export async function getApiMangas27({ order = "views_today", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas27Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas27Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas27Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas28({ order = "views_week", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas28Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas28Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas28Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas29({ order = "views_month", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas29Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas29Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas29Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas30({ order = "new", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas30Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas30Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas30Response, {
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
export async function getApiMangas31({ genre = "18", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas31Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas31Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas31Response, {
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
export async function getApiRanking4(): Promise<GetApiRanking4Response> {
  return request<GetApiRanking4Response>("/api/ranking", SHAPE_GetApiRanking4Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews6({ type = "manga", slug = "caida-oscura-18" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/caida-oscura-18-capitulo-1 — estado observado 200. */
export async function getChaptersCaidaOscura18Capitulo({ chapters = "caida-oscura-18-capitulo-1" }: { chapters?: string } = {}): Promise<GetChaptersCaidaOscura18CapituloResponse> {
  return request<GetChaptersCaidaOscura18CapituloResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersCaidaOscura18CapituloResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews7({ type = "chapter", slug = "caida-oscura-18-capitulo-1" }: { type?: string; slug?: string } = {}): Promise<null> {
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
export async function getApiMangas32({ order = "views_today", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas32Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas32Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas32Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas33({ order = "views_week", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas33Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas33Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas33Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas34({ order = "views_month", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas34Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas34Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas34Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas35({ order = "new", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas35Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas35Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas35Response, {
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

/** GET /api/notifications — estado observado 200. */
export async function getApiNotifications2(): Promise<GetApiNotifications2Response> {
  return request<GetApiNotifications2Response>("/api/notifications", SHAPE_GetApiNotifications2Response, {
    method: "GET",
  });
}

/** GET /api/chapters/un-juego-de-roles-para-romper-esta-maldicion-capitulo-8-H45E — estado observado 200. */
export async function getChaptersUnJuegoDeRolesParaRomperEstaMaldicionCapitulo8H45E({ chapters = "un-juego-de-roles-para-romper-esta-maldicion-capitulo-8-H45E" }: { chapters?: string } = {}): Promise<GetChaptersUnJuegoDeRolesParaRomperEstaMaldicionCapitulo8H45EResponse> {
  return request<GetChaptersUnJuegoDeRolesParaRomperEstaMaldicionCapitulo8H45EResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersUnJuegoDeRolesParaRomperEstaMaldicionCapitulo8H45EResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews8({ type = "chapter", slug = "un-juego-de-roles-para-romper-esta-maldicion-capitulo-8-H45E" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas36({ genre = "romance", perPage = "30", order = "views", lang = "es" }: { genre?: string; perPage?: string; order?: string; lang?: string } = {}): Promise<GetApiMangas36Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "order": String(order), "lang": String(lang) }).toString();
  return request<GetApiMangas36Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas36Response, {
    method: "GET",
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
export async function getApiMangas37({ order = "views_today", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas37Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas37Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas37Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas38({ order = "views_week", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas38Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas38Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas38Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas39({ order = "views_month", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas39Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas39Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas39Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas40({ order = "new", perPage = "12", lang = "es" }: { order?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas40Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas40Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas40Response, {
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

/** GET /api/genres — estado observado 200. */
export async function getApiGenres2({ lang = "es" }: { lang?: string } = {}): Promise<GetApiGenres2Response> {
  const qs = new URLSearchParams({ "lang": String(lang) }).toString();
  return request<GetApiGenres2Response>(`/api/genres?${qs}`, SHAPE_GetApiGenres2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas41({ order = "date", perPage = "30", page = "1", lang = "es" }: { order?: string; perPage?: string; page?: string; lang?: string } = {}): Promise<GetApiMangas41Response> {
  const qs = new URLSearchParams({ "order": String(order), "per_page": String(perPage), "page": String(page), "lang": String(lang) }).toString();
  return request<GetApiMangas41Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas41Response, {
    method: "GET",
  });
}

/** GET /api/mangas/cuna-todopoderoso — estado observado 200. */
export async function getMangasCunaTodopoderoso({ mangas = "cuna-todopoderoso" }: { mangas?: string } = {}): Promise<GetMangasCunaTodopoderosoResponse> {
  return request<GetMangasCunaTodopoderosoResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasCunaTodopoderosoResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/cuna-todopoderoso/reactions — estado observado 200. */
export async function getCunaTodopoderosoReactions({ mangas = "cuna-todopoderoso" }: { mangas?: string } = {}): Promise<GetCunaTodopoderosoReactionsResponse> {
  return request<GetCunaTodopoderosoReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetCunaTodopoderosoReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas42({ genre = "guideverse", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas42Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas42Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas42Response, {
    method: "GET",
  });
}

/** GET /api/mangas/cuna-todopoderoso/list-stats — estado observado 200. */
export async function getCunaTodopoderosoListStats({ mangas = "cuna-todopoderoso", cunaTodopoderoso = "list-stats" }: { mangas?: string; cunaTodopoderoso?: string } = {}): Promise<GetCunaTodopoderosoListStatsResponse> {
  return request<GetCunaTodopoderosoListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(cunaTodopoderoso))}`, SHAPE_GetCunaTodopoderosoListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/cuna-todopoderoso/read-chapters — estado observado 200. */
export async function getCunaTodopoderosoReadChapters({ mangas = "cuna-todopoderoso", cunaTodopoderoso = "read-chapters" }: { mangas?: string; cunaTodopoderoso?: string } = {}): Promise<GetCunaTodopoderosoReadChaptersResponse> {
  return request<GetCunaTodopoderosoReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(cunaTodopoderoso))}`, SHAPE_GetCunaTodopoderosoReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/cuna-todopoderoso/reviews — estado observado 200. */
export async function getCunaTodopoderosoReviews({ mangas = "cuna-todopoderoso" }: { mangas?: string } = {}): Promise<GetCunaTodopoderosoReviewsResponse> {
  return request<GetCunaTodopoderosoReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetCunaTodopoderosoReviewsResponse, {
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
export async function postApiViews9({ type = "manga", slug = "cuna-todopoderoso" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/cuna-todopoderoso-capitulo-30-Ozqt — estado observado 200. */
export async function getChaptersCunaTodopoderosoCapitulo30Ozqt({ chapters = "cuna-todopoderoso-capitulo-30-Ozqt" }: { chapters?: string } = {}): Promise<GetChaptersCunaTodopoderosoCapitulo30OzqtResponse> {
  return request<GetChaptersCunaTodopoderosoCapitulo30OzqtResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersCunaTodopoderosoCapitulo30OzqtResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews10({ type = "chapter", slug = "cuna-todopoderoso-capitulo-30-Ozqt" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas/cuna-todopoderoso — estado observado 200. */
export async function getMangasCunaTodopoderoso2({ mangas = "cuna-todopoderoso" }: { mangas?: string } = {}): Promise<GetMangasCunaTodopoderoso2Response> {
  return request<GetMangasCunaTodopoderoso2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasCunaTodopoderoso2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/cuna-todopoderoso/reactions — estado observado 200. */
export async function getCunaTodopoderosoReactions2({ mangas = "cuna-todopoderoso" }: { mangas?: string } = {}): Promise<GetCunaTodopoderosoReactions2Response> {
  return request<GetCunaTodopoderosoReactions2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetCunaTodopoderosoReactions2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas43({ genre = "guideverse", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas43Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas43Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas43Response, {
    method: "GET",
  });
}

/** GET /api/mangas/cuna-todopoderoso/list-stats — estado observado 200. */
export async function getCunaTodopoderosoListStats2({ mangas = "cuna-todopoderoso", cunaTodopoderoso = "list-stats" }: { mangas?: string; cunaTodopoderoso?: string } = {}): Promise<GetCunaTodopoderosoListStats2Response> {
  return request<GetCunaTodopoderosoListStats2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(cunaTodopoderoso))}`, SHAPE_GetCunaTodopoderosoListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/cuna-todopoderoso/read-chapters — estado observado 200. */
export async function getCunaTodopoderosoReadChapters2({ mangas = "cuna-todopoderoso", cunaTodopoderoso = "read-chapters" }: { mangas?: string; cunaTodopoderoso?: string } = {}): Promise<GetCunaTodopoderosoReadChapters2Response> {
  return request<GetCunaTodopoderosoReadChapters2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(cunaTodopoderoso))}`, SHAPE_GetCunaTodopoderosoReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/cuna-todopoderoso/reviews — estado observado 200. */
export async function getCunaTodopoderosoReviews2({ mangas = "cuna-todopoderoso" }: { mangas?: string } = {}): Promise<GetCunaTodopoderosoReviews2Response> {
  return request<GetCunaTodopoderosoReviews2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetCunaTodopoderosoReviews2Response, {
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
export async function postApiViews11({ type = "manga", slug = "cuna-todopoderoso" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest8({ lang = "es", type = "all", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest8Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest8Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest8Response, {
    method: "GET",
  });
}

/** GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion — estado observado 200. */
export async function getMangasUnJuegoDeRolesParaRomperEstaMaldicion({ mangas = "un-juego-de-roles-para-romper-esta-maldicion" }: { mangas?: string } = {}): Promise<GetMangasUnJuegoDeRolesParaRomperEstaMaldicionResponse> {
  return request<GetMangasUnJuegoDeRolesParaRomperEstaMaldicionResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasUnJuegoDeRolesParaRomperEstaMaldicionResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reactions — estado observado 200. */
export async function getUnJuegoDeRolesParaRomperEstaMaldicionReactions({ mangas = "un-juego-de-roles-para-romper-esta-maldicion" }: { mangas?: string } = {}): Promise<GetUnJuegoDeRolesParaRomperEstaMaldicionReactionsResponse> {
  return request<GetUnJuegoDeRolesParaRomperEstaMaldicionReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetUnJuegoDeRolesParaRomperEstaMaldicionReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas44({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas44Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas44Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas44Response, {
    method: "GET",
  });
}

/** GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/list-stats — estado observado 200. */
export async function getUnJuegoDeRolesParaRomperEstaMaldicionListStats({ mangas = "un-juego-de-roles-para-romper-esta-maldicion", unJuegoDeRolesParaRomperEstaMaldicion = "list-stats" }: { mangas?: string; unJuegoDeRolesParaRomperEstaMaldicion?: string } = {}): Promise<GetUnJuegoDeRolesParaRomperEstaMaldicionListStatsResponse> {
  return request<GetUnJuegoDeRolesParaRomperEstaMaldicionListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(unJuegoDeRolesParaRomperEstaMaldicion))}`, SHAPE_GetUnJuegoDeRolesParaRomperEstaMaldicionListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/read-chapters — estado observado 200. */
export async function getUnJuegoDeRolesParaRomperEstaMaldicionReadChapters({ mangas = "un-juego-de-roles-para-romper-esta-maldicion", unJuegoDeRolesParaRomperEstaMaldicion = "read-chapters" }: { mangas?: string; unJuegoDeRolesParaRomperEstaMaldicion?: string } = {}): Promise<GetUnJuegoDeRolesParaRomperEstaMaldicionReadChaptersResponse> {
  return request<GetUnJuegoDeRolesParaRomperEstaMaldicionReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(unJuegoDeRolesParaRomperEstaMaldicion))}`, SHAPE_GetUnJuegoDeRolesParaRomperEstaMaldicionReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reviews — estado observado 200. */
export async function getUnJuegoDeRolesParaRomperEstaMaldicionReviews({ mangas = "un-juego-de-roles-para-romper-esta-maldicion" }: { mangas?: string } = {}): Promise<GetUnJuegoDeRolesParaRomperEstaMaldicionReviewsResponse> {
  return request<GetUnJuegoDeRolesParaRomperEstaMaldicionReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetUnJuegoDeRolesParaRomperEstaMaldicionReviewsResponse, {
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
export async function postApiViews12({ type = "manga", slug = "un-juego-de-roles-para-romper-esta-maldicion" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/un-juego-de-roles-para-romper-esta-maldicion-capitulo-1-nGBM — estado observado 200. */
export async function getChaptersUnJuegoDeRolesParaRomperEstaMaldicionCapitulo1NGBM({ chapters = "un-juego-de-roles-para-romper-esta-maldicion-capitulo-1-nGBM" }: { chapters?: string } = {}): Promise<GetChaptersUnJuegoDeRolesParaRomperEstaMaldicionCapitulo1NGBMResponse> {
  return request<GetChaptersUnJuegoDeRolesParaRomperEstaMaldicionCapitulo1NGBMResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersUnJuegoDeRolesParaRomperEstaMaldicionCapitulo1NGBMResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews13({ type = "chapter", slug = "un-juego-de-roles-para-romper-esta-maldicion-capitulo-1-nGBM" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion — estado observado 200. */
export async function getMangasUnJuegoDeRolesParaRomperEstaMaldicion2({ mangas = "un-juego-de-roles-para-romper-esta-maldicion" }: { mangas?: string } = {}): Promise<GetMangasUnJuegoDeRolesParaRomperEstaMaldicion2Response> {
  return request<GetMangasUnJuegoDeRolesParaRomperEstaMaldicion2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasUnJuegoDeRolesParaRomperEstaMaldicion2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reactions — estado observado 200. */
export async function getUnJuegoDeRolesParaRomperEstaMaldicionReactions2({ mangas = "un-juego-de-roles-para-romper-esta-maldicion" }: { mangas?: string } = {}): Promise<GetUnJuegoDeRolesParaRomperEstaMaldicionReactions2Response> {
  return request<GetUnJuegoDeRolesParaRomperEstaMaldicionReactions2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetUnJuegoDeRolesParaRomperEstaMaldicionReactions2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas45({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas45Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas45Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas45Response, {
    method: "GET",
  });
}

/** GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/list-stats — estado observado 200. */
export async function getUnJuegoDeRolesParaRomperEstaMaldicionListStats2({ mangas = "un-juego-de-roles-para-romper-esta-maldicion", unJuegoDeRolesParaRomperEstaMaldicion = "list-stats" }: { mangas?: string; unJuegoDeRolesParaRomperEstaMaldicion?: string } = {}): Promise<GetUnJuegoDeRolesParaRomperEstaMaldicionListStats2Response> {
  return request<GetUnJuegoDeRolesParaRomperEstaMaldicionListStats2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(unJuegoDeRolesParaRomperEstaMaldicion))}`, SHAPE_GetUnJuegoDeRolesParaRomperEstaMaldicionListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/read-chapters — estado observado 200. */
export async function getUnJuegoDeRolesParaRomperEstaMaldicionReadChapters2({ mangas = "un-juego-de-roles-para-romper-esta-maldicion", unJuegoDeRolesParaRomperEstaMaldicion = "read-chapters" }: { mangas?: string; unJuegoDeRolesParaRomperEstaMaldicion?: string } = {}): Promise<GetUnJuegoDeRolesParaRomperEstaMaldicionReadChapters2Response> {
  return request<GetUnJuegoDeRolesParaRomperEstaMaldicionReadChapters2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(unJuegoDeRolesParaRomperEstaMaldicion))}`, SHAPE_GetUnJuegoDeRolesParaRomperEstaMaldicionReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/un-juego-de-roles-para-romper-esta-maldicion/reviews — estado observado 200. */
export async function getUnJuegoDeRolesParaRomperEstaMaldicionReviews2({ mangas = "un-juego-de-roles-para-romper-esta-maldicion" }: { mangas?: string } = {}): Promise<GetUnJuegoDeRolesParaRomperEstaMaldicionReviews2Response> {
  return request<GetUnJuegoDeRolesParaRomperEstaMaldicionReviews2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetUnJuegoDeRolesParaRomperEstaMaldicionReviews2Response, {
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
export async function postApiViews14({ type = "manga", slug = "un-juego-de-roles-para-romper-esta-maldicion" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest9({ lang = "es", type = "all", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest9Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest9Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest9Response, {
    method: "GET",
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest10({ lang = "es", type = "manhwa", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest10Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest10Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest10Response, {
    method: "GET",
  });
}

/** GET /api/mangas/amor-intrusivo-agregar-a-lista — estado observado 200. */
export async function getMangasAmorIntrusivoAgregarALista({ mangas = "amor-intrusivo-agregar-a-lista" }: { mangas?: string } = {}): Promise<GetMangasAmorIntrusivoAgregarAListaResponse> {
  return request<GetMangasAmorIntrusivoAgregarAListaResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasAmorIntrusivoAgregarAListaResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/amor-intrusivo-agregar-a-lista/reactions — estado observado 200. */
export async function getAmorIntrusivoAgregarAListaReactions({ mangas = "amor-intrusivo-agregar-a-lista" }: { mangas?: string } = {}): Promise<GetAmorIntrusivoAgregarAListaReactionsResponse> {
  return request<GetAmorIntrusivoAgregarAListaReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetAmorIntrusivoAgregarAListaReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas46({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas46Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas46Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas46Response, {
    method: "GET",
  });
}

/** GET /api/mangas/amor-intrusivo-agregar-a-lista/list-stats — estado observado 200. */
export async function getAmorIntrusivoAgregarAListaListStats({ mangas = "amor-intrusivo-agregar-a-lista", amorIntrusivoAgregarALista = "list-stats" }: { mangas?: string; amorIntrusivoAgregarALista?: string } = {}): Promise<GetAmorIntrusivoAgregarAListaListStatsResponse> {
  return request<GetAmorIntrusivoAgregarAListaListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(amorIntrusivoAgregarALista))}`, SHAPE_GetAmorIntrusivoAgregarAListaListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/amor-intrusivo-agregar-a-lista/read-chapters — estado observado 200. */
export async function getAmorIntrusivoAgregarAListaReadChapters({ mangas = "amor-intrusivo-agregar-a-lista", amorIntrusivoAgregarALista = "read-chapters" }: { mangas?: string; amorIntrusivoAgregarALista?: string } = {}): Promise<GetAmorIntrusivoAgregarAListaReadChaptersResponse> {
  return request<GetAmorIntrusivoAgregarAListaReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(amorIntrusivoAgregarALista))}`, SHAPE_GetAmorIntrusivoAgregarAListaReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/amor-intrusivo-agregar-a-lista/reviews — estado observado 200. */
export async function getAmorIntrusivoAgregarAListaReviews({ mangas = "amor-intrusivo-agregar-a-lista" }: { mangas?: string } = {}): Promise<GetAmorIntrusivoAgregarAListaReviewsResponse> {
  return request<GetAmorIntrusivoAgregarAListaReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetAmorIntrusivoAgregarAListaReviewsResponse, {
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
export async function postApiViews15({ type = "manga", slug = "amor-intrusivo-agregar-a-lista" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/amor-intrusivo-capitulo-1 — estado observado 200. */
export async function getChaptersAmorIntrusivoCapitulo({ chapters = "amor-intrusivo-capitulo-1" }: { chapters?: string } = {}): Promise<GetChaptersAmorIntrusivoCapituloResponse> {
  return request<GetChaptersAmorIntrusivoCapituloResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersAmorIntrusivoCapituloResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews16({ type = "chapter", slug = "amor-intrusivo-capitulo-1" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas/amor-intrusivo-agregar-a-lista — estado observado 200. */
export async function getMangasAmorIntrusivoAgregarALista2({ mangas = "amor-intrusivo-agregar-a-lista" }: { mangas?: string } = {}): Promise<GetMangasAmorIntrusivoAgregarALista2Response> {
  return request<GetMangasAmorIntrusivoAgregarALista2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasAmorIntrusivoAgregarALista2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/amor-intrusivo-agregar-a-lista/reactions — estado observado 200. */
export async function getAmorIntrusivoAgregarAListaReactions2({ mangas = "amor-intrusivo-agregar-a-lista" }: { mangas?: string } = {}): Promise<GetAmorIntrusivoAgregarAListaReactions2Response> {
  return request<GetAmorIntrusivoAgregarAListaReactions2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetAmorIntrusivoAgregarAListaReactions2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas47({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas47Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas47Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas47Response, {
    method: "GET",
  });
}

/** GET /api/mangas/amor-intrusivo-agregar-a-lista/list-stats — estado observado 200. */
export async function getAmorIntrusivoAgregarAListaListStats2({ mangas = "amor-intrusivo-agregar-a-lista", amorIntrusivoAgregarALista = "list-stats" }: { mangas?: string; amorIntrusivoAgregarALista?: string } = {}): Promise<GetAmorIntrusivoAgregarAListaListStats2Response> {
  return request<GetAmorIntrusivoAgregarAListaListStats2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(amorIntrusivoAgregarALista))}`, SHAPE_GetAmorIntrusivoAgregarAListaListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/amor-intrusivo-agregar-a-lista/read-chapters — estado observado 200. */
export async function getAmorIntrusivoAgregarAListaReadChapters2({ mangas = "amor-intrusivo-agregar-a-lista", amorIntrusivoAgregarALista = "read-chapters" }: { mangas?: string; amorIntrusivoAgregarALista?: string } = {}): Promise<GetAmorIntrusivoAgregarAListaReadChapters2Response> {
  return request<GetAmorIntrusivoAgregarAListaReadChapters2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(amorIntrusivoAgregarALista))}`, SHAPE_GetAmorIntrusivoAgregarAListaReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/amor-intrusivo-agregar-a-lista/reviews — estado observado 200. */
export async function getAmorIntrusivoAgregarAListaReviews2({ mangas = "amor-intrusivo-agregar-a-lista" }: { mangas?: string } = {}): Promise<GetAmorIntrusivoAgregarAListaReviews2Response> {
  return request<GetAmorIntrusivoAgregarAListaReviews2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetAmorIntrusivoAgregarAListaReviews2Response, {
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
export async function postApiViews17({ type = "manga", slug = "amor-intrusivo-agregar-a-lista" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest11({ lang = "es", type = "manhwa", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest11Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest11Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest11Response, {
    method: "GET",
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest12({ lang = "es", type = "manga", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest12Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest12Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest12Response, {
    method: "GET",
  });
}

/** GET /api/mangas/robando-a-la-novia — estado observado 200. */
export async function getMangasRobandoALaNovia({ mangas = "robando-a-la-novia" }: { mangas?: string } = {}): Promise<GetMangasRobandoALaNoviaResponse> {
  return request<GetMangasRobandoALaNoviaResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasRobandoALaNoviaResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/robando-a-la-novia/reactions — estado observado 200. */
export async function getRobandoALaNoviaReactions({ mangas = "robando-a-la-novia" }: { mangas?: string } = {}): Promise<GetRobandoALaNoviaReactionsResponse> {
  return request<GetRobandoALaNoviaReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetRobandoALaNoviaReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas48({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas48Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas48Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas48Response, {
    method: "GET",
  });
}

/** GET /api/mangas/robando-a-la-novia/list-stats — estado observado 200. */
export async function getRobandoALaNoviaListStats({ mangas = "robando-a-la-novia", robandoALaNovia = "list-stats" }: { mangas?: string; robandoALaNovia?: string } = {}): Promise<GetRobandoALaNoviaListStatsResponse> {
  return request<GetRobandoALaNoviaListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(robandoALaNovia))}`, SHAPE_GetRobandoALaNoviaListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/robando-a-la-novia/read-chapters — estado observado 200. */
export async function getRobandoALaNoviaReadChapters({ mangas = "robando-a-la-novia", robandoALaNovia = "read-chapters" }: { mangas?: string; robandoALaNovia?: string } = {}): Promise<GetRobandoALaNoviaReadChaptersResponse> {
  return request<GetRobandoALaNoviaReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(robandoALaNovia))}`, SHAPE_GetRobandoALaNoviaReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/robando-a-la-novia/reviews — estado observado 200. */
export async function getRobandoALaNoviaReviews({ mangas = "robando-a-la-novia" }: { mangas?: string } = {}): Promise<GetRobandoALaNoviaReviewsResponse> {
  return request<GetRobandoALaNoviaReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetRobandoALaNoviaReviewsResponse, {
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
export async function postApiViews18({ type = "manga", slug = "robando-a-la-novia" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/robando-a-la-novia-chapter-1-wYix — estado observado 200. */
export async function getChaptersRobandoALaNoviaChapter1WYix({ chapters = "robando-a-la-novia-chapter-1-wYix" }: { chapters?: string } = {}): Promise<GetChaptersRobandoALaNoviaChapter1WYixResponse> {
  return request<GetChaptersRobandoALaNoviaChapter1WYixResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersRobandoALaNoviaChapter1WYixResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews19({ type = "chapter", slug = "robando-a-la-novia-chapter-1-wYix" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas/robando-a-la-novia — estado observado 200. */
export async function getMangasRobandoALaNovia2({ mangas = "robando-a-la-novia" }: { mangas?: string } = {}): Promise<GetMangasRobandoALaNovia2Response> {
  return request<GetMangasRobandoALaNovia2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasRobandoALaNovia2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/robando-a-la-novia/reactions — estado observado 200. */
export async function getRobandoALaNoviaReactions2({ mangas = "robando-a-la-novia" }: { mangas?: string } = {}): Promise<GetRobandoALaNoviaReactions2Response> {
  return request<GetRobandoALaNoviaReactions2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetRobandoALaNoviaReactions2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas49({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas49Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas49Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas49Response, {
    method: "GET",
  });
}

/** GET /api/mangas/robando-a-la-novia/list-stats — estado observado 200. */
export async function getRobandoALaNoviaListStats2({ mangas = "robando-a-la-novia", robandoALaNovia = "list-stats" }: { mangas?: string; robandoALaNovia?: string } = {}): Promise<GetRobandoALaNoviaListStats2Response> {
  return request<GetRobandoALaNoviaListStats2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(robandoALaNovia))}`, SHAPE_GetRobandoALaNoviaListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/robando-a-la-novia/read-chapters — estado observado 200. */
export async function getRobandoALaNoviaReadChapters2({ mangas = "robando-a-la-novia", robandoALaNovia = "read-chapters" }: { mangas?: string; robandoALaNovia?: string } = {}): Promise<GetRobandoALaNoviaReadChapters2Response> {
  return request<GetRobandoALaNoviaReadChapters2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(robandoALaNovia))}`, SHAPE_GetRobandoALaNoviaReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/robando-a-la-novia/reviews — estado observado 200. */
export async function getRobandoALaNoviaReviews2({ mangas = "robando-a-la-novia" }: { mangas?: string } = {}): Promise<GetRobandoALaNoviaReviews2Response> {
  return request<GetRobandoALaNoviaReviews2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetRobandoALaNoviaReviews2Response, {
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
export async function postApiViews20({ type = "manga", slug = "robando-a-la-novia" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest13({ lang = "es", type = "manga", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest13Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest13Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest13Response, {
    method: "GET",
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest14({ lang = "es", type = "manhua", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest14Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest14Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest14Response, {
    method: "GET",
  });
}

/** GET /api/mangas/nova — estado observado 200. */
export async function getMangasNova(): Promise<GetMangasNovaResponse> {
  return request<GetMangasNovaResponse>("/api/mangas/nova", SHAPE_GetMangasNovaResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/nova/reactions — estado observado 200. */
export async function getNovaReactions(): Promise<GetNovaReactionsResponse> {
  return request<GetNovaReactionsResponse>("/api/mangas/nova/reactions", SHAPE_GetNovaReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas50({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas50Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas50Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas50Response, {
    method: "GET",
  });
}

/** GET /api/mangas/nova/list-stats — estado observado 200. */
export async function getNovaListStats({ nova = "list-stats" }: { nova?: string } = {}): Promise<GetNovaListStatsResponse> {
  return request<GetNovaListStatsResponse>(`/api/mangas/nova/${encodeURIComponent(String(nova))}`, SHAPE_GetNovaListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/nova/read-chapters — estado observado 200. */
export async function getNovaReadChapters({ nova = "read-chapters" }: { nova?: string } = {}): Promise<GetNovaReadChaptersResponse> {
  return request<GetNovaReadChaptersResponse>(`/api/mangas/nova/${encodeURIComponent(String(nova))}`, SHAPE_GetNovaReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/nova/reviews — estado observado 200. */
export async function getNovaReviews(): Promise<GetNovaReviewsResponse> {
  return request<GetNovaReviewsResponse>("/api/mangas/nova/reviews", SHAPE_GetNovaReviewsResponse, {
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
export async function postApiViews21({ type = "manga", slug = "nova" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/nova-capitulo-1-CNav — estado observado 200. */
export async function getChaptersNovaCapitulo1CNav({ chapters = "nova-capitulo-1-CNav" }: { chapters?: string } = {}): Promise<GetChaptersNovaCapitulo1CNavResponse> {
  return request<GetChaptersNovaCapitulo1CNavResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersNovaCapitulo1CNavResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews22({ type = "chapter", slug = "nova-capitulo-1-CNav" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas/nova — estado observado 200. */
export async function getMangasNova2(): Promise<GetMangasNova2Response> {
  return request<GetMangasNova2Response>("/api/mangas/nova", SHAPE_GetMangasNova2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/nova/reactions — estado observado 200. */
export async function getNovaReactions2(): Promise<GetNovaReactions2Response> {
  return request<GetNovaReactions2Response>("/api/mangas/nova/reactions", SHAPE_GetNovaReactions2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas51({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas51Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas51Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas51Response, {
    method: "GET",
  });
}

/** GET /api/mangas/nova/list-stats — estado observado 200. */
export async function getNovaListStats2({ nova = "list-stats" }: { nova?: string } = {}): Promise<GetNovaListStats2Response> {
  return request<GetNovaListStats2Response>(`/api/mangas/nova/${encodeURIComponent(String(nova))}`, SHAPE_GetNovaListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/nova/read-chapters — estado observado 200. */
export async function getNovaReadChapters2({ nova = "read-chapters" }: { nova?: string } = {}): Promise<GetNovaReadChapters2Response> {
  return request<GetNovaReadChapters2Response>(`/api/mangas/nova/${encodeURIComponent(String(nova))}`, SHAPE_GetNovaReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/nova/reviews — estado observado 200. */
export async function getNovaReviews2(): Promise<GetNovaReviews2Response> {
  return request<GetNovaReviews2Response>("/api/mangas/nova/reviews", SHAPE_GetNovaReviews2Response, {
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
export async function postApiViews23({ type = "manga", slug = "nova" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest15({ lang = "es", type = "manhua", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest15Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest15Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest15Response, {
    method: "GET",
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest16({ lang = "es", type = "novela", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest16Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest16Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest16Response, {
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
export async function getApiMangas52({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas52Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas52Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas52Response, {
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
export async function getApiRanking15(): Promise<GetApiRanking15Response> {
  return request<GetApiRanking15Response>("/api/ranking", SHAPE_GetApiRanking15Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews24({ type = "manga", slug = "hilos-del-destino-novela" }: { type?: string; slug?: string } = {}): Promise<null> {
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
export async function postApiViews25({ type = "chapter", slug = "hilos-del-destino-novela-capitulo-0-m852" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas53({ genre = "romance", perPage = "30", order = "views", lang = "es" }: { genre?: string; perPage?: string; order?: string; lang?: string } = {}): Promise<GetApiMangas53Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "order": String(order), "lang": String(lang) }).toString();
  return request<GetApiMangas53Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas53Response, {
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
export async function getApiMangas54({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas54Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas54Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas54Response, {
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
export async function getApiRanking16(): Promise<GetApiRanking16Response> {
  return request<GetApiRanking16Response>("/api/ranking", SHAPE_GetApiRanking16Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews26({ type = "manga", slug = "hilos-del-destino-novela" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest17({ lang = "es", type = "novela", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest17Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest17Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest17Response, {
    method: "GET",
  });
}

/** GET /api/chapters/latest — estado observado 200. */
export async function getChaptersLatest18({ lang = "es", type = "manhua", page = "1", perPage = "24" }: { lang?: string; type?: string; page?: string; perPage?: string } = {}): Promise<GetChaptersLatest18Response> {
  const qs = new URLSearchParams({ "lang": String(lang), "type": String(type), "page": String(page), "per_page": String(perPage) }).toString();
  return request<GetChaptersLatest18Response>(`/api/chapters/latest?${qs}`, SHAPE_GetChaptersLatest18Response, {
    method: "GET",
  });
}

/** GET /api/genres — estado observado 200. */
export async function getApiGenres3({ lang = "es" }: { lang?: string } = {}): Promise<GetApiGenres3Response> {
  const qs = new URLSearchParams({ "lang": String(lang) }).toString();
  return request<GetApiGenres3Response>(`/api/genres?${qs}`, SHAPE_GetApiGenres3Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas55({ genre = "shonen", order = "views", perPage = "36", page = "1", lang = "es" }: { genre?: string; order?: string; perPage?: string; page?: string; lang?: string } = {}): Promise<GetApiMangas55Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "order": String(order), "per_page": String(perPage), "page": String(page), "lang": String(lang) }).toString();
  return request<GetApiMangas55Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas55Response, {
    method: "GET",
  });
}

/** GET /api/mangas/naruto — estado observado 200. */
export async function getMangasNaruto(): Promise<GetMangasNarutoResponse> {
  return request<GetMangasNarutoResponse>("/api/mangas/naruto", SHAPE_GetMangasNarutoResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/naruto/reactions — estado observado 200. */
export async function getNarutoReactions(): Promise<GetNarutoReactionsResponse> {
  return request<GetNarutoReactionsResponse>("/api/mangas/naruto/reactions", SHAPE_GetNarutoReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas56({ genre = "drama", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas56Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas56Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas56Response, {
    method: "GET",
  });
}

/** GET /api/mangas/naruto/list-stats — estado observado 200. */
export async function getNarutoListStats({ naruto = "list-stats" }: { naruto?: string } = {}): Promise<GetNarutoListStatsResponse> {
  return request<GetNarutoListStatsResponse>(`/api/mangas/naruto/${encodeURIComponent(String(naruto))}`, SHAPE_GetNarutoListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/naruto/read-chapters — estado observado 200. */
export async function getNarutoReadChapters({ naruto = "read-chapters" }: { naruto?: string } = {}): Promise<GetNarutoReadChaptersResponse> {
  return request<GetNarutoReadChaptersResponse>(`/api/mangas/naruto/${encodeURIComponent(String(naruto))}`, SHAPE_GetNarutoReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/naruto/reviews — estado observado 200. */
export async function getNarutoReviews(): Promise<GetNarutoReviewsResponse> {
  return request<GetNarutoReviewsResponse>("/api/mangas/naruto/reviews", SHAPE_GetNarutoReviewsResponse, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking17(): Promise<GetApiRanking17Response> {
  return request<GetApiRanking17Response>("/api/ranking", SHAPE_GetApiRanking17Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews27({ type = "manga", slug = "naruto" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/naruto-capitulo-99991-dyfu — estado observado 200. */
export async function getChaptersNarutoCapitulo99991Dyfu({ chapters = "naruto-capitulo-99991-dyfu" }: { chapters?: string } = {}): Promise<GetChaptersNarutoCapitulo99991DyfuResponse> {
  return request<GetChaptersNarutoCapitulo99991DyfuResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersNarutoCapitulo99991DyfuResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews28({ type = "chapter", slug = "naruto-capitulo-99991-dyfu" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas57({ genre = "drama", perPage = "30", order = "views", lang = "es" }: { genre?: string; perPage?: string; order?: string; lang?: string } = {}): Promise<GetApiMangas57Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "order": String(order), "lang": String(lang) }).toString();
  return request<GetApiMangas57Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas57Response, {
    method: "GET",
  });
}

/** GET /api/mangas/naruto — estado observado 200. */
export async function getMangasNaruto2(): Promise<GetMangasNaruto2Response> {
  return request<GetMangasNaruto2Response>("/api/mangas/naruto", SHAPE_GetMangasNaruto2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/naruto/reactions — estado observado 200. */
export async function getNarutoReactions2(): Promise<GetNarutoReactions2Response> {
  return request<GetNarutoReactions2Response>("/api/mangas/naruto/reactions", SHAPE_GetNarutoReactions2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas58({ genre = "drama", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas58Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas58Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas58Response, {
    method: "GET",
  });
}

/** GET /api/mangas/naruto/list-stats — estado observado 200. */
export async function getNarutoListStats2({ naruto = "list-stats" }: { naruto?: string } = {}): Promise<GetNarutoListStats2Response> {
  return request<GetNarutoListStats2Response>(`/api/mangas/naruto/${encodeURIComponent(String(naruto))}`, SHAPE_GetNarutoListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/naruto/read-chapters — estado observado 200. */
export async function getNarutoReadChapters2({ naruto = "read-chapters" }: { naruto?: string } = {}): Promise<GetNarutoReadChapters2Response> {
  return request<GetNarutoReadChapters2Response>(`/api/mangas/naruto/${encodeURIComponent(String(naruto))}`, SHAPE_GetNarutoReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/naruto/reviews — estado observado 200. */
export async function getNarutoReviews2(): Promise<GetNarutoReviews2Response> {
  return request<GetNarutoReviews2Response>("/api/mangas/naruto/reviews", SHAPE_GetNarutoReviews2Response, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking18(): Promise<GetApiRanking18Response> {
  return request<GetApiRanking18Response>("/api/ranking", SHAPE_GetApiRanking18Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews29({ type = "manga", slug = "naruto" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas59({ genre = "shonen", order = "views", perPage = "36", page = "1", lang = "es" }: { genre?: string; order?: string; perPage?: string; page?: string; lang?: string } = {}): Promise<GetApiMangas59Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "order": String(order), "per_page": String(perPage), "page": String(page), "lang": String(lang) }).toString();
  return request<GetApiMangas59Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas59Response, {
    method: "GET",
  });
}

/** GET /api/genres — estado observado 200. */
export async function getApiGenres4({ lang = "es" }: { lang?: string } = {}): Promise<GetApiGenres4Response> {
  const qs = new URLSearchParams({ "lang": String(lang) }).toString();
  return request<GetApiGenres4Response>(`/api/genres?${qs}`, SHAPE_GetApiGenres4Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas60({ genre = "seinen", order = "views", perPage = "36", page = "1", lang = "es" }: { genre?: string; order?: string; perPage?: string; page?: string; lang?: string } = {}): Promise<GetApiMangas60Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "order": String(order), "per_page": String(perPage), "page": String(page), "lang": String(lang) }).toString();
  return request<GetApiMangas60Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas60Response, {
    method: "GET",
  });
}

/** GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga — estado observado 200. */
export async function getMangasRealmenteMeEstasDiciendoQueLoHaga({ mangas = "realmente-me-estas-diciendo-que-lo-haga" }: { mangas?: string } = {}): Promise<GetMangasRealmenteMeEstasDiciendoQueLoHagaResponse> {
  return request<GetMangasRealmenteMeEstasDiciendoQueLoHagaResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasRealmenteMeEstasDiciendoQueLoHagaResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga/reactions — estado observado 200. */
export async function getRealmenteMeEstasDiciendoQueLoHagaReactions({ mangas = "realmente-me-estas-diciendo-que-lo-haga" }: { mangas?: string } = {}): Promise<GetRealmenteMeEstasDiciendoQueLoHagaReactionsResponse> {
  return request<GetRealmenteMeEstasDiciendoQueLoHagaReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetRealmenteMeEstasDiciendoQueLoHagaReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas61({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas61Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas61Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas61Response, {
    method: "GET",
  });
}

/** GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga/list-stats — estado observado 200. */
export async function getRealmenteMeEstasDiciendoQueLoHagaListStats({ mangas = "realmente-me-estas-diciendo-que-lo-haga", realmenteMeEstasDiciendoQueLoHaga = "list-stats" }: { mangas?: string; realmenteMeEstasDiciendoQueLoHaga?: string } = {}): Promise<GetRealmenteMeEstasDiciendoQueLoHagaListStatsResponse> {
  return request<GetRealmenteMeEstasDiciendoQueLoHagaListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(realmenteMeEstasDiciendoQueLoHaga))}`, SHAPE_GetRealmenteMeEstasDiciendoQueLoHagaListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga/read-chapters — estado observado 200. */
export async function getRealmenteMeEstasDiciendoQueLoHagaReadChapters({ mangas = "realmente-me-estas-diciendo-que-lo-haga", realmenteMeEstasDiciendoQueLoHaga = "read-chapters" }: { mangas?: string; realmenteMeEstasDiciendoQueLoHaga?: string } = {}): Promise<GetRealmenteMeEstasDiciendoQueLoHagaReadChaptersResponse> {
  return request<GetRealmenteMeEstasDiciendoQueLoHagaReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(realmenteMeEstasDiciendoQueLoHaga))}`, SHAPE_GetRealmenteMeEstasDiciendoQueLoHagaReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/realmente-me-estas-diciendo-que-lo-haga/reviews — estado observado 200. */
export async function getRealmenteMeEstasDiciendoQueLoHagaReviews({ mangas = "realmente-me-estas-diciendo-que-lo-haga" }: { mangas?: string } = {}): Promise<GetRealmenteMeEstasDiciendoQueLoHagaReviewsResponse> {
  return request<GetRealmenteMeEstasDiciendoQueLoHagaReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetRealmenteMeEstasDiciendoQueLoHagaReviewsResponse, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking19(): Promise<GetApiRanking19Response> {
  return request<GetApiRanking19Response>("/api/ranking", SHAPE_GetApiRanking19Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews30({ type = "manga", slug = "realmente-me-estas-diciendo-que-lo-haga" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas62({ genre = "seinen", order = "views", perPage = "36", page = "1", lang = "es" }: { genre?: string; order?: string; perPage?: string; page?: string; lang?: string } = {}): Promise<GetApiMangas62Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "order": String(order), "per_page": String(perPage), "page": String(page), "lang": String(lang) }).toString();
  return request<GetApiMangas62Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas62Response, {
    method: "GET",
  });
}

/** GET /api/mangas/mi-esposa-es-una-chica-magica — estado observado 200. */
export async function getMangasMiEsposaEsUnaChicaMagica({ mangas = "mi-esposa-es-una-chica-magica" }: { mangas?: string } = {}): Promise<GetMangasMiEsposaEsUnaChicaMagicaResponse> {
  return request<GetMangasMiEsposaEsUnaChicaMagicaResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasMiEsposaEsUnaChicaMagicaResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/mi-esposa-es-una-chica-magica/reactions — estado observado 200. */
export async function getMiEsposaEsUnaChicaMagicaReactions({ mangas = "mi-esposa-es-una-chica-magica" }: { mangas?: string } = {}): Promise<GetMiEsposaEsUnaChicaMagicaReactionsResponse> {
  return request<GetMiEsposaEsUnaChicaMagicaReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetMiEsposaEsUnaChicaMagicaReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas63({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas63Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas63Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas63Response, {
    method: "GET",
  });
}

/** GET /api/mangas/mi-esposa-es-una-chica-magica/list-stats — estado observado 200. */
export async function getMiEsposaEsUnaChicaMagicaListStats({ mangas = "mi-esposa-es-una-chica-magica", miEsposaEsUnaChicaMagica = "list-stats" }: { mangas?: string; miEsposaEsUnaChicaMagica?: string } = {}): Promise<GetMiEsposaEsUnaChicaMagicaListStatsResponse> {
  return request<GetMiEsposaEsUnaChicaMagicaListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(miEsposaEsUnaChicaMagica))}`, SHAPE_GetMiEsposaEsUnaChicaMagicaListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/mi-esposa-es-una-chica-magica/read-chapters — estado observado 200. */
export async function getMiEsposaEsUnaChicaMagicaReadChapters({ mangas = "mi-esposa-es-una-chica-magica", miEsposaEsUnaChicaMagica = "read-chapters" }: { mangas?: string; miEsposaEsUnaChicaMagica?: string } = {}): Promise<GetMiEsposaEsUnaChicaMagicaReadChaptersResponse> {
  return request<GetMiEsposaEsUnaChicaMagicaReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(miEsposaEsUnaChicaMagica))}`, SHAPE_GetMiEsposaEsUnaChicaMagicaReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/mi-esposa-es-una-chica-magica/reviews — estado observado 200. */
export async function getMiEsposaEsUnaChicaMagicaReviews({ mangas = "mi-esposa-es-una-chica-magica" }: { mangas?: string } = {}): Promise<GetMiEsposaEsUnaChicaMagicaReviewsResponse> {
  return request<GetMiEsposaEsUnaChicaMagicaReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetMiEsposaEsUnaChicaMagicaReviewsResponse, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking20(): Promise<GetApiRanking20Response> {
  return request<GetApiRanking20Response>("/api/ranking", SHAPE_GetApiRanking20Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews31({ type = "manga", slug = "mi-esposa-es-una-chica-magica" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/chapters/mi-esposa-es-una-chica-magica-capitulo-0 — estado observado 200. */
export async function getChaptersMiEsposaEsUnaChicaMagicaCapitulo({ chapters = "mi-esposa-es-una-chica-magica-capitulo-0" }: { chapters?: string } = {}): Promise<GetChaptersMiEsposaEsUnaChicaMagicaCapituloResponse> {
  return request<GetChaptersMiEsposaEsUnaChicaMagicaCapituloResponse>(`/api/chapters/${encodeURIComponent(String(chapters))}`, SHAPE_GetChaptersMiEsposaEsUnaChicaMagicaCapituloResponse, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews32({ type = "chapter", slug = "mi-esposa-es-una-chica-magica-capitulo-0" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** POST /api/chapter-reports/public — estado observado 200. */
export async function postChapterReportsPublic({ api = "chapter-reports", chapterSlug = "mi-esposa-es-una-chica-magica-capitulo-0", type = "images", auto = true }: { api?: string; chapterSlug?: string; type?: string; auto?: boolean } = {}): Promise<PostChapterReportsPublicResponse> {
  return request<PostChapterReportsPublicResponse>(`/api/${encodeURIComponent(String(api))}/public`, SHAPE_PostChapterReportsPublicResponse, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "chapter_slug": chapterSlug, "type": type, "auto": auto }),
  });
}

/** GET /api/mangas/mi-esposa-es-una-chica-magica — estado observado 200. */
export async function getMangasMiEsposaEsUnaChicaMagica2({ mangas = "mi-esposa-es-una-chica-magica" }: { mangas?: string } = {}): Promise<GetMangasMiEsposaEsUnaChicaMagica2Response> {
  return request<GetMangasMiEsposaEsUnaChicaMagica2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasMiEsposaEsUnaChicaMagica2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/mi-esposa-es-una-chica-magica/reactions — estado observado 200. */
export async function getMiEsposaEsUnaChicaMagicaReactions2({ mangas = "mi-esposa-es-una-chica-magica" }: { mangas?: string } = {}): Promise<GetMiEsposaEsUnaChicaMagicaReactions2Response> {
  return request<GetMiEsposaEsUnaChicaMagicaReactions2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetMiEsposaEsUnaChicaMagicaReactions2Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas64({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas64Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas64Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas64Response, {
    method: "GET",
  });
}

/** GET /api/mangas/mi-esposa-es-una-chica-magica/list-stats — estado observado 200. */
export async function getMiEsposaEsUnaChicaMagicaListStats2({ mangas = "mi-esposa-es-una-chica-magica", miEsposaEsUnaChicaMagica = "list-stats" }: { mangas?: string; miEsposaEsUnaChicaMagica?: string } = {}): Promise<GetMiEsposaEsUnaChicaMagicaListStats2Response> {
  return request<GetMiEsposaEsUnaChicaMagicaListStats2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(miEsposaEsUnaChicaMagica))}`, SHAPE_GetMiEsposaEsUnaChicaMagicaListStats2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/mi-esposa-es-una-chica-magica/read-chapters — estado observado 200. */
export async function getMiEsposaEsUnaChicaMagicaReadChapters2({ mangas = "mi-esposa-es-una-chica-magica", miEsposaEsUnaChicaMagica = "read-chapters" }: { mangas?: string; miEsposaEsUnaChicaMagica?: string } = {}): Promise<GetMiEsposaEsUnaChicaMagicaReadChapters2Response> {
  return request<GetMiEsposaEsUnaChicaMagicaReadChapters2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(miEsposaEsUnaChicaMagica))}`, SHAPE_GetMiEsposaEsUnaChicaMagicaReadChapters2Response, {
    method: "GET",
  });
}

/** GET /api/mangas/mi-esposa-es-una-chica-magica/reviews — estado observado 200. */
export async function getMiEsposaEsUnaChicaMagicaReviews2({ mangas = "mi-esposa-es-una-chica-magica" }: { mangas?: string } = {}): Promise<GetMiEsposaEsUnaChicaMagicaReviews2Response> {
  return request<GetMiEsposaEsUnaChicaMagicaReviews2Response>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetMiEsposaEsUnaChicaMagicaReviews2Response, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking21(): Promise<GetApiRanking21Response> {
  return request<GetApiRanking21Response>("/api/ranking", SHAPE_GetApiRanking21Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews33({ type = "manga", slug = "mi-esposa-es-una-chica-magica" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas65({ genre = "seinen", order = "views", perPage = "36", page = "1", lang = "es" }: { genre?: string; order?: string; perPage?: string; page?: string; lang?: string } = {}): Promise<GetApiMangas65Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "order": String(order), "per_page": String(perPage), "page": String(page), "lang": String(lang) }).toString();
  return request<GetApiMangas65Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas65Response, {
    method: "GET",
  });
}

/** GET /api/genres — estado observado 200. */
export async function getApiGenres5({ lang = "es" }: { lang?: string } = {}): Promise<GetApiGenres5Response> {
  const qs = new URLSearchParams({ "lang": String(lang) }).toString();
  return request<GetApiGenres5Response>(`/api/genres?${qs}`, SHAPE_GetApiGenres5Response, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas66({ genre = "josei", order = "views", perPage = "36", page = "1", lang = "es" }: { genre?: string; order?: string; perPage?: string; page?: string; lang?: string } = {}): Promise<GetApiMangas66Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "order": String(order), "per_page": String(perPage), "page": String(page), "lang": String(lang) }).toString();
  return request<GetApiMangas66Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas66Response, {
    method: "GET",
  });
}

/** GET /api/mangas/complejo-de-amigos-de-la-infancia — estado observado 200. */
export async function getMangasComplejoDeAmigosDeLaInfancia({ mangas = "complejo-de-amigos-de-la-infancia" }: { mangas?: string } = {}): Promise<GetMangasComplejoDeAmigosDeLaInfanciaResponse> {
  return request<GetMangasComplejoDeAmigosDeLaInfanciaResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}`, SHAPE_GetMangasComplejoDeAmigosDeLaInfanciaResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/complejo-de-amigos-de-la-infancia/reactions — estado observado 200. */
export async function getComplejoDeAmigosDeLaInfanciaReactions({ mangas = "complejo-de-amigos-de-la-infancia" }: { mangas?: string } = {}): Promise<GetComplejoDeAmigosDeLaInfanciaReactionsResponse> {
  return request<GetComplejoDeAmigosDeLaInfanciaReactionsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reactions`, SHAPE_GetComplejoDeAmigosDeLaInfanciaReactionsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas — estado observado 200. */
export async function getApiMangas67({ genre = "romance", perPage = "14", lang = "es" }: { genre?: string; perPage?: string; lang?: string } = {}): Promise<GetApiMangas67Response> {
  const qs = new URLSearchParams({ "genre": String(genre), "per_page": String(perPage), "lang": String(lang) }).toString();
  return request<GetApiMangas67Response>(`/api/mangas?${qs}`, SHAPE_GetApiMangas67Response, {
    method: "GET",
  });
}

/** GET /api/mangas/complejo-de-amigos-de-la-infancia/list-stats — estado observado 200. */
export async function getComplejoDeAmigosDeLaInfanciaListStats({ mangas = "complejo-de-amigos-de-la-infancia", complejoDeAmigosDeLaInfancia = "list-stats" }: { mangas?: string; complejoDeAmigosDeLaInfancia?: string } = {}): Promise<GetComplejoDeAmigosDeLaInfanciaListStatsResponse> {
  return request<GetComplejoDeAmigosDeLaInfanciaListStatsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(complejoDeAmigosDeLaInfancia))}`, SHAPE_GetComplejoDeAmigosDeLaInfanciaListStatsResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/complejo-de-amigos-de-la-infancia/read-chapters — estado observado 200. */
export async function getComplejoDeAmigosDeLaInfanciaReadChapters({ mangas = "complejo-de-amigos-de-la-infancia", complejoDeAmigosDeLaInfancia = "read-chapters" }: { mangas?: string; complejoDeAmigosDeLaInfancia?: string } = {}): Promise<GetComplejoDeAmigosDeLaInfanciaReadChaptersResponse> {
  return request<GetComplejoDeAmigosDeLaInfanciaReadChaptersResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/${encodeURIComponent(String(complejoDeAmigosDeLaInfancia))}`, SHAPE_GetComplejoDeAmigosDeLaInfanciaReadChaptersResponse, {
    method: "GET",
  });
}

/** GET /api/mangas/complejo-de-amigos-de-la-infancia/reviews — estado observado 200. */
export async function getComplejoDeAmigosDeLaInfanciaReviews({ mangas = "complejo-de-amigos-de-la-infancia" }: { mangas?: string } = {}): Promise<GetComplejoDeAmigosDeLaInfanciaReviewsResponse> {
  return request<GetComplejoDeAmigosDeLaInfanciaReviewsResponse>(`/api/mangas/${encodeURIComponent(String(mangas))}/reviews`, SHAPE_GetComplejoDeAmigosDeLaInfanciaReviewsResponse, {
    method: "GET",
  });
}

/** GET /api/ranking — estado observado 200. */
export async function getApiRanking22(): Promise<GetApiRanking22Response> {
  return request<GetApiRanking22Response>("/api/ranking", SHAPE_GetApiRanking22Response, {
    method: "GET",
  });
}

/** POST /api/views — estado observado 204. */
export async function postApiViews34({ type = "manga", slug = "complejo-de-amigos-de-la-infancia" }: { type?: string; slug?: string } = {}): Promise<null> {
  return request<null>("/api/views", null, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    } satisfies Record<string, string>,
    body: JSON.stringify({ "type": type, "slug": slug }),
  });
}
````
