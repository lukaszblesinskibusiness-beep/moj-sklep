// ============================================================
//  SEO: buduje strony dla Google z pliku produkty.js
//  Uruchamia się samo przy każdym wdrożeniu na Netlify (netlify.toml → build.command).
//  Ręcznie: w folderze sklepu wpisz  node seo/zbuduj.js
//
//  Co tworzy:
//   - index.html          → tytuł, opis, dane dla Google i gotowa lista produktów
//   - toys/<nazwa>/        → osobna strona dla każdego produktu (Google ją widzi i może pokazać)
//   - de/                  → te same strony po niemiecku (seo/niemiecki.js)
//   - sitemap.xml          → spis wszystkich stron dla Google
//   - robots.txt           → co Google może czytać, a czego nie
//   - google-feed.xml      → lista produktów dla Google Merchant Center (Zakupy Google)
// ============================================================
const fs = require("fs");
const path = require("path");

const KORZEN = path.join(__dirname, "..");
const { PRODUKTY: PRODUKTY_SKLEPU, SKLEP } = require("../produkty.js");
const W = require("../widoki.js");
const { FRAZY, KATEGORIE } = require("./frazy.js");
const DE = require("./niemiecki.js");

// Produkty z frazami z Google (seo/frazy.js) i linkami do podobnych produktów
const zFrazami = PRODUKTY_SKLEPU.map((p) => {
  const f = FRAZY[p.id];
  return f ? { ...p, seo: { ...f, kategoria: KATEGORIE[f.kategoria] } } : p;
});
const PRODUKTY = zFrazami.map((p) => {
  if (!p.seo) return p;
  const podobne = [
    ...zFrazami.filter((x) => x.id !== p.id && x.seo && x.seo.kategoria === p.seo.kategoria),
    ...zFrazami.filter((x) => x.id !== p.id && !(x.seo && x.seo.kategoria === p.seo.kategoria)),
  ].slice(0, 4);
  // Nagłówek „More cat laser toys”, gdy wszystkie 4 są z tej samej grupy
  const zGrupy = podobne.every((x) => x.seo && x.seo.kategoria === p.seo.kategoria);
  const naglowek = zGrupy ? `More ${p.seo.kategoria.charAt(0).toLowerCase() + p.seo.kategoria.slice(1)}` : "";
  return { ...p, seo: { ...p.seo, podobne, naglowek } };
});
const duza = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const pierwszeZdanie = (s) => (tekst(s).match(/^.*?[.!?](\s|$)/) || [tekst(s)])[0].trim();

const DOMENA = (SKLEP.domena || "https://thepurrfamily.com").replace(/\/$/, "");
const WALUTA = (SKLEP.waluta || "eur").toUpperCase();

// Kraje dostawy: te same co przy płatności (netlify/functions/checkout.js)
const checkoutJs = fs.readFileSync(path.join(KORZEN, "netlify/functions/checkout.js"), "utf8");
const KRAJE = JSON.parse((checkoutJs.match(/const KRAJE = (\[[^\]]*\])/) || [, "[]"])[1]);

const pelny = (u) => (/^https?:/.test(u) ? u : DOMENA + W.sciezka(u));
const tekst = (s) => String(s).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
const skroc = (s, n = 155) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)) + "…");
const zdjeciaProduktu = (p) => (p.zdjecia && p.zdjecia.length ? p.zdjecia : [p.obrazek]).filter(W.isUrl);
const jsonLd = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;

function glowa({ tytul, opis, url, obraz, typ = "website", dane = [] }) {
  const e = W.esc;
  return [
    `<title>${e(tytul)}</title>`,
    `<meta name="description" content="${e(opis)}" />`,
    `<link rel="canonical" href="${e(url)}" />`,
    `<meta property="og:site_name" content="${e(SKLEP.nazwa)}" />`,
    `<meta property="og:type" content="${typ}" />`,
    `<meta property="og:title" content="${e(tytul)}" />`,
    `<meta property="og:description" content="${e(opis)}" />`,
    `<meta property="og:url" content="${e(url)}" />`,
    obraz ? `<meta property="og:image" content="${e(obraz)}" />` : "",
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...dane.map(jsonLd),
  ]
    .filter(Boolean)
    .map((l) => "  " + l)
    .join("\n");
}

