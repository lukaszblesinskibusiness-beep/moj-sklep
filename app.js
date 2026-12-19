const zl = (n) => WIDOKI.cena(n, SKLEP.waluta);
const $ = (id) => document.getElementById(id);
const pic = (p) => WIDOKI.pic(p);

let koszyk = JSON.parse(localStorage.getItem("koszyk") || "{}");
const zapisz = () => localStorage.setItem("koszyk", JSON.stringify(koszyk));

// Nazwa sklepu i kontakt
$("logo").textContent = SKLEP.nazwa;
document.querySelectorAll(".shop-name").forEach((e) => (e.textContent = SKLEP.nazwa));
$("year").textContent = new Date().getFullYear();
$("footEmail").textContent = SKLEP.email;
$("footEmail").href = "mailto:" + SKLEP.email;

// Lista produktów (na stronie głównej; gotowa lista jest już w HTML dla Google, tu ją odświeżamy)
if ($("products")) $("products").innerHTML = PRODUKTY.map((p, i) => WIDOKI.karta(p, SKLEP.waluta, i)).join("");

// Stare linki (#produkt-1) prowadzą teraz do osobnych stron produktów
const stary = location.hash.match(/^#produkt-(\d+)$/);
const staryProdukt = stary && PRODUKTY.find((x) => x.id == stary[1]);
if (staryProdukt) location.replace(WIDOKI.adres(staryProdukt));

// Strona produktu: przełączanie zdjęć w galerii
const pp = document.querySelector("[data-produkt]");
if (pp) {
  const p = PRODUKTY.find((x) => x.id == pp.dataset.produkt);
  const zdj = p.zdjecia && p.zdjecia.length ? p.zdjecia : [p.obrazek];
  pp.addEventListener("click", (e) => {
    const b = e.target.closest("[data-foto]");
    if (!b) return;
    const i = +b.dataset.foto;
    pp.querySelector(".pp-main").innerHTML = WIDOKI.pic(p, zdj[i], i, 'decoding="async"');
    pp.querySelectorAll("[data-foto]").forEach((x) => x.classList.toggle("on", x === b));
  });
}

document.body.addEventListener("click", (e) => {
  // closest(): działa też, gdy przeglądarka tłumaczy stronę i owija tekst przycisku w <font>
  const id = e.target.closest("[data-id]")?.dataset.id;
  if (!id) return;
  koszyk[id] = (koszyk[id] || 0) + 1;
  zapisz();
  odswiez();
  toast("Added to cart ✓");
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
    ${s.dostawa ? `<div><small>Add ${zl(brakuje)} more for free shipping</small></div>` : ""}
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
  $("summary2").innerHTML = podsumowanieHTML();
  $("toCheckout").disabled = $("payOnline").disabled = !lista.length;
}

$("cartList").addEventListener("click", (e) => {
  const { plus, minus } = e.target.closest("[data-plus],[data-minus]")?.dataset || {};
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
if (new URLSearchParams(location.search).get("platnosc") === "ok") {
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
