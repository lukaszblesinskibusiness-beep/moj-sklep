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

  // Małe litery, ale jednostki zostają: „3 L”, nie „3 l”
  const male = (s) => s.toLowerCase().replace(/(\d) l\b/g, "$1 L");

  // Opis zdjęcia dla Google i czytników ekranu (z frazą z seo/frazy.js, gdy jest)
  const alt = (p, i = 0) => {
    const f = p.seo && p.seo.fraza && !p.nazwa.toLowerCase().includes(p.seo.fraza.toLowerCase()) ? ` – ${male(p.seo.fraza)}` : "";
    return (i ? `${p.nazwa}, photo ${i + 1}` : p.nazwa) + f;
  };

  // Mniejsze zdjęcia = szybsza strona. AliExpress i Unsplash same zmniejszają zdjęcie,
  // gdy dopiszemy rozmiar do adresu (rozmiar: 220 miniatura, 480 kafelek, 960 duże zdjęcie).
  const rozmiar = (u, px) => {
    if (/aliexpress-media\.com\/kf\/[^?_]+\.(jpe?g|png|webp)$/i.test(u)) return `${u}_${px}x${px}q75.jpg_.webp`;
    if (/images\.unsplash\.com\//.test(u)) return u.replace(/([?&])w=\d+/, `$1w=${px}`);
    return u;
  };

  const pic = (p, obrazek = p.obrazek, i = 0, opcje = "", px = 480) =>
    isUrl(obrazek)
      ? `<img src="${esc(sciezka(rozmiar(obrazek, px)))}" alt="${esc(alt(p, i))}" ${opcje || 'loading="lazy" decoding="async"'}>`
      : `<span role="img" aria-label="${esc(p.nazwa)}">${obrazek}</span>`;

  // Zestawy: z czego się składają i ile klient oszczędza
  const lista = () => (typeof PRODUKTY !== "undefined" ? PRODUKTY : require("./produkty.js").PRODUKTY);
  const skladniki = (p) => (p.zestaw || []).map((id) => lista().find((x) => x.id == id)).filter(Boolean);
  const oszczednosc = (p) => skladniki(p).reduce((s, x) => s + x.cena, 0) - p.cena;
  const zestawZ = (p) => lista().find((z) => (z.zestaw || []).includes(p.id));
  const przedTem = (p, waluta) => (p.zestaw ? ` <s>${cena(p.cena + oszczednosc(p), waluta)}</s>` : "");

  const karta = (p, waluta, i = 99) => `
  <article class="card">
    <a class="img" href="${adres(p)}">${pic(p, p.obrazek, 0, i < 3 ? 'decoding="async"' : "")}${p.zestaw ? `<span class="tag">Bundle · save ${cena(oszczednosc(p), waluta)}</span>` : ""}</a>
    <div class="body">
      <h2><a href="${adres(p)}">${p.nazwa}</a></h2>
      <a class="gw-mini" href="${adres(p)}#reviews" data-gw="${p.id}" hidden></a>
      <p>${p.opis}</p>
      <div class="row">
        <span class="price">${cena(p.cena, waluta)}${przedTem(p, waluta)}</span>
        <button class="add" data-id="${p.id}">Add to cart</button>
      </div>
    </div>
  </article>`;

  const strona = (p, SKLEP) => {
    const zdj = p.zdjecia && p.zdjecia.length ? p.zdjecia : [p.obrazek];
    const autorzy = p.autorzy || [];
    const W = SKLEP.waluta;
    const sklad = skladniki(p);
    const zestaw = !p.zestaw && zestawZ(p);
    const naBaterie = [p, ...sklad].some((x) => (x.szczegoly || []).some(([, v]) => /battery|usb/i.test(v)));
    return `
    <nav class="back" aria-label="Breadcrumb"><a href="/">← All cat toys</a></nav>
    <div class="pp" data-produkt="${p.id}"${p.seo && p.seo.fraza ? ` data-alt="${esc(p.seo.fraza)}"` : ""}>
      <div class="pp-gallery">
        <div class="pp-main img">${pic(p, zdj[0], 0, 'fetchpriority="high" decoding="async"', 960)}</div>
        ${zdj.length > 1 ? `<div class="pp-thumbs">${zdj
          .map((z, i) => `<button class="mini${i ? "" : " on"}" data-foto="${i}" aria-label="Photo ${i + 1}">${pic(p, z, i, "", 220)}</button>`)
          .join("")}</div>` : ""}
        ${p.wideo ? `<video class="pp-video" src="${esc(sciezka(p.wideo))}#t=0.5" controls playsinline loop preload="metadata" aria-label="${esc(p.nazwa)}, video"></video>` : ""}
        ${autorzy.length ? `<p class="credit">Lifestyle photos: ${autorzy.join(", ")}</p>` : ""}
      </div>
      <div class="pp-info">
        <h1>${p.nazwa}</h1>
        <a class="gw-mini" href="#reviews" data-gw="${p.id}" hidden></a>
        <div class="price">${cena(p.cena, W)}${przedTem(p, W)}</div>
        <p class="vat">Final price, plus <a href="/dostawa.html">shipping</a> (free from ${cena(SKLEP.darmowaDostawaOd, W)})</p>
        <p class="eta">🚚 Estimated delivery: <b data-eta>7–20 business days</b></p>
        <p>${p.opis}</p>
        <button class="add primary" data-id="${p.id}">Add to cart</button>
        ${sklad.length ? `<div class="bundle"><b>In this bundle (you save ${cena(oszczednosc(p), W)}):</b>
          <ul>${sklad.map((x) => `<li><a href="${adres(x)}">${x.nazwa}</a> <small>(${cena(x.cena, W)})</small></li>`).join("")}</ul></div>` : ""}
        ${zestaw ? `<div class="bundle"><b>Save ${cena(oszczednosc(zestaw), W)} with the bundle</b>
          <p><a href="${adres(zestaw)}">${zestaw.nazwa}</a>: ${skladniki(zestaw).map((x) => x.nazwa).join(" + ")} for ${cena(zestaw.cena, W)}.</p>
          <button class="add" data-id="${zestaw.id}">Add bundle to cart</button></div>` : ""}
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
      ${p.opisDlugi ? `<section><h2>About this ${p.seo && p.seo.co ? p.seo.co : "toy"}</h2>${p.opisDlugi.map((t) => `<p>${t}</p>`).join("")}${p.seo && p.seo.zdanie ? `<p>${p.seo.zdanie}</p>` : ""}</section>` : ""}
      ${(p.jakUzywac || []).length ? `<section><h2>How to play</h2><ol class="pp-steps">${p.jakUzywac.map((t) => `<li>${t}</li>`).join("")}</ol></section>` : ""}
      ${(p.szczegoly || []).length ? `<section><h2>Details</h2><dl class="pp-specs">${p.szczegoly.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl></section>` : ""}
      ${(p.faq || []).length ? `<section><h2>Questions</h2>${p.faq.map(([q, a]) => `<details class="pp-faq"><summary>${q}</summary><p>${a}</p></details>`).join("")}</section>` : ""}
    </div>` : ""}
    ${p.seo && (p.seo.podobne || []).length ? `<section class="pp-related"><h2>${p.seo.naglowek || "You may also like"}</h2>
      <div class="grid">${p.seo.podobne.map((x) => karta(x, W)).join("")}</div></section>` : ""}
    <details class="pp-faq pp-safety"><summary>Product safety information</summary>
      <ul>
        <li>Pet product, not a toy for children. Keep away from children under 3 years: contains small parts.</li>
        <li>Play under supervision. Check the product regularly and remove it if it is damaged.</li>
        ${naBaterie ? `<li>Contains a rechargeable battery. Charge only with a standard 5 V USB charger, under supervision. Do not put in water. Dispose of at an electronics collection point, not in household waste.</li>` : ""}
      </ul>
      <p>${p.producent ? `Manufacturer: ${esc(p.producent)}` : `Manufacturer and EU contact details: write to us at ${esc(SKLEP.email)}.`}</p>
    </details>
    ${opinie(p)}
    <div class="buybar" id="buybar" hidden>
      <div class="buybar-txt"><b>${p.nazwa}</b><span>${cena(p.cena, W)}</span></div>
      <button class="add" data-id="${p.id}">Add to cart</button>
    </div>`;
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

  return { male, rozmiar, esc, cena, isUrl, slug, adres, sciezka, alt, pic, karta, strona, gwiazdki, skladniki, oszczednosc };
})();

if (typeof module !== "undefined") module.exports = WIDOKI;