// Dostawa i zwroty: te same zasady co na stronach Shipping i Returns
const wysylka = {
  "@type": "OfferShippingDetails",
  shippingRate: { "@type": "MonetaryAmount", value: SKLEP.kosztDostawy, currency: WALUTA },
  shippingDestination: KRAJE.map((k) => ({ "@type": "DefinedRegion", addressCountry: k })),
  deliveryTime: {
    "@type": "ShippingDeliveryTime",
    handlingTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 3, unitCode: "DAY" },
    transitTime: { "@type": "QuantitativeValue", minValue: 7, maxValue: 20, unitCode: "DAY" },
  },
};
const zwroty = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: KRAJE,
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
  merchantReturnDays: 14,
  returnMethod: "https://schema.org/ReturnByMail",
  returnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
  merchantReturnLink: DOMENA + "/zwroty.html",
};

// Inne sposoby, w jakie ludzie wpisują nazwę sklepu w Google (także z literówkami)
const INNE_NAZWY = ["Purr Family", "ThePurrFamily", "The Purr Family Shop", "Pur Family", "The Pur Family"];

const sklepLd = {
  "@context": "https://schema.org",
  "@type": "OnlineStore",
  "@id": DOMENA + "/#sklep",
  name: SKLEP.nazwa,
  alternateName: INNE_NAZWY,
  url: DOMENA + "/",
  logo: DOMENA + "/img/favicon.svg",
  image: DOMENA + "/img/moj-kot.jpg",
  description: "Online shop with toys and accessories for indoor cats, shipped across Europe.",
  hasMerchantReturnPolicy: zwroty,
};

function produktLd(p) {
  const url = DOMENA + W.adres(p);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.nazwa,
    sku: "PF-" + p.id,
    url,
    image: zdjeciaProduktu(p).slice(0, 6).map(pelny),
    description: tekst([p.opis, ...(p.opisDlugi || [])].join(" ")),
    category: "Pet Supplies > Cat Supplies" + (p.seo && p.seo.kategoria ? " > " + p.seo.kategoria : ""),
    offers: {
      "@type": "Offer",
      url,
      price: p.cena.toFixed(2),
      priceCurrency: WALUTA,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": DOMENA + "/#sklep" },
      shippingDetails: wysylka,
      hasMerchantReturnPolicy: zwroty,
    },
  };
}

const okruszki = (p) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Cat toys", item: DOMENA + "/" },
    { "@type": "ListItem", position: 2, name: p.nazwa, item: DOMENA + W.adres(p) },
  ],
});

// --- Szablon: index.html (wszystko poza fragmentami SEO zostaje bez zmian) ---
const plikIndex = path.join(KORZEN, "index.html");
const szablon = fs.readFileSync(plikIndex, "utf8");
const wstaw = (html, nazwa, tresc) => {
  const re = new RegExp(`(<!-- SEO:${nazwa}[^>]*-->)[\\s\\S]*?(\\s*<!-- /SEO:${nazwa} -->)`);
  if (!re.test(html)) throw new Error(`Brak znacznika SEO:${nazwa} w index.html`);
  return html.replace(re, (_, a, b) => `${a}\n${tresc}${b}`);
};

