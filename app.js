const zl = (n) => n.toLocaleString("pl-PL", { style: "currency", currency: (SKLEP.waluta || "eur").toUpperCase() });
const $ = (id) => document.getElementById(id);
const isUrl = (s) => /^(https?:)?\/\/|\.(jpe?g|png|webp|gif|svg)$/i.test(s);
const pic = (p) => (isUrl(p.obrazek) ? `<img src="${p.obrazek}" alt="${p.nazwa}">` : p.obrazek);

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
    <a class="img" href="#produkt-${p.id}">${pic(p)}</a>
    <div class="body">
      <h3><a href="#produkt-${p.id}">${p.nazwa}</a></h3>
      <p>${p.opis}</p>
      <div class="row">
        <span class="price">${zl(p.cena)}</span>
        <button class="add" data-id="${p.id}">Do koszyka</button>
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
  $("productView").innerHTML = `
    <a href="#" class="back">← Wszystkie zabawki</a>
    <div class="pp">
      <div class="pp-gallery">
        <div class="pp-main img">${pic({ ...p, obrazek: zdj[0] })}</div>
        ${zdj.length > 1 ? `<div class="pp-thumbs">${zdj
          .map((z, i) => `<button class="mini${i ? "" : " on"}" data-foto="${i}">${pic({ ...p, obrazek: z })}</button>`)
          .join("")}</div>` : ""}
        ${autorzy.length ? `<p class="credit">Zdjęcia poglądowe: ${autorzy.join(", ")}</p>` : ""}
      </div>
      <div class="pp-info">
        <h1>${p.nazwa}</h1>
        <div class="price">${zl(p.cena)}</div>
        <p>${p.opis}</p>
        <button class="add primary" data-id="${p.id}">Do koszyka</button>
        ${p.zalety && p.zalety.length ? `<h2 class="pp-why">Dlaczego warto kupić?</h2>
        <ul class="pp-pros">${p.zalety.map((z) => `<li>${z}</li>`).join("")}</ul>` : ""}
        <ul class="pp-facts">
          <li>🚚 Wysyłka do całej Europy</li>
          <li>🎁 Darmowa dostawa od ${zl(SKLEP.darmowaDostawaOd)}</li>
          <li>💳 Płatność kartą, Apple Pay, Google Pay i inne</li>
        </ul>
      </div>
    </div>`;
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
  toast("Dodano do koszyka ✓");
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
    <div><span>Produkty</span><span>${zl(s.produkty)}</span></div>
    <div><span>Dostawa</span><span>${s.dostawa ? zl(s.dostawa) : "gratis"}</span></div>
    ${s.dostawa ? `<div><small>Do darmowej dostawy brakuje ${zl(brakuje)}</small></div>` : ""}
    <div class="total"><span>Razem</span><span>${zl(s.razem)}</span></div>`;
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
        <div class="info">${p.nazwa}<br><small>${zl(p.cena)} / szt.</small></div>
        <div class="qty">
          <button data-minus="${p.id}">−</button><span>${ile}</span><button data-plus="${p.id}">+</button>
        </div>
      </li>`
        )
        .join("")
    : `<li class="empty">Koszyk jest pusty</li>`;
  $("summary").innerHTML = lista.length ? podsumowanieHTML() : "";
  $("summary2").innerHTML = podsumowanieHTML();
  $("toCheckout").disabled = $("payOnline").disabled = !lista.length;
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
  $("drawerTitle").textContent = { cart: "Koszyk", checkout: "Twoje dane", done: "Gotowe" }[nazwa];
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
    "NOWE ZAMÓWIENIE",
    "",
    ...pozycje().map(({ p, ile }) => `- ${p.nazwa} x ${ile} = ${zl(p.cena * ile)}`),
    "",
    `Produkty: ${zl(s.produkty)}`,
    `Dostawa: ${s.dostawa ? zl(s.dostawa) : "gratis"}`,
    `RAZEM: ${zl(s.razem)}`,
    "",
    `Imię i nazwisko: ${d.imie}`,
    `E-mail: ${d.email}`,
    `Telefon: ${d.telefon || "-"}`,
    `Adres: ${d.adres}`,
    `Uwagi: ${d.uwagi || "-"}`,
  ].join("\n");
  window.location.href =
    `mailto:${SKLEP.email}?subject=${encodeURIComponent("Zamówienie — " + d.imie)}&body=${encodeURIComponent(tresc)}`;
  koszyk = {};
  zapisz();
  odswiez();
  e.target.reset();
  widok("done");
});

// Płatność online przez Stripe
$("payOnline").onclick = async () => {
  const btn = $("payOnline");
  btn.disabled = true;
  btn.textContent = "Przekierowuję do płatności…";
  try {
    const r = await fetch("/.netlify/functions/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ koszyk }),
    });
    const d = await r.json();
    if (!r.ok || !d.url) throw new Error(d.error || "Błąd płatności");
    window.location.href = d.url;
  } catch (err) {
    toast("Płatność online chwilowo niedostępna. Spróbuj zamówić e-mailem.");
    btn.disabled = false;
    btn.textContent = "💳 Zapłać online";
  }
};

// Powrót po udanej płatności
if (new URLSearchParams(location.search).get("platnosc") === "ok") {
  koszyk = {};
  zapisz();
  history.replaceState(null, "", location.pathname);
  setTimeout(() => {
    otworz();
    widok("done");
    document.querySelector("#doneView p").textContent =
      "Płatność przyjęta. Potwierdzenie wysłaliśmy na Twój e-mail.";
  }, 0);
}

let tId;
function toast(t) {
  $("toast").textContent = t;
  $("toast").classList.add("show");
  clearTimeout(tId);
  tId = setTimeout(() => $("toast").classList.remove("show"), 1600);
}

document.addEventListener("keydown", (e) => e.key === "Escape" && zamknij());
odswiez();
