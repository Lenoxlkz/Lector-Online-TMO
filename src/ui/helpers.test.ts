import test from "node:test";
import assert from "node:assert/strict";
import {
  buildShortKinoKey,
  compactAzItems,
  compactGroupDetail,
  compactMangaDetail,
  computeCatalogWindow,
  filterLatestByType,
  formatCreditLine,
  mergeCatalogItems,
  resolveEffectiveReaderMode,
  resolveHasNextPage,
} from "./helpers";
import { isValidPublicHttpsUrl } from "../api/tmoClient";

test("resolveEffectiveReaderMode: respeta novela, sesión y modo automático", () => {
  assert.equal(
    resolveEffectiveReaderMode({
      isNovel: true,
      sessionMode: "paged",
      configuredMode: "paged",
      apiReaderType: "manga",
    }),
    "strip",
  );
  assert.equal(
    resolveEffectiveReaderMode({
      isNovel: false,
      sessionMode: "paged",
      configuredMode: "strip",
      apiReaderType: "webtoon",
    }),
    "paged",
  );
  assert.equal(
    resolveEffectiveReaderMode({
      isNovel: false,
      configuredMode: "auto",
      apiReaderType: "manga",
    }),
    "paged",
  );
  assert.equal(
    resolveEffectiveReaderMode({
      isNovel: false,
      configuredMode: "auto",
      apiReaderType: "webtoon",
    }),
    "strip",
  );
});

test("isValidPublicHttpsUrl: acepta HTTPS público y rechaza URLs inseguras o locales", () => {
  assert.equal(
    isValidPublicHttpsUrl("https://lectortmo.online/downloads/ch1.cbz"),
    "https://lectortmo.online/downloads/ch1.cbz",
  );
  assert.equal(isValidPublicHttpsUrl("http://lectortmo.online/ch1.cbz"), undefined);
  assert.equal(isValidPublicHttpsUrl("https://localhost/test"), undefined);
  assert.equal(isValidPublicHttpsUrl("https://lectortmo.online/espacio aquí"), undefined);
  assert.equal(isValidPublicHttpsUrl(null), undefined);
});

test("compactGroupDetail y compactMangaDetail acotan tamaño y filtran +18", () => {
  const g = compactGroupDetail(
    {
      slug: "scan-test",
      name: "Scan Test",
      description: "x".repeat(900),
      leader_id: 1,
      member_count: 10,
      chapters_count: 55,
      projects: [
        { slug: "safe", lang: "es", title: "Safe", cover: null, type: "Manga", total_chapters: 5, adult: false },
        { slug: "adult-one", lang: "es", title: "18+", cover: null, type: "Manga", total_chapters: 5, adult: true },
      ],
    },
    false,
  );
  assert.equal(g.description?.length, 480);
  assert.equal(g.projects?.length, 1);
  assert.equal(g.projects?.[0].slug, "safe");

  const det = compactMangaDetail({
    slug: "test",
    title: "Test",
    lang: "es",
    synopsis: null,
    type: "Manga",
    total_chapters: 1,
    last_updated: "2026-12-01",
    adult: false,
    genres: [],
    available_langs: [],
    chapters: [{ number: "1", chapter_type: "chapter", slug: "c1", title: null, lang: "es", published_at: "" }],
  });
  assert.equal(det.synopsis, null);
  assert.equal(det.chapters[0].title, null);
  assert.equal(compactAzItems(Array.from({ length: 120 }, (_, i) => ({ slug: `s${i}`, title: `T${i}` }))).length, 80);
  assert.equal(formatCreditLine("Redice", "Redice"), "Redice");
  assert.equal(formatCreditLine("Redice", "KiraTL"), "Redice · KiraTL");
  assert.equal(formatCreditLine(null, null), null);
});

test("filterLatestByType y buildShortKinoKey filtran novelas y generan claves únicas válidas", () => {
  const mixed = [
    { slug: "solo-leveling-arise", title: "Solo", cover: null, type: "Manhwa", chapter: "180", chapter_slug: "c1", published_at: "hoy", adult: false, total_chapters: 180 },
    { slug: "doctora-divina-hija-de-la-primera-esposa-novela", title: "Doctora", cover: null, type: "Novela", chapter: "1", chapter_slug: "c2", published_at: "hoy", adult: false, total_chapters: 10 },
    { slug: "era-de-los-adeptos-novela", title: "Adeptos", cover: null, type: "", chapter: "4", chapter_slug: "c3", published_at: "hoy", adult: false, total_chapters: 20 },
    { slug: "novela-prohibida-novela", title: "+18", cover: null, type: "Novela", chapter: "1", chapter_slug: "c4", published_at: "hoy", adult: true, total_chapters: 5 },
  ];

  const novelasSafe = filterLatestByType(mixed, "novela", false);
  assert.equal(novelasSafe.length, 2);
  assert.deepEqual(
    novelasSafe.map((i) => i.slug),
    ["doctora-divina-hija-de-la-primera-esposa-novela", "era-de-los-adeptos-novela"],
  );

  const manhwas = filterLatestByType(mixed, "manhwa", false);
  assert.equal(manhwas.length, 1);
  assert.equal(manhwas[0].slug, "solo-leveling-arise");

  const k1 = buildShortKinoKey("rd_sc", "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-1-7bEB", 0);
  const k2 = buildShortKinoKey("rd_sc", "doctora-divina-hija-de-la-primera-esposa-novela-capitulo-2-TwKS", 0);
  assert.ok(k1.length <= 64);
  assert.ok(/^[A-Za-z0-9._~-]{1,128}$/.test(k1));
  assert.notEqual(k1, k2);
});

test("mergeCatalogItems, computeCatalogWindow y resolveHasNextPage paginan sin duplicados ni cortes prematuros", () => {
  const makeItems = (start: number, count: number) =>
    Array.from({ length: count }, (_, idx) => ({
      slug: `manga-${start + idx}`,
      lang: "es",
      title: `Manga ${start + idx}`,
      cover: null,
      type: "Manga",
      total_chapters: 10,
      adult: false,
    }));

  const p1 = mergeCatalogItems([], makeItems(1, 12), false);
  assert.equal(p1.items.length, 12);

  // Solapamiento entre páginas en tendencias: deduplica sin repetir claves
  const p2 = mergeCatalogItems(p1.items, [...makeItems(11, 2), ...makeItems(13, 10)], true);
  assert.equal(p2.items.length, 22);
  assert.equal(p2.addedCount, 10);
  assert.equal(p2.firstAddedSlug, "manga-13");

  // Acumula más allá de 24 y hasta 60+ sin perder ítems y respetando la ventana
  let acc = makeItems(1, 60);
  const p6 = mergeCatalogItems(acc, makeItems(61, 12), true, 120);
  assert.equal(p6.items.length, 72);
  assert.equal(p6.trimmedFrontCount, 0);

  const win1 = computeCatalogWindow(p6.items.length, 0, 60);
  assert.deepEqual(win1, { start: 0, end: 60, hasPrev: false, hasNextWindow: true });

  const win2 = computeCatalogWindow(p6.items.length, 12, 60);
  assert.deepEqual(win2, { start: 12, end: 72, hasPrev: true, hasNextWindow: false });

  assert.equal(resolveHasNextPage({ meta: { current_page: 4, last_page: 9 } }, 4), true);
  assert.equal(resolveHasNextPage({ meta: { current_page: 9, last_page: 9 } }, 9), false);
  assert.equal(resolveHasNextPage({ links: { next: "https://lectortmo.online/api/mangas?page=5" } }, 4), true);
  assert.equal(resolveHasNextPage({ links: { next: null } }, 4), false);
});