// --- Strona główna ---
const tytulGlowny = `${SKLEP.nazwa} | Interactive Cat Toys & Accessories for Indoor Cats`;
const opisGlowny = skroc(
  `${SKLEP.nazwa}: the online shop for interactive cat toys, cat laser toys, catnip toys and cat water fountains. Shipping across Europe, free from €${SKLEP.darmowaDostawaOd.toFixed(0)}.`
);
const trescGlowna = `  <div id="shopView">
  <section class="hero">
    <div class="wrap hero-inner">
      <div class="hero-text">
        <h1>Cat toys for cosy winter days</h1>
        <p>Welcome to The Purr Family! Toys your indoor cat will actually play with, so the long winter days fly by.</p>
        <a class="hero-cta" href="#products">Shop the toys</a>
        <ul class="hero-trust"><li>🚚 Free delivery from €${SKLEP.darmowaDostawaOd.toFixed(0)}</li><li>💳 Secure payment</li><li>🐾 Made for indoor cats</li></ul>
      </div>
      <div class="hero-pic"><picture><source srcset="/img/moj-kot.webp" type="image/webp" /><img src="/img/moj-kot.jpg" alt="Our ginger cat, the face of The Purr Family" width="800" height="800" fetchpriority="high" decoding="async" /></picture></div>
    </div>
  </section>

  <main class="wrap">
    <div class="grid" id="products">${PRODUKTY.map((p, i) => W.karta(p, SKLEP.waluta, i)).join("")}
    </div>
    <section class="seo-o-nas">
      <h2>About The Purr Family: toys and accessories for indoor cats</h2>
      <p>The Purr Family (thepurrfamily.com) is a small online shop for cat lovers. We pick toys that keep indoor cats active and happy:
      interactive cat toys like self-rolling smart balls and moving mice, feather wands, catnip kicker toys, snuffle mats,
      cat laser toys, quiet cat water fountains, window hammocks and cat trees. Looking for a Christmas gift for your cat
      or a toy for a bored indoor cat? You will find it here. Every toy has its own page with photos, a video and tips on how to play.</p>
      <p>We ship to most countries in Europe, as well as the USA, Canada, Australia and New Zealand.
      Shipping is free from €${SKLEP.darmowaDostawaOd.toFixed(0)}, and you have 14 days to return your order.</p>
    </section>
  </main>
  </div>`;

const daneGlowna = [
  sklepLd,
  { "@context": "https://schema.org", "@type": "WebSite", name: SKLEP.nazwa, alternateName: INNE_NAZWY, url: DOMENA + "/", publisher: { "@id": DOMENA + "/#sklep" } },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: PRODUKTY.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: DOMENA + W.adres(p) })),
  },
];

let index = wstaw(szablon, "HEAD", glowa({ tytul: tytulGlowny, opis: opisGlowny, url: DOMENA + "/", obraz: DOMENA + "/img/moj-kot.jpg", dane: daneGlowna }));
index = wstaw(index, "TRESC", trescGlowna);
// Wersja niemiecka (/de/) — szablon zostaje bez hreflang, dopisujemy je tylko do gotowych stron
const folderDe = path.join(KORZEN, DE.KOD);
fs.rmSync(folderDe, { recursive: true, force: true });
fs.mkdirSync(folderDe, { recursive: true });
const glownaDwujezyczna = DE.dwujezyczna(index, {
  domena: DOMENA,
  sciezkaEn: "/",
  opis: `${SKLEP.nazwa}: Online-Shop für interaktives Katzenspielzeug, Laserspielzeug, Katzenminze-Spielzeug und Trinkbrunnen für Katzen. Versand in ganz Europa, ab €${SKLEP.darmowaDostawaOd.toFixed(0)} kostenlos.`,
});
fs.writeFileSync(plikIndex, glownaDwujezyczna.en);
fs.writeFileSync(path.join(folderDe, "index.html"), glownaDwujezyczna.de);

