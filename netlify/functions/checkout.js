// Tworzy bezpieczną stronę płatności Stripe.
// Ceny są liczone tutaj, na serwerze, z pliku produkty.js — klient nie może ich zmienić.
const { PRODUKTY, SKLEP } = require("../../produkty.js");

// Kraje, do których wysyłasz (kody ISO). Usuń te, do których nie wysyłasz.
const KRAJE = ["PL","DE","CZ","SK","LT","LV","EE","AT","NL","BE","LU","FR","IT","ES","PT","IE","DK","SE","FI","NO","CH","GB","HU","RO","BG","HR","SI","GR","CY","MT","US","CA","AU","NZ","UA"];

exports.handler = async (event) => {
  // Otwarcie adresu funkcji w przeglądarce (GET) = test: próbna płatność za 1 produkt.
  const test = event.httpMethod === "GET";
  if (!test && event.httpMethod !== "POST") return { statusCode: 405, body: "" };
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return json(500, { error: "Brak klucza Stripe (STRIPE_SECRET_KEY)" });
  if (key.trim().startsWith("pk_")) return json(500, { error: "W Netlify jest klucz publiczny (pk_...). Wpisz tajny klucz ze Stripe (sk_...) i wdróż ponownie." });

  let koszyk, email = "", przypomnienie = false;
  if (test) koszyk = { [PRODUKTY[0].id]: 1 };
  else try { ({ koszyk, email = "", przypomnienie = false } = JSON.parse(event.body || "{}")); } catch { return json(400, { error: "Złe dane" }); }
  email = String(email || "").trim().slice(0, 200);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) email = "";

  const pozycje = Object.entries(koszyk || {})
    .map(([id, ile]) => ({ p: PRODUKTY.find((x) => String(x.id) === String(id)), ile: Math.floor(Number(ile)) }))
    .filter((x) => x.p && x.ile > 0 && x.ile <= 99);
  if (!pozycje.length) return json(400, { error: "Pusty koszyk" });

  const suma = pozycje.reduce((s, x) => s + x.p.cena * x.ile, 0);
  const dostawa = suma >= SKLEP.darmowaDostawaOd ? 0 : SKLEP.kosztDostawy;
  const grosze = (zl) => Math.round(zl * 100);
  const waluta = SKLEP.waluta || "pln";
  const site = process.env.URL || `https://${event.headers.host}`;

  const f = new URLSearchParams();
  f.append("mode", "payment");
  f.append("success_url", `${site}/?platnosc=ok&sid={CHECKOUT_SESSION_ID}`);
  f.append("cancel_url", `${site}/`);
  f.append("locale", "auto");
  f.append("phone_number_collection[enabled]", "true");
  KRAJE.forEach((k, i) => f.append(`shipping_address_collection[allowed_countries][${i}]`, k));
  pozycje.forEach(({ p, ile }, i) => {
    f.append(`line_items[${i}][quantity]`, ile);
    f.append(`line_items[${i}][price_data][currency]`, waluta);
    f.append(`line_items[${i}][price_data][unit_amount]`, grosze(p.cena));
    f.append(`line_items[${i}][price_data][product_data][name]`, p.nazwa);
  });
  // Dla panelu zamówień: które produkty kupiono (id:ilość). Zestaw rozpisujemy na produkty,
  // żeby w panelu każdy miał swój link do AliExpress.
  const doZamowienia = {};
  pozycje.forEach(({ p, ile }) => (p.zestaw || [p.id]).forEach((id) => (doZamowienia[id] = (doZamowienia[id] || 0) + ile)));
  f.append("metadata[produkty]", Object.entries(doZamowienia).map(([id, ile]) => `${id}:${ile}`).join(","));
  // Dla maili do klienta: co klient widział w koszyku (zestaw jako jedna pozycja)
  f.append("metadata[koszyk]", pozycje.map(({ p, ile }) => `${p.id}:${ile}`).join(","));
  if (email) f.append("customer_email", email);
  // Porzucony koszyk: tylko gdy klient zaznaczył zgodę. Po 1 godzinie bez płatności
  // Stripe zamyka stronę płatności, a my wysyłamy jedno przypomnienie z linkiem (maile.js).
  if (email && przypomnienie === true) {
    f.append("metadata[przypomnienie]", "tak");
    f.append("after_expiration[recovery][enabled]", "true");
    f.append("expires_at", String(Math.floor(Date.now() / 1000) + 60 * 60));
  }
  f.append("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
  f.append("shipping_options[0][shipping_rate_data][display_name]", dostawa ? "Shipping" : "Free shipping");
  f.append("shipping_options[0][shipping_rate_data][fixed_amount][amount]", grosze(dostawa));
  f.append("shipping_options[0][shipping_rate_data][fixed_amount][currency]", waluta);

  let r, d;
  try {
    r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key.trim()}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: f,
    });
    d = await r.json();
  } catch (e) {
    console.error("Stripe niedostępny:", e);
    return json(502, { error: "Brak połączenia ze Stripe" });
  }
  if (!r.ok) {
    console.error("Błąd Stripe:", d.error);
    return json(502, { error: d.error?.message || "Błąd Stripe" });
  }
  if (test) return json(200, { ok: "Płatności działają", tryb: key.trim().startsWith("sk_live") ? "prawdziwe płatności" : "testowy" });
  return json(200, { url: d.url });
};

const json = (statusCode, obj) => ({ statusCode, headers: { "Content-Type": "application/json" }, body: JSON.stringify(obj) });
