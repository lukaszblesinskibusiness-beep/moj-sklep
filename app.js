const zl = (n) => n.toLocaleString("en-IE", { style: "currency", currency: (SKLEP.waluta || "eur").toUpperCase() });
const $ = (id) => document.getElementById(id);
const isUrl = (s) => /^(https?:)?\/\/|\.(jpe?g|png|webp|gif|svg)$/i.test(s);
const pic = (p) => (isUrl(p.obrazek) ? `<img src="${p.obrazek}" alt="${p.nazwa}">` : p.obrazek);

// Zestawy (produkty z polem "zestaw") i oszczędność względem zakupu osobno
const skladniki = (p) => (p.zestaw || []).map((id) => PRODUKTY.find((x) => x.id == id)).filter(Boolean);
const oszczednosc = (p) => skladniki(p).reduce((s, x) => s + x.cena, 0) - p.cena;
const zestawZ = (p) => PRODUKTY.find((z) => (z.zestaw || []).includes(p.id));
const danePr = (p, ile = 1) => ({ id: p.id, nazwa: p.nazwa, cena: p.cena, ile });
const sledzZ = (...a) => window.sledz && window.sledz(...a);

let koszyk = JSON.parse(localStorage.getItem("koszyk") || "{}");
const zapisz = () => localStorage.setItem("koszyk", JSON.stringify(koszyk));

// Nazwa sklepu i kontakt
document.title = SKLEP.nazwa;
$("logo").textContent = SKLEP.nazwa;
document.querySelectorAll(".shop-name").forEach((e) => (e.textContent = SKLEP.nazwa));
$("year").textContent = new Date().getFullYear();
$("footEmail").textContent = SKLEP.email;
$("footEmail").href = "mailto:" + SKLEP.email;

// Lista produktów
$("products").innerHTML = PRODUKTY.map(
  (p) => `
  <article class="card">
    <a class="img" href="#produkt-${p.id}">${pic(p)}${p.zestaw ? `<span class="tag">Bundle · save ${zl(oszczednosc(p))}</span>` : ""}</a>
    <div class="body">
      <h3><a href="#produkt-${p.id}">${p.nazwa}</a></h3>
      <p>${p.opis}</p>
      <div class="row">
        <span class="price">${zl(p.cena)}${p.zestaw ? ` <s>${zl(p.cena + oszczednosc(p))}</s>` : ""}</span>
        <button class="add" data-id="${p.id}">Add to cart</button>
      </div>
    </div>
  </article>`
).join("");

// Strona produktu (otwiera się po kliknięciu w kafelek, adres: #produkt-1)
function stronaProduktu() {
  const m = location.hash.match(/^#produkt-(\d+)$/);
  const p = m && PRODUKTY.find((x) => x.id == m[1]);
  $("shopView").hidden = !!p;
  $("productView").hidden = !p;
  if (!p) {
    document.title = SKLEP.nazwa;
    return;
  }
  document.title = p.nazwa + " · " + SKLEP.nazwa;
  const zdj = p.zdjecia && p.zdjecia.length ? p.zdjecia : [p.obrazek];
  const autorzy = p.autorzy || [];
  const sklad = skladniki(p);
  const zestaw = !p.zestaw && zestawZ(p);
  const naBaterie = [p, ...sklad].some((x) => (x.szczegoly || []).some(([, v]) => /battery|usb/i.test(v)));
  sledzZ("ViewContent", { wartosc: p.cena, waluta: SKLEP.waluta, produkty: [danePr(p)] });
  $("productView").innerHTML = `
    <a href="#" class="back">← All toys</a>
    <div class="pp">
      <div class="pp-gallery">
        <div class="pp-main img">${pic({ ...p, obrazek: zdj[0] })}</div>
        ${zdj.length > 1 ? `<div class="pp-thumbs">${zdj
          .map((z, i) => `<button class="mini${i ? "" : " on"}" data-foto="${i}">${pic({ ...p, obrazek: z })}</button>`)
          .join("")}</div>` : ""}
        ${autorzy.length ? `<p class="credit">Lifestyle photos: ${autorzy.join(", ")}</p>` : ""}
      </div>
      <div class="pp-info">
        <h1>${p.nazwa}</h1>
        <div class="price">${zl(p.cena)}${sklad.length ? ` <s>${zl(p.cena + oszczednosc(p))}</s>` : ""}</div>
        <p class="vat">Final price, plus <a href="/dostawa.html">shipping</a> (free from ${zl(SKLEP.darmowaDostawaOd)})</p>
        <p>${p.opis}</p>
        <button class="add primary" data-id="${p.id}">Add to cart</button>
        ${sklad.length ? `<div class="bundle"><b>In this bundle (you save ${zl(oszczednosc(p))}):</b>
          <ul>${sklad.map((x) => `<li><a href="#produkt-${x.id}">${x.nazwa}</a> <small>(${zl(x.cena)})</small></li>`).join("")}</ul></div>` : ""}
        ${zestaw ? `<div class="bundle"><b>Save ${zl(oszczednosc(zestaw))} with the bundle</b>
          <p><a href="#produkt-${zestaw.id}">${zestaw.nazwa}</a>: ${skladniki(zestaw).map((x) => x.nazwa).join(" + ")} for ${zl(zestaw.cena)}.</p>
          <button class="add" data-id="${zestaw.id}">Add bundle to cart</button></div>` : ""}
        ${p.zalety && p.zalety.length ? `<h2 class="pp-why">Why buy?</h2>
        <ul class="pp-pros">${p.zalety.map((z) => `<li>${z}</li>`).join("")}</ul>` : ""}
        <ul class="pp-facts">
          <li>🚚 Shipping across Europe</li>
          <li>🎁 Free shipping from ${zl(SKLEP.darmowaDostawaOd)}</li>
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
    <details class="pp-faq pp-safety"><summary>Product safety information</summary>
      <ul>
        <li>Pet product, not a toy for children. Keep away from children under 3 years: contains small parts.</li>
        <li>Play under supervision. Check the toy regularly and remove it if it is damaged.</li>
        ${naBaterie ? `<li>Contains a rechargeable battery. Charge only with a standard 5 V USB charger, under supervision. Do not put in water. Dispose of at an electronics collection point, not in household waste.</li>` : ""}
      </ul>
      <p>${p.producent ? `Manufacturer: ${p.producent}` : `Manufacturer and EU contact details: write to us at ${SKLEP.email}.`}</p>
    </details>`;
  $("productView").onclick = (e) => {
    const b = e.target.closest("[data-foto]");
    if (!b) return;
    $("productView").querySelector(".pp-main").innerHTML = pic({ ...p, obrazek: zdj[b.dataset.foto] });
    $("productView").querySelectorAll("[data-foto]").forEach((x) => x.classList.toggle("on", x === b));
  };
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", stronaProduktu);
stronaProduktu();

document.body.addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (!id) return;
  koszyk[id] = (koszyk[id] || 0) + 1;
  zapisz();
  odswiez();
  toast("Added to cart ✓");
  const p = PRODUKTY.find((x) => x.id == id);
  if (p) sledzZ("AddToCart", { wartosc: p.cena, waluta: SKLEP.waluta, produkty: [danePr(p)] });
});

