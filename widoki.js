// ============================================================
//  WYGLĄD KAFELKÓW I STRON PRODUKTÓW (wspólny dla przeglądarki i dla Google)
//  Ten sam kod rysuje produkty w przeglądarce (app.js) i tworzy gotowe
//  strony produktów dla Google (seo/zbuduj.js). Nie trzeba go zmieniać,
//  żeby dodać produkt: wystarczy produkty.js.
// ============================================================
const WIDOKI = (() => {
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const cena = (n, waluta) => n.toLocaleString("en-IE", { style: "currency", currency: (waluta || "eur").toUpperCase() });

  const isUrl = (s) => /^(https?:)?\/\/|\.(jpe?g|png|webp|gif|svg)$/i.test(s);

  // Adres strony produktu, np. /toys/feather-cat-wands-set-of-5/
  const slug = (p) =>
    p.slug ||
    p.nazwa
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  const adres = (p) => `/toys/${slug(p)}/`;

  // Ścieżki do plików sklepu zawsze od głównego folderu (działa też na stronach produktów)
  const sciezka = (s) => (/^(https?:)?\/\/|^\//.test(s) ? s : "/" + s);

  // Opis zdjęcia dla Google i czytników ekranu
  const alt = (p, i = 0) => (i ? `${p.nazwa}, photo ${i + 1}` : p.nazwa);

  const pic = (p, obrazek = p.obrazek, i = 0, opcje = "") =>
    isUrl(obrazek)
      ? `<img src="${esc(sciezka(obrazek))}" alt="${esc(alt(p, i))}" ${opcje || 'loading="lazy" decoding="async"'}>`
      : `<span role="img" aria-label="${esc(p.nazwa)}">${obrazek}</span>`;

  const karta = (p, waluta, i = 99) => `
  <article class="card">
    <a class="img" href="${adres(p)}">${pic(p, p.obrazek, 0, i < 3 ? 'decoding="async"' : "")}</a>
    <div class="body">
      <h2><a href="${adres(p)}">${p.nazwa}</a></h2>
      <a class="gw-mini" href="${adres(p)}#reviews" data-gw="${p.id}" hidden></a>
      <p>${p.opis}</p>
      <div class="row">
        <span class="price">${cena(p.cena, waluta)}</span>
        <button class="add" data-id="${p.id}">Add to cart</button>
      </div>
    </div>
  </article>`;

  const strona = (p, SKLEP) => {
    const zdj = p.zdjecia && p.zdjecia.length ? p.zdjecia : [p.obrazek];
    const autorzy = p.autorzy || [];
    return `
    <nav class="back" aria-label="Breadcrumb"><a href="/">← All cat toys</a></nav>
    <div class="pp" data-produkt="${p.id}">
      <div class="pp-gallery">
        <div class="pp-main img">${pic(p, zdj[0], 0, 'fetchpriority="high" decoding="async"')}</div>
        ${zdj.length > 1 ? `<div class="pp-thumbs">${zdj
          .map((z, i) => `<button class="mini${i ? "" : " on"}" data-foto="${i}" aria-label="Photo ${i + 1}">${pic(p, z, i)}</button>`)
          .join("")}</div>` : ""}
        ${p.wideo ? `<video class="pp-video" src="${esc(sciezka(p.wideo))}#t=0.5" controls playsinline loop preload="metadata" aria-label="${esc(p.nazwa)}, video"></video>` : ""}
        ${autorzy.length ? `<p class="credit">Lifestyle photos: ${autorzy.join(", ")}</p>` : ""}
      </div>
      <div class="pp-info">
        <h1>${p.nazwa}</h1>
        <a class="gw-mini" href="#reviews" data-gw="${p.id}" hidden></a>
        <div class="price">${cena(p.cena, SKLEP.waluta)}</div>
        <p>${p.opis}</p>
        <button class="add primary" data-id="${p.id}">Add to cart</button>
        ${p.zalety && p.zalety.length ? `<h2 class="pp-why">Why buy?</h2>
        <ul class="pp-pros">${p.zalety.map((z) => `<li>${z}</li>`).join("")}</ul>` : ""}
        <ul class="pp-facts">
          <li>🚚 Shipping across Europe</li>
          <li>🎁 Free shipping from ${cena(SKLEP.darmowaDostawaOd, SKLEP.waluta)}</li>
          <li>💳 Pay by card, Apple Pay, Google Pay and more</li>
        </ul>
      </div>
    </div>
    ${p.opisDlugi || (p.jakUzywac || []).length || (p.szczegoly || []).length || (p.faq || []).length ? `
    <div class="pp-more">
      ${p.opisDlugi ? `<section><h2>About this toy</h2>${p.opisDlugi.map((t) => `<p>${t}</p>`).join("")}</section>` : ""}
      ${(p.jakUzywac || []).length ? `<section><h2>How to play</h2><ol class="pp-steps">${p.jakUzywac.map((t) => `<li>${t}</li>`).join("")}</ol></section>` : ""}
      ${(p.szczegoly || []).length ? `<section><h2>Details</h2><dl class="pp-specs">${p.szczegoly.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl></section>` : ""}
      ${(p.faq || []).length ? `<section><h2>Questions</h2>${p.faq.map(([q, a]) => `<details class="pp-faq"><summary>${q}</summary><p>${a}</p></details>`).join("")}</section>` : ""}
    </div>` : ""}
    ${opinie(p)}`;
  };

  // Opinie klientów: tu tylko ramka; prawdziwe opinie wczytuje app.js (z /.netlify/functions/opinie)
  const gwiazdki = (n) => {
    const pelne = Math.round(n * 2) / 2;
    return `<span class="gw" role="img" aria-label="${n} out of 5 stars">${[1, 2, 3, 4, 5]
      .map((i) => `<i class="${pelne >= i ? "pel" : pelne >= i - 0.5 ? "pol" : ""}">★</i>`).join("")}</span>`;
  };
  const opinie = (p) => `
    <section class="pp-opinie" id="reviews" data-opinie="${p.id}">
      <h2>Customer reviews</h2>
      <div class="op-lista"><p class="op-brak">No reviews yet. After delivery, every customer gets an email with a link to review the toy.</p></div>
      <p class="op-zasady">✔ Only customers who bought this toy in our shop can write a review. We publish all reviews, good and bad.</p>
    </section>`;

  return { esc, cena, isUrl, slug, adres, sciezka, alt, pic, karta, strona, gwiazdki };
})();

if (typeof module !== "undefined") module.exports = WIDOKI;
