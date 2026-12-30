// ============================================================
//  NIEMIECKIE STRONY DLA GOOGLE (/de/)
//  Przełącznik języka (jezyki.js) tłumaczy sklep dopiero w przeglądarce,
//  więc Google widzi tylko angielski. Ten plik robi z gotowej angielskiej
//  strony osobną stronę po niemiecku (np. /de/toys/snuffle-mat/), z tym
//  samym słownikiem jezyki/de.json, i dopisuje Google, która strona jest
//  w jakim języku (hreflang). Używa go seo/zbuduj.js.
// ============================================================
const fs = require("fs");
const path = require("path");

const KOD = "de";
const SLOWNIK = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "jezyki", `${KOD}.json`), "utf8"));

// Te same zasady co w jezyki.js: liczby i ceny zamieniamy na {0}, {1}…
const LICZBY = /€\s?\d+(?:[.,]\d+)*|\d+(?:[.,]\d+)*\s?€|\d+(?:[.,]\d+)*/g;
const LITERA = /\p{L}/u;
const ATRYBUTY = ["placeholder", "aria-label", "alt", "title"];
// Czego nie tłumaczymy (jak POMIN w jezyki.js)
const POMIN_KLASY = ["logo", "shop-name", "notranslate", "lang"];
const PUSTE = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);

const odkoduj = (s) =>
  s.replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, e) => ({ amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", nbsp: "\u00a0" })[e]);
const zakoduj = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const zakodujAtr = (s) => zakoduj(s).replace(/"/g, "&quot;");

function przetlumacz(en) {
  if (!LITERA.test(en)) return en;
  const liczby = [];
  const klucz = en.replace(/\s+/g, " ").trim().replace(LICZBY, (m) => (liczby.push(m), `{${liczby.length - 1}}`));
  const t = SLOWNIK[klucz];
  if (t == null) return en;
  const poczatek = en.match(/^\s*/)[0], koniec = en.match(/\s*$/)[0];
  return poczatek + t.replace(/\{(\d+)\}/g, (_, i) => liczby[i] ?? "") + koniec;
}

const atrybut = (znacznik, nazwa) => {
  const m = znacznik.match(new RegExp(`\\s${nazwa}="([^"]*)"`, "i"));
  return m ? m[1] : null;
};

// Tłumaczy treść <body> i podpisy (alt, aria-label…), pomija skrypty i nazwę sklepu
function przetlumaczTresc(html) {
  const czesci = html.split(/(<!--[\s\S]*?-->|<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<[^>]+>)/i);
  const stos = []; // { tag, pomin }
  const pominiete = () => stos.length > 0 && stos[stos.length - 1].pomin;
  return czesci
    .map((c) => {
      if (!c) return c;
      if (c.startsWith("<!--") || /^<(script|style)\b/i.test(c)) return c;
      if (c.startsWith("</")) {
        const tag = c.slice(2).replace(/[\s>].*$/s, "").toLowerCase();
        const i = stos.map((s) => s.tag).lastIndexOf(tag);
        if (i >= 0) stos.length = i;
        return c;
      }
      if (c.startsWith("<")) {
        if (/^<[!?]/.test(c)) return c;
        const tag = c.slice(1).replace(/[\s/>].*$/s, "").toLowerCase();
        const klasy = (atrybut(c, "class") || "").split(/\s+/);
        const pomin =
          pominiete() ||
          POMIN_KLASY.some((k) => klasy.includes(k)) ||
          atrybut(c, "data-sklep") != null ||
          atrybut(c, "translate") === "no";
        let wynik = c;
        if (!pomin) {
          for (const a of ATRYBUTY) {
            const v = atrybut(wynik, a);
            if (v == null) continue;
            const nowy = przetlumacz(odkoduj(v));
            if (nowy !== odkoduj(v)) wynik = wynik.replace(`${a}="${v}"`, `${a}="${zakodujAtr(nowy)}"`);
          }
        }
        if (!PUSTE.has(tag) && !c.endsWith("/>")) stos.push({ tag, pomin });
        return wynik;
      }
      if (pominiete() || !stos.some((s) => s.tag === "body")) return c;
      const en = odkoduj(c);
      const nowy = przetlumacz(en);
      return nowy === en ? c : zakoduj(nowy);
    })
    .join("");
}

const naDe = (adres) => adres.replace(/^\//, `/${KOD}/`);

// Linki Google: ta sama strona po angielsku i po niemiecku
const hreflang = (domena, sciezkaEn) =>
  [
    `<link rel="alternate" hreflang="en" href="${domena}${sciezkaEn}" />`,
    `<link rel="alternate" hreflang="${KOD}" href="${domena}${naDe(sciezkaEn)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${domena}${sciezkaEn}" />`,
  ]
    .map((l) => "  " + l)
    .join("\n");

/**
 * html: gotowa strona po angielsku, sciezkaEn: np. "/" albo "/toys/snuffle-mat/",
 * opis: opis pod linkiem w Google po niemiecku.
 * Zwraca { en, de }: angielską stronę z hreflang i stronę niemiecką.
 */
function dwujezyczna(html, { domena, sciezkaEn, opis }) {
  const linki = hreflang(domena, sciezkaEn);
  const en = html.replace("<!-- /SEO:HEAD -->", `${linki}\n  <!-- /SEO:HEAD -->`);

  let de = html
    // Linki wewnątrz sklepu prowadzą do niemieckich stron
    .replace(/href="\/(toys\/[^"]*)?"/g, (_, reszta) => `href="/${KOD}/${reszta || ""}"`)
    .replace(new RegExp(`${domena.replace(/[.]/g, "\\.")}/toys/`, "g"), `${domena}/${KOD}/toys/`)
    .replace(/<html lang="en">/, `<html lang="${KOD}" data-strona="${KOD}">`);
  const urlDe = domena + naDe(sciezkaEn);
  de = de
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${urlDe}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${urlDe}" />`)
    .replace(/<title>([^<]*)<\/title>/, (_, t) => `<title>${zakoduj(przetlumacz(odkoduj(t)))}</title>`)
    .replace(/<meta property="og:title" content="([^"]*)" \/>/, (_, t) => `<meta property="og:title" content="${zakodujAtr(przetlumacz(odkoduj(t)))}" />`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${zakodujAtr(opis)}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${zakodujAtr(opis)}" />`)
    .replace(/<meta property="og:type"/, `<meta property="og:locale" content="de_DE" />\n  <meta property="og:type"`)
    .replace("<!-- /SEO:HEAD -->", `${linki}\n  <!-- /SEO:HEAD -->`);
  return { en, de: przetlumaczTresc(de) };
}

module.exports = { KOD, dwujezyczna, przetlumacz, naDe };
