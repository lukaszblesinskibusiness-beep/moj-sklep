const zl = (n) => WIDOKI.cena(n, SKLEP.waluta);
const $ = (id) => document.getElementById(id);
const pic = (p) => WIDOKI.pic(p);

const danePr = (p, ile = 1) => ({ id: p.id, nazwa: p.nazwa, cena: p.cena, ile });
const sledzZ = (...a) => window.sledz && window.sledz(...a);

let koszyk = JSON.parse(localStorage.getItem("koszyk") || "{}");
const zapisz = () => localStorage.setItem("koszyk", JSON.stringify(koszyk));

// Nazwa sklepu i kontakt
$("logo").textContent = SKLEP.nazwa;
document.querySelectorAll(".shop-name").forEach((e) => (e.textContent = SKLEP.nazwa));
$("year").textContent = new Date().getFullYear();
$("footEmail").textContent = SKLEP.email;
$("footEmail").href = "mailto:" + SKLEP.email;

// Lista produktów (na stronie głównej; gotowa lista jest już w HTML dla Google, tu ją odświeżamy)
if ($("products") && !$("products").children.length) $("products").innerHTML = PRODUKTY.map((p, i) => WIDOKI.karta(p, SKLEP.waluta, i)).join("");

// Stare linki (#produkt-1) prowadzą teraz do osobnych stron produktów
const stary = location.hash.match(/^#produkt-(\d+)$/);
const staryProdukt = stary && PRODUKTY.find((x) => x.id == stary[1]);
if (staryProdukt) location.replace(WIDOKI.adres(staryProdukt));

// Strona produktu: przełączanie zdjęć w galerii
const pp = document.querySelector("[data-produkt]");
if (pp) {
  const p = PRODUKTY.find((x) => x.id == pp.dataset.produkt);
  const zdj = p.zdjecia && p.zdjecia.length ? p.zdjecia : [p.obrazek];
  sledzZ("ViewContent", { wartosc: p.cena, waluta: SKLEP.waluta, produkty: [danePr(p)] });
  pp.addEventListener("click", (e) => {
    const b = e.target.closest("[data-foto]");
    if (!b) return;
    const i = +b.dataset.foto;
    pp.querySelector(".pp-main").innerHTML = WIDOKI.pic({ ...p, seo: pp.dataset.alt ? { fraza: pp.dataset.alt } : null }, zdj[i], i, 'decoding="async"', 960);
    pp.querySelectorAll("[data-foto]").forEach((x) => x.classList.toggle("on", x === b));
  });
}

// Strona produktu: przewidywana data dostawy (7–20 dni roboczych od dziś)
const eta = document.querySelector("[data-eta]");
if (eta) {
  const poDniach = (ile) => {
    const d = new Date();
    while (ile > 0) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() % 6) ile--; // pomija sobotę (6) i niedzielę (0)
    }
    return d.toLocaleDateString(document.documentElement.lang || "en-GB", { day: "numeric", month: "short" });
  };
  const pokazDaty = () => (eta.textContent = `${poDniach(7)} – ${poDniach(20)}`);
  pokazDaty();
  document.addEventListener("jezyk", pokazDaty); // po zmianie języka daty w nowym formacie
}

// Strona produktu na telefonie: pasek „Add to cart” na dole, gdy główny przycisk zniknie z ekranu
const buybar = $("buybar");
const glownyPrzycisk = document.querySelector(".pp-info .add.primary");
if (buybar && glownyPrzycisk && "IntersectionObserver" in window) {
  new IntersectionObserver(([w]) => {
    buybar.hidden = w.isIntersecting;
    document.body.classList.toggle("z-paskiem", !w.isIntersecting);
  }).observe(glownyPrzycisk);
}

// ---- Opinie klientów (prawdziwe, od kupujących; zapisane w Netlify) ----
const gwMini = (el, { srednia, liczba }) => {
  el.innerHTML = `${WIDOKI.gwiazdki(srednia)} <b>${srednia.toFixed(1)}</b> <span>(${liczba} review${liczba === 1 ? "" : "s"})</span>`;
  el.hidden = false;
};
const KRAJ = (() => { try { return new Intl.DisplayNames(["en"], { type: "region" }); } catch { return null; } })();
const dataOpinii = (d) => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