// --- Strony produktów ---
// Tytuł w Google: najpierw fraza, której ludzie szukają, potem nazwa produktu
function tytulProduktu(p) {
  const f = p.seo && p.seo.fraza;
  if (!f || p.nazwa.toLowerCase().includes(f.toLowerCase())) return `${p.nazwa} | ${SKLEP.nazwa}`;
  return `${f} – ${p.nazwa} | ${SKLEP.nazwa}`;
}
// Opis pod linkiem w Google: fraza, pierwsze zdanie opisu, dodatkowa fraza, cena
function opisProduktu(p) {
  const cena = W.cena(p.cena, SKLEP.waluta);
  if (!p.seo) return skroc(`${tekst(p.opis)} ${cena}, shipping across Europe.`);
  const reszta = ` ${duza(p.seo.frazy[0] || "")}, ${cena}, shipping across Europe.`;
  return `${p.seo.fraza}: ${skroc(pierwszeZdanie(p.opis), 155 - p.seo.fraza.length - reszta.length)}${reszta}`;
}
// Opis pod linkiem w Google po niemiecku: przetłumaczony opis produktu i cena
function opisProduktuDe(p) {
  const reszta = ` ${W.cena(p.cena, SKLEP.waluta)}, Versand in ganz Europa.`;
  return skroc(DE.przetlumacz(tekst(p.opis)), 155 - reszta.length) + reszta;
}
// W tabeli „Details” wiersz „Also known as” z innymi nazwami, których ludzie szukają
function zInnymiNazwami(p) {
  if (!p.seo) return p;
  const nazwy = [p.seo.fraza, ...(p.seo.frazy || [])].filter((n) => !p.nazwa.toLowerCase().includes(n.toLowerCase()));
  return nazwy.length ? { ...p, szczegoly: [...(p.szczegoly || []), ["Also known as", nazwy.map(W.male).join(", ")]] } : p;
}

const folderProduktow = path.join(KORZEN, "toys");
fs.rmSync(folderProduktow, { recursive: true, force: true });
for (const p of PRODUKTY) {
  const html = wstaw(
    wstaw(szablon, "HEAD", glowa({
      tytul: tytulProduktu(p),
      opis: opisProduktu(p),
      url: DOMENA + W.adres(p),
      obraz: zdjeciaProduktu(p).map(pelny)[0],
      typ: "product",
      dane: [produktLd(p), okruszki(p)],
    })),
    "TRESC",
    `  <main class="wrap" id="productView">${W.strona(zInnymiNazwami(p), SKLEP)}\n  </main>`
  );
  const strony = DE.dwujezyczna(html, { domena: DOMENA, sciezkaEn: W.adres(p), opis: opisProduktuDe(p) });
  const folder = path.join(folderProduktow, W.slug(p));
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder, "index.html"), strony.en);
  const folderPDe = path.join(folderDe, "toys", W.slug(p));
  fs.mkdirSync(folderPDe, { recursive: true });
  fs.writeFileSync(path.join(folderPDe, "index.html"), strony.de);
}

