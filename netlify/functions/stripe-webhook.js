// Stripe wywołuje ten adres sam, gdy coś się dzieje z płatnością:
//  - checkout.session.completed → mail z potwierdzeniem do klienta + powiadomienie do Ciebie
//  - checkout.session.expired   → przypomnienie o porzuconym koszyku (tylko gdy klient się zgodził)
// Ustawienie w Stripe: Developers → Webhooks → Add endpoint → https://<sklep>/.netlify/functions/stripe-webhook
// Sekret podpisu (whsec_...) wpisz w Netlify jako STRIPE_WEBHOOK_SECRET.
const crypto = require("crypto");
const { SKLEP } = require("../../produkty.js");
const M = require("../../maile.js");
const O = require("../../opinie.js");

exports.handler = async (event) => {
  if (event.httpMethod === "GET") return tekst(200, stan());
  if (event.httpMethod !== "POST") return tekst(405, "");
  const sekret = (process.env.STRIPE_WEBHOOK_SECRET || "").trim();
  if (!sekret) return tekst(500, "Brak STRIPE_WEBHOOK_SECRET");

  const body = event.isBase64Encoded ? Buffer.from(event.body || "", "base64").toString("utf8") : event.body || "";
  const podpis = event.headers["stripe-signature"] || event.headers["Stripe-Signature"] || "";
  if (!poprawnyPodpis(body, podpis, sekret)) return tekst(400, "Zły podpis");

  let ev;
  try { ev = JSON.parse(body); } catch { return tekst(400, "Złe dane"); }
  const s = ev.data?.object || {};

  try {
    if (ev.type === "checkout.session.completed" && s.payment_status === "paid") await oplacone(s);
    if (ev.type === "checkout.session.async_payment_succeeded") await oplacone(s);
    if (ev.type === "checkout.session.expired") await porzucone(s);
  } catch (e) {
    // Błąd 500 = Stripe spróbuje ponownie później (do 3 dni). Podwójnych maili nie będzie dzięki kluczowi.
    console.error("Webhook:", ev.type, e.message);
    return tekst(500, e.message);
  }
  return tekst(200, "ok");
};

async function oplacone(s) {
  const email = s.customer_details?.email;
  if (email) {
    let rezygnacja = "";
    try { if (typeof s.payment_intent === "string") rezygnacja = O.linkRezygnacji(s.payment_intent); } catch {}
    const m = M.mailPotwierdzenie(s, { rezygnacja });
    await M.wyslij({ do: email, ...m, klucz: `potwierdzenie-${s.id}` });
  }
  // Powiadomienie dla właściciela. Błąd tutaj nie blokuje maila do klienta.
  try {
    const m = M.mailNoweZamowienie(s);
    await M.wyslij({ do: SKLEP.email, ...m, klucz: `nowe-${s.id}` });
  } catch (e) { console.error("Powiadomienie dla sklepu:", e.message); }
}

async function porzucone(s) {
  if (s.metadata?.przypomnienie !== "tak") return; // brak zgody klienta = brak maila
  const email = s.customer_email || s.customer_details?.email;
  const link = s.after_expiration?.recovery?.url;
  if (!email || !link) return;
  // Nie przypominaj, jeśli klient w międzyczasie zapłacił w innym oknie
  if (await kupilWOstatniejDobie(email)) return;
  const m = M.mailKoszyk({ pozycje: M.pozycjeZMetadanych(s.metadata?.koszyk || s.metadata?.produkty), link });
  // Najwyżej jedno przypomnienie dziennie na adres e-mail
  const dzien = new Date().toISOString().slice(0, 10);
  await M.wyslij({ do: email, ...m, klucz: `koszyk-${email.toLowerCase()}-${dzien}` });
}

async function kupilWOstatniejDobie(email) {
  const key = (process.env.STRIPE_SECRET_KEY || "").trim();
  if (!key) return false;
  const od = Math.floor(Date.now() / 1000) - 86400;
  const q = new URLSearchParams({ limit: "10", status: "complete", "created[gte]": String(od), "customer_details[email]": email });
  try {
    const r = await fetch(`https://api.stripe.com/v1/checkout/sessions?${q}`, { headers: { Authorization: `Bearer ${key}` } });
    const d = await r.json();
    return r.ok && (d.data || []).length > 0;
  } catch { return false; }
}

// Sprawdzenie, że wiadomość naprawdę przyszła od Stripe (podpis HMAC SHA-256, max 5 minut)
function poprawnyPodpis(body, naglowek, sekret) {
  const czesci = {};
  const v1 = [];
  for (const kv of naglowek.split(",")) {
    const [k, v] = kv.split("=");
    if (k === "t") czesci.t = v;
    if (k === "v1") v1.push(v);
  }
  if (!czesci.t || !v1.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(czesci.t)) > 300) return false;
  const oczekiwany = crypto.createHmac("sha256", sekret).update(`${czesci.t}.${body}`).digest("hex");
  return v1.some((x) => x.length === oczekiwany.length && crypto.timingSafeEqual(Buffer.from(x), Buffer.from(oczekiwany)));
}

// Otwarcie adresu w przeglądarce pokazuje, czy wszystko jest ustawione (bez pokazywania kluczy)
function stan() {
  const brak = ["STRIPE_WEBHOOK_SECRET", "RESEND_API_KEY", "MAIL_OD", "STRIPE_SECRET_KEY"].filter((k) => !(process.env[k] || "").trim());
  return brak.length ? `Brakuje ustawień w Netlify: ${brak.join(", ")}` : "Maile działają: wszystkie ustawienia są wpisane.";
}

const tekst = (statusCode, body) => ({ statusCode, headers: { "Content-Type": "text/plain; charset=utf-8" }, body });