async function wczytajOpinie() {
  const sekcja = document.querySelector("[data-opinie]");
  try {
    if (!sekcja) {
      // Strona główna: gwiazdki na kafelkach
      if (!document.querySelector("[data-gw]")) return;
      const sum = await (await fetch("/.netlify/functions/opinie")).json();
      document.querySelectorAll("[data-gw]").forEach((el) => sum[el.dataset.gw] && gwMini(el, sum[el.dataset.gw]));
      return;
    }
    const id = sekcja.dataset.opinie;
    const d = await (await fetch(`/.netlify/functions/opinie?produkt=${encodeURIComponent(id)}`)).json();
    if (!d.liczba) return;
    document.querySelectorAll(`[data-gw="${id}"]`).forEach((el) => gwMini(el, d));
    const rozklad = [5, 4, 3, 2, 1].map((n) => {
      const ile = d.opinie.filter((o) => o.gwiazdki === n).length;
      return `<div class="op-pasek"><span>${n} ★</span><i><b style="width:${(ile / d.liczba) * 100}%"></b></i><span>${ile}</span></div>`;
    }).join("");
    const e = WIDOKI.esc;
    sekcja.querySelector(".op-lista").innerHTML = `
      <div class="op-suma">
        <div class="op-srednia"><b>${d.srednia.toFixed(1)}</b>${WIDOKI.gwiazdki(d.srednia)}<span>${d.liczba} review${d.liczba === 1 ? "" : "s"}</span></div>
        <div class="op-rozklad">${rozklad}</div>
      </div>
      ${d.opinie.map((o) => `
      <article class="op">
        <div class="op-gora">${WIDOKI.gwiazdki(o.gwiazdki)} <b>${e(o.podpis)}</b>${o.kraj && KRAJ ? `<span>· ${e(KRAJ.of(o.kraj))}</span>` : ""}
          <span class="op-zweryfikowany">✔ Verified buyer</span></div>
        ${o.tekst ? `<p>${e(o.tekst).replace(/\n/g, "<br>")}</p>` : ""}
        <time datetime="${e(o.data)}">${dataOpinii(o.data)}${o.zmieniona ? " · edited" : ""}</time>
      </article>`).join("")}`;
    dodajOcenyDlaGoogle(d);
  } catch (err) {
    console.warn("Opinie:", err);
  }
}

// Dane strukturalne: dopisujemy prawdziwe oceny do produktu (Google pokazuje wtedy gwiazdki w wynikach)
function dodajOcenyDlaGoogle(d) {
  const skrypt = [...document.querySelectorAll('script[type="application/ld+json"]')].find((s) => /"@type":"Product"/.test(s.textContent));
  if (!skrypt) return;
  const ld = JSON.parse(skrypt.textContent);
  ld.aggregateRating = { "@type": "AggregateRating", ratingValue: d.srednia, reviewCount: d.liczba, bestRating: 5, worstRating: 1 };
  ld.review = d.opinie.slice(0, 10).map((o) => ({
    "@type": "Review",
    author: { "@type": "Person", name: o.podpis },
    datePublished: o.data,
    reviewRating: { "@type": "Rating", ratingValue: o.gwiazdki, bestRating: 5, worstRating: 1 },
    ...(o.tekst && { reviewBody: o.tekst }),
  }));
  skrypt.textContent = JSON.stringify(ld).replace(/</g, "\\u003c");
}
wczytajOpinie();

document.body.addEventListener("click", (e) => {
  // closest(): działa też, gdy przeglądarka tłumaczy stronę i owija tekst przycisku w <font>
  const id = e.target.closest("[data-id]")?.dataset.id;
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
// dobrane tak, żeby klient zbliżył się do darmowej dostawy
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
      <div class="info">${p.nazwa}<br><small>${zl(p.cena)}${p.zestaw ? ` · save ${zl(WIDOKI.oszczednosc(p))}` : ""}</small></div>
      <button class="add" data-id="${p.id}">+ Add</button>
    </div>`).join("");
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
