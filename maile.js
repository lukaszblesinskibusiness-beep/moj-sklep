// ============================================================
//  AUTOMATYCZNE MAILE DO KLIENTÓW (po angielsku, bo sklep jest po angielsku)
//  Wysyłka przez Resend (resend.com, darmowe 3000 maili/mies.).
//  Ustawienia w Netlify → Environment variables:
//    RESEND_API_KEY  klucz z resend.com (API Keys)
//    MAIL_OD         nadawca z Twojej domeny, np. The Purr Family <hello@thepurrfamily.com>
//  Treść maili zmieniasz poniżej, w funkcjach mailPotwierdzenie, mailSledzenie, mailKoszyk, mailProsbaOpinia.
// ============================================================
const { PRODUKTY, SKLEP } = require("./produkty.js");

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const kasa = (n, w = SKLEP.waluta || "eur") => Number(n).toLocaleString("en-IE", { style: "currency", currency: w.toUpperCase() });
const imie = (pelne) => esc(String(pelne || "").trim().split(/\s+/)[0] || "there");
const kraj = (k) => { try { return k ? new Intl.DisplayNames(["en"], { type: "region" }).of(k) : ""; } catch { return k; } };
const strona = () => process.env.URL || "https://thepurrfamily.com";

// Wspólny wygląd maila
function szablon(tytul, tresc) {
  return `<!DOCTYPE html><html><body style="margin:0;background:#f6f1ea;font-family:Arial,Helvetica,sans-serif;color:#2b2b2b">
  <div style="max-width:560px;margin:0 auto;padding:24px 16px">
    <div style="font-size:22px;font-weight:bold;margin-bottom:16px">🐾 ${esc(SKLEP.nazwa)}</div>
    <div style="background:#fff;border-radius:14px;padding:24px;line-height:1.55;font-size:15px">
      <h1 style="font-size:20px;margin:0 0 12px">${tytul}</h1>
      ${tresc}
    </div>
    <p style="font-size:12px;color:#777;margin-top:16px;line-height:1.5">
      Questions? Just reply to this email or write to <a href="mailto:${esc(SKLEP.email)}" style="color:#777">${esc(SKLEP.email)}</a>.<br>
      <a href="${strona()}/dostawa.html" style="color:#777">Shipping</a> · <a href="${strona()}/zwroty.html" style="color:#777">Returns</a> · <a href="${strona()}/faq.html" style="color:#777">FAQ</a>
    </p>
  </div></body></html>`;
}
const przycisk = (href, tekst) =>
  `<p style="margin:20px 0"><a href="${esc(href)}" style="background:#d9622b;color:#fff;text-decoration:none;padding:12px 20px;border-radius:10px;font-weight:bold;display:inline-block">${tekst}</a></p>`;

// Lista produktów z opisu płatności ("1:2,5:1" = produkt 1 × 2, produkt 5 × 1)
function pozycjeZMetadanych(tekst) {
  return String(tekst || "").split(",").filter(Boolean).map((x) => {
    const [id, ile] = x.split(":");
    const p = PRODUKTY.find((p) => String(p.id) === id);
    return { nazwa: p?.nazwa || `Product ${id}`, cena: p?.cena || 0, ile: Number(ile) || 1 };
  });
}
const tabela = (pozycje) => `<table style="width:100%;border-collapse:collapse;margin:12px 0">${pozycje.map((x) =>
  `<tr><td style="padding:6px 0;border-bottom:1px solid #eee">${esc(x.nazwa)} × ${x.ile}</td>
   <td style="padding:6px 0;border-bottom:1px solid #eee;text-align:right">${x.cena ? kasa(x.cena * x.ile) : ""}</td></tr>`).join("")}</table>`;

// 1) Potwierdzenie zamówienia (wysyłane automatycznie po opłaceniu)
function mailPotwierdzenie(s, { rezygnacja } = {}) {
  const nr = numerZamowienia(s);
  const adres = s.collected_information?.shipping_details || s.shipping_details || {};
  const a = adres.address || {};
  const linia = [adres.name, a.line1, a.line2, [a.postal_code, a.city].filter(Boolean).join(" "), a.state, kraj(a.country)].filter(Boolean).map(esc).join("<br>");
  return {
    temat: `Order confirmed: ${nr} 🐾`,
    html: szablon(`Thank you, ${imie(s.customer_details?.name || adres.name)}! Your order is confirmed.`, `
      <p>We have received your payment and we are preparing your order <b>${nr}</b>.</p>
      ${tabela(pozycjeZMetadanych(s.metadata?.koszyk || s.metadata?.produkty))}
      <p style="text-align:right;margin:0">Shipping: ${s.shipping_cost?.amount_total ? kasa(s.shipping_cost.amount_total / 100, s.currency) : "free"}<br>
      <b>Total paid: ${kasa(s.amount_total / 100, s.currency)}</b></p>
      ${linia ? `<p><b>Shipping to:</b><br>${linia}</p>` : ""}
      <p><b>What happens next?</b><br>
      1. We pack and ship your order within 1–3 business days.<br>
      2. We email you the tracking number as soon as the parcel is on its way.<br>
      3. Delivery usually takes 7–20 business days. If you ordered several toys, they may arrive in separate parcels.</p>
      <p>Your cat is going to love it! 😺</p>
      ${rezygnacja ? `<p style="font-size:12px;color:#777">About 2–3 weeks after shipping we will send you one email asking how your cat likes the toy.
      Don't want it? <a href="${esc(rezygnacja)}" style="color:#777">Click here</a> and we won't send it.</p>` : ""}`),
  };
}