// --- Mapa strony (sitemap.xml) ---
const stronyInformacyjne = ["faq.html", "dostawa.html", "zwroty.html", "regulamin.html", "privacy.html", "impressum.html"];
// Strony w dwóch językach: każda ma w mapie link do swojej drugiej wersji
const pary = (sciezka, priority, obrazy) => {
  const jezyki = { en: DOMENA + sciezka, [DE.KOD]: DOMENA + DE.naDe(sciezka) };
  return Object.values(jezyki).map((loc) => ({ loc, priority, obrazy, jezyki }));
};
const adresy = [
  ...pary("/", "1.0"),
  ...PRODUKTY.flatMap((p) => pary(W.adres(p), "0.8", zdjeciaProduktu(p).slice(0, 6).map(pelny))),
  ...stronyInformacyjne.map((s) => ({ loc: `${DOMENA}/${s}`, priority: "0.3" })),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${adresy
  .map(
    (a) => `  <url>
    <loc>${W.esc(a.loc)}</loc>
    <priority>${a.priority}</priority>${Object.entries(a.jezyki || {})
      .map(([j, u]) => `\n    <xhtml:link rel="alternate" hreflang="${j}" href="${W.esc(u)}" />`)
      .join("")}${(a.obrazy || []).map((o) => `\n    <image:image><image:loc>${W.esc(o)}</image:loc></image:image>`).join("")}
  </url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(KORZEN, "sitemap.xml"), sitemap);

// --- robots.txt ---
fs.writeFileSync(
  path.join(KORZEN, "robots.txt"),
  `User-agent: *
Disallow: /zamowienia.html
Disallow: /.netlify/
Disallow: /*?platnosc=

Sitemap: ${DOMENA}/sitemap.xml
`
);

// --- Google Merchant Center: plik produktów (feed) ---
//  Adres dla Merchant Center: https://thepurrfamily.com/google-feed.xml
//  Google czyta go sam (np. raz dziennie), więc nowe produkty i ceny z produkty.js trafiają tam automatycznie.
const xml = (s) => W.esc(s).replace(/&#39;/g, "&apos;");
const kwota = (n) => `${n.toFixed(2)} ${WALUTA}`;

// Kategorie Google (lista: https://www.google.com/basepages/producttype/taxonomy.en-US.txt)
const KOT = "Animals & Pet Supplies > Pet Supplies > Cat Supplies";
const kategoriaGoogle = (p) => {
  const n = p.nazwa.toLowerCase();
  if (/fountain/.test(n)) return "Animals & Pet Supplies > Pet Supplies > Pet Bowls, Feeders & Waterers";
  if (/hair remover|groomer/.test(n)) return "Animals & Pet Supplies > Pet Supplies > Pet Grooming Supplies";
  if (/cat tree|scratcher house|hammock/.test(n)) return KOT + " > Cat Furniture";
  if (/bed|sleeping bag/.test(n)) return KOT + " > Cat Beds";
  return KOT + " > Cat Toys";
};
const typProduktu = (p) => (p.zestaw ? "Cat toy bundles" : kategoriaGoogle(p).split(" > ").pop());

// Do Google tylko prawdziwe zdjęcia produktu (bez zdjęć poglądowych z Unsplash)
const zdjeciaDoFeedu = (p) => {
  const wszystkie = zdjeciaProduktu(p).map(pelny);
  const produktowe = wszystkie.filter((u) => !/unsplash\.com/.test(u));
  return produktowe.length ? produktowe : wszystkie;
};

function pozycjaFeedu(p) {
  const zdj = zdjeciaDoFeedu(p);
  const opis = tekst([p.opis, ...(p.opisDlugi || []), ...(p.zalety || [])].join(" ")).slice(0, 5000);
  const wysylkaCena = p.cena >= SKLEP.darmowaDostawaOd ? 0 : SKLEP.kosztDostawy;
  const linie = [
    `<g:id>PF-${p.id}</g:id>`,
    `<g:title>${xml(p.nazwa.slice(0, 150))}</g:title>`,
    `<g:description>${xml(opis)}</g:description>`,
    `<g:link>${xml(DOMENA + W.adres(p))}</g:link>`,
    zdj[0] ? `<g:image_link>${xml(zdj[0])}</g:image_link>` : "",
    ...zdj.slice(1, 11).map((u) => `<g:additional_image_link>${xml(u)}</g:additional_image_link>`),
    `<g:availability>in_stock</g:availability>`,
    `<g:price>${kwota(p.cena)}</g:price>`,
    `<g:condition>new</g:condition>`,
    `<g:identifier_exists>no</g:identifier_exists>`,
    `<g:google_product_category>${xml(kategoriaGoogle(p))}</g:google_product_category>`,
    `<g:product_type>${xml(typProduktu(p))}</g:product_type>`,
    p.zestaw ? `<g:is_bundle>yes</g:is_bundle>` : "",
    `<g:min_handling_time>1</g:min_handling_time>`,
    `<g:max_handling_time>3</g:max_handling_time>`,
    ...KRAJE.map(
      (k) => `<g:shipping><g:country>${k}</g:country><g:service>Standard</g:service><g:price>${kwota(wysylkaCena)}</g:price><g:min_transit_time>7</g:min_transit_time><g:max_transit_time>20</g:max_transit_time></g:shipping>`
    ),
  ];
  return `    <item>\n${linie.filter(Boolean).map((l) => "      " + l).join("\n")}\n    </item>`;
}

const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${xml(SKLEP.nazwa)}</title>
    <link>${DOMENA}/</link>
    <description>${xml(SKLEP.nazwa)}: toys and accessories for indoor cats</description>
${PRODUKTY.map(pozycjaFeedu).join("\n")}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(KORZEN, "google-feed.xml"), feed);

console.log(`SEO gotowe: strona główna, ${PRODUKTY.length} stron produktów (po angielsku i niemiecku), sitemap.xml, robots.txt, google-feed.xml (${DOMENA})`);