function pozycje() {
  return Object.entries(koszyk)
    .map(([id, ile]) => ({ p: PRODUKTY.find((x) => x.id == id), ile }))
    .filter((x) => x.p && x.ile > 0);
}

function sumy() {
  const produkty = pozycje().reduce((s, x) => s + x.p.cena * x.ile, 0);
  const dostawa = produkty === 0 || produkty >= SKLEP.darmowaDostawaOd ? 0 : SKLEP.kosztDostawy;
  return { produkty, dostawa, razem: produkty + dostawa };
}

function podsumowanieHTML() {
  const s = sumy();
  const brakuje = SKLEP.darmowaDostawaOd - s.produkty;
  return `
    <div><span>Products</span><span>${zl(s.produkty)}</span></div>
    <div><span>Shipping</span><span>${s.dostawa ? zl(s.dostawa) : "free"}</span></div>
    ${s.dostawa ? `<div class="free"><small>Add ${zl(brakuje)} more for <b>free shipping</b></small>
      <span class="bar"><i style="width:${Math.min(100, (s.produkty / SKLEP.darmowaDostawaOd) * 100)}%"></i></span></div>` : ""}
    <div class="total"><span>Total</span><span>${zl(s.razem)}</span></div>`;
}

function odswiez() {
  const lista = pozycje();
  $("cartCount").textContent = lista.reduce((s, x) => s + x.ile, 0);
  $("cartList").innerHTML = lista.length
    ? lista
        .map(
          ({ p, ile }) => `
      <li>
        <div class="mini">${pic(p)}</div>
        <div class="info">${p.nazwa}<br><small>${zl(p.cena)} each</small></div>
        <div class="qty">
          <button data-minus="${p.id}">−</button><span>${ile}</span><button data-plus="${p.id}">+</button>
        </div>
      </li>`
        )
        .join("")
    : `<li class="empty">Your cart is empty</li>`;
  $("summary").innerHTML = lista.length ? podsumowanieHTML() : "";
  $("upsell").innerHTML = lista.length ? podpowiedzi() : "";
  $("summary2").innerHTML = podsumowanieHTML();
  $("toCheckout").disabled = $("payOnline").disabled = !lista.length;
}

// „Dodaj do koszyka” w koszyku: najpierw zestaw z produktem z koszyka, potem tanie dodatki
function podpowiedzi() {
  const w = pozycje().map((x) => x.p);
  const zestawy = PRODUKTY.filter((z) => z.zestaw && !koszyk[z.id] && z.zestaw.some((id) => koszyk[id]));
  const brakuje = SKLEP.darmowaDostawaOd - sumy().produkty;
  const dodatki = PRODUKTY.filter((p) => !p.zestaw && p.cena <= 20 && !koszyk[p.id] && !w.some((x) => (x.zestaw || []).includes(p.id)))
    .sort((a, b) => (brakuje > 0 ? Math.abs(a.cena - brakuje) - Math.abs(b.cena - brakuje) : a.cena - b.cena));
  const propozycje = [...zestawy, ...dodatki].slice(0, 2);
  if (!propozycje.length) return "";
  return `<h3>Cats also love</h3>` + propozycje.map((p) => `
    <div class="up">
      <div class="mini">${pic(p)}</div>
      <div class="info">${p.nazwa}<br><small>${zl(p.cena)}${p.zestaw ? ` · save ${zl(oszczednosc(p))}` : ""}</small></div>
      <button class="add" data-id="${p.id}">+ Add</button>
    </div>`).join("");
}