// 2) Numer śledzenia (wysyłany z panelu, gdy wpiszesz numer)
function mailSledzenie({ imieKlienta, nr, numer }) {
  const link = `https://t.17track.net/en#nums=${encodeURIComponent(numer)}`;
  return {
    temat: `Your order ${nr} is on its way 📦`,
    html: szablon(`Good news, ${imie(imieKlienta)}! Your parcel has been shipped.`, `
      <p>Your order <b>${esc(nr)}</b> is on its way to you.</p>
      <p>Tracking number: <b>${esc(numer)}</b></p>
      ${przycisk(link, "Track my parcel")}
      <p style="font-size:13px;color:#666">Tracking can take 2–5 days to show the first update, so don't worry if it is empty at first.
      If you ordered several toys, they may arrive in separate parcels.</p>`),
  };
}

// 3) Porzucony koszyk (tylko gdy klient zaznaczył zgodę na przypomnienie)
function mailKoszyk({ pozycje, link }) {
  return {
    temat: "You left something in your cart 🐾",
    html: szablon("Your cat's new toys are still waiting!", `
      <p>You started an order but didn't finish it. No problem, we saved your cart for you:</p>
      ${tabela(pozycje)}
      ${przycisk(link, "Finish my order")}
      <p style="font-size:13px;color:#666">The link works for 30 days. You get this one-time reminder because you asked for it at checkout. We will not send you newsletters.</p>`),
  };
}

// 4) Powiadomienie dla Ciebie: nowe zamówienie do zrealizowania
function mailNoweZamowienie(s) {
  const nr = numerZamowienia(s);
  return {
    temat: `🛒 Nowe zamówienie ${nr}: ${kasa(s.amount_total / 100, s.currency)}`,
    html: szablon(`Nowe zamówienie ${nr}`, `
      ${tabela(pozycjeZMetadanych(s.metadata?.koszyk || s.metadata?.produkty))}
      <p><b>Razem: ${kasa(s.amount_total / 100, s.currency)}</b></p>
      ${przycisk(`${strona()}/zamowienia.html`, "Otwórz panel zamówień")}`),
  };
}

// 5) Prośba o opinię (sama, kilka dni po dostawie; albo z panelu przyciskiem)
function mailProsbaOpinia({ imieKlienta, nr, produkty, link }) {
  const lista = produkty.map((p) => `<li>${esc(p.nazwa)}</li>`).join("");
  return {
    temat: `How does your cat like it? ⭐ ${nr}`,
    html: szablon(`Hi ${imie(imieKlienta)}, how is your cat enjoying the new toy?`, `
      <p>Your order <b>${esc(nr)}</b> should have arrived by now. We'd love to know what your cat thinks of it:</p>
      <ul style="padding-left:18px">${lista}</ul>
      <p>It takes 1 minute: choose the stars and, if you like, write a few words. Your review helps other cat parents choose the right toy.</p>
      ${przycisk(link, "⭐ Write a review")}
      <p style="font-size:13px;color:#666">Has your parcel not arrived yet, or is something wrong? Just reply to this email and we'll help you right away.
      This is the only review request we send for this order.</p>`),
  };
}

// 6) Powiadomienie dla Ciebie: nowa opinia
function mailNowaOpinia({ produkt, gwiazdki, tekst, podpis, nr, poprawiona }) {
  return {
    temat: `${"⭐".repeat(gwiazdki)} ${poprawiona ? "Poprawiona opinia" : "Nowa opinia"}: ${produkt}`,
    html: szablon(`${poprawiona ? "Klient poprawił opinię" : "Nowa opinia klienta"} (${gwiazdki}/5)`, `
      <p><b>${esc(produkt)}</b> · zamówienie ${esc(nr)}</p>
      <p style="font-size:22px;margin:4px 0;color:#e0a100">${"★".repeat(gwiazdki)}<span style="color:#ccc">${"★".repeat(5 - gwiazdki)}</span></p>
      <p>${tekst ? esc(tekst).replace(/\n/g, "<br>") : "<i>(same gwiazdki, bez tekstu)</i>"}</p>
      <p style="color:#666">Podpis: ${esc(podpis)}</p>
      <p>Opinia jest już widoczna na stronie produktu. ${gwiazdki <= 3 ? "Słaba ocena? Napisz do klienta i zapytaj, co możesz poprawić." : ""}</p>
      ${przycisk(`${strona()}/zamowienia.html`, "Otwórz panel (zakładka Opinie)")}`),
  };
}

// Krótki numer zamówienia dla klienta, np. PF-3K9QZ2 (z końcówki płatności Stripe)
function numerZamowienia(s) {
  const id = (typeof s.payment_intent === "object" ? s.payment_intent?.id : s.payment_intent) || s.id || "";
  return "PF-" + id.slice(-6).toUpperCase();
}

// Wysyłka przez Resend. klucz = ochrona przed wysłaniem tego samego maila dwa razy (ważna 24 h).
async function wyslij({ do: odbiorca, temat, html, klucz }) {
  const apiKey = (process.env.RESEND_API_KEY || "").trim();
  const od = (process.env.MAIL_OD || "").trim();
  if (!apiKey || !od) throw new Error("Brak ustawień maili: dodaj w Netlify RESEND_API_KEY i MAIL_OD, potem Trigger deploy.");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      ...(klucz && { "Idempotency-Key": String(klucz).slice(0, 256) }),
    },
    body: JSON.stringify({ from: od, to: [odbiorca], reply_to: SKLEP.email, subject: temat, html }),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error("Resend: " + (d.message || d.error || r.status));
  return d;
}

module.exports = { wyslij, mailPotwierdzenie, mailSledzenie, mailKoszyk, mailNoweZamowienie, mailProsbaOpinia, mailNowaOpinia, numerZamowienia, pozycjeZMetadanych };
