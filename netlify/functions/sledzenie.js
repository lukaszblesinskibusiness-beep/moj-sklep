// Panel zamówień → przycisk „Wyślij numer śledzenia”.
// Zapisuje numer przy płatności w Stripe i wysyła klientowi mail z linkiem do śledzenia paczki.
const crypto = require("crypto");
const M = require("../../maile.js");

exports.handler = async (event) => {
  const haslo = process.env.ADMIN_HASLO;
  const key = (process.env.STRIPE_SECRET_KEY || "").trim();
  if (!haslo || !key) return json(500, { error: "Brak ADMIN_HASLO lub STRIPE_SECRET_KEY w Netlify" });
  if (!zgodne(event.headers["x-haslo"] || "", haslo)) return json(401, { error: "Złe hasło" });
  if (event.httpMethod !== "POST") return json(405, { error: "" });

  let platnosc, numer;
  try { ({ platnosc, numer } = JSON.parse(event.body || "{}")); } catch { return json(400, { error: "Złe dane" }); }
  numer = String(numer || "").trim().replace(/\s+/g, "").toUpperCase();
  if (!/^pi_[A-Za-z0-9]+$/.test(platnosc || "")) return json(400, { error: "Złe dane" });
  if (!/^[A-Z0-9-]{6,40}$/.test(numer)) return json(400, { error: "To nie wygląda na numer śledzenia (same litery i cyfry, np. LP00123456789CN)" });

  try {
    const { data } = await stripe(key, `checkout/sessions?payment_intent=${platnosc}&limit=1`);
    const s = data[0];
    const email = s?.customer_details?.email;
    if (!email) return json(400, { error: "To zamówienie nie ma adresu e-mail klienta" });
    const imieKlienta = s.collected_information?.shipping_details?.name || s.customer_details?.name || "";
    const m = M.mailSledzenie({ imieKlienta, nr: M.numerZamowienia(s), numer });
    await M.wyslij({ do: email, ...m, klucz: `sledzenie-${platnosc}-${numer}` });
    const f = new URLSearchParams();
    f.append("metadata[nr_sledzenia]", numer.slice(0, 100));
    f.append("metadata[sledzenie_wyslano]", new Date().toISOString().slice(0, 10));
    await stripe(key, `payment_intents/${platnosc}`, f);
    return json(200, { ok: true, email });
  } catch (e) {
    console.error("Śledzenie:", e);
    return json(502, { error: e.message || "Błąd" });
  }
};

async function stripe(key, sciezka, body) {
  const r = await fetch(`https://api.stripe.com/v1/${sciezka}`, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `Bearer ${key}`, ...(body && { "Content-Type": "application/x-www-form-urlencoded" }) },
    body,
  });
  const d = await r.json();
  if (!r.ok) throw new Error(d.error?.message || "Błąd Stripe");
  return d;
}
const zgodne = (a, b) => {
  const h = (s) => crypto.createHash("sha256").update(String(s)).digest();
  return crypto.timingSafeEqual(h(a), h(b));
};
const json = (statusCode, obj) => ({ statusCode, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }, body: JSON.stringify(obj) });