$("cartList").addEventListener("click", (e) => {
  const { plus, minus } = e.target.dataset;
  if (plus) koszyk[plus]++;
  if (minus && --koszyk[minus] <= 0) delete koszyk[minus];
  zapisz();
  odswiez();
});

// Otwieranie / zamykanie koszyka
function widok(nazwa) {
  $("cartView").hidden = nazwa !== "cart";
  $("checkoutView").hidden = nazwa !== "checkout";
  $("doneView").hidden = nazwa !== "done";
  $("drawerTitle").textContent = { cart: "Cart", checkout: "Your details", done: "Done" }[nazwa];
}
function otworz() {
  widok("cart");
  $("drawer").classList.add("open");
  $("overlay").hidden = false;
}
function zamknij() {
  $("drawer").classList.remove("open");
  $("overlay").hidden = true;
}
$("openCart").onclick = otworz;
$("closeCart").onclick = zamknij;
$("overlay").onclick = zamknij;
$("doneClose").onclick = zamknij;
$("toCheckout").onclick = () => widok("checkout");
$("backToCart").onclick = () => widok("cart");

// Zamówienie — na razie wysyłane e-mailem do sklepu
$("checkoutView").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const s = sumy();
  const tresc = [
    "NEW ORDER",
    "",
    ...pozycje().map(({ p, ile }) => `- ${p.nazwa} x ${ile} = ${zl(p.cena * ile)}`),
    "",
    `Products: ${zl(s.produkty)}`,
    `Shipping: ${s.dostawa ? zl(s.dostawa) : "free"}`,
    `TOTAL: ${zl(s.razem)}`,
    "",
    `Name: ${d.imie}`,
    `Email: ${d.email}`,
    `Phone: ${d.telefon || "-"}`,
    `Address: ${d.adres}`,
    `Notes: ${d.uwagi || "-"}`,
  ].join("\n");
  window.location.href =
    `mailto:${SKLEP.email}?subject=${encodeURIComponent("Order — " + d.imie)}&body=${encodeURIComponent(tresc)}`;
  koszyk = {};
  zapisz();
  odswiez();
  e.target.reset();
  widok("done");
});

// Płatność online przez Stripe
$("payOnline").onclick = async () => {
  const btn = $("payOnline");
  const email = $("payEmail");
  const blad = $("payRemind").checked && !email.value.trim()
    ? "Please enter your email so we can send you the reminder."
    : !email.checkValidity() ? "Please check your email address." : "";
  if (blad) {
    $("payError").textContent = blad;
    $("payError").hidden = false;
    email.focus();
    return;
  }
  btn.disabled = true;
  btn.textContent = "Redirecting to payment…";
  $("payError").hidden = true;
  const s = sumy();
  const dane = { wartosc: s.razem, waluta: SKLEP.waluta, produkty: pozycje().map(({ p, ile }) => danePr(p, ile)) };
  sledzZ("InitiateCheckout", dane);
  localStorage.setItem("ostatnieZamowienie", JSON.stringify(dane));
  try {
    const r = await fetch("/.netlify/functions/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ koszyk, email: $("payEmail").value.trim(), przypomnienie: $("payRemind").checked }),
    });
    const d = await r.json().catch(() => ({ error: "Payment server is not responding (code " + r.status + ")" }));
    if (!r.ok || !d.url) throw new Error(d.error || "Payment error");
    window.location.href = d.url;
  } catch (err) {
    console.error("Płatność:", err);
    $("payError").textContent = "Online payment is temporarily unavailable. Please try again later.";
    $("payError").hidden = false;
    btn.disabled = false;
    btn.textContent = "💳 Pay online";
  }
};

// Powrót po udanej płatności
const powrot = new URLSearchParams(location.search);
if (powrot.get("platnosc") === "ok") {
  const dane = JSON.parse(localStorage.getItem("ostatnieZamowienie") || "null");
  if (dane) sledzZ("Purchase", { ...dane, idZamowienia: powrot.get("sid") || undefined });
  localStorage.removeItem("ostatnieZamowienie");
  koszyk = {};
  zapisz();
  history.replaceState(null, "", location.pathname);
  setTimeout(() => {
    otworz();
    widok("done");
    document.querySelector("#doneView p").textContent =
      "Payment received. We have sent a confirmation to your email.";
  }, 0);
}

let tId;
function toast(t, ms = 1600) {
  $("toast").textContent = t;
  $("toast").classList.add("show");
  clearTimeout(tId);
  tId = setTimeout(() => $("toast").classList.remove("show"), ms);
}

document.addEventListener("keydown", (e) => e.key === "Escape" && zamknij());
odswiez();
