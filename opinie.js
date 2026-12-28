// ============================================================
//  OPINIE KLIENTÓW (wspólny kod dla funkcji Netlify, klienci go nie widzą)
//  - Opinię może wystawić tylko klient, który zapłacił: dostaje mailem link
//    z podpisem (token), którego nie da się podrobić.
//  - Opinie są zapisane w Netlify Blobs (darmowa baza w Netlify, bez nowego konta).
//  - Prośba o opinię idzie sama, SKLEP.opinieDniPoWysylce dni po wysłaniu
//    numeru śledzenia (funkcja opinie-prosby, codziennie).
// ============================================================
const crypto = require("crypto");
const { PRODUKTY, SKLEP } = require("./produkty.js");
const M = require("./maile.js");

const DNI_PO_WYSYLCE = SKLEP.opinieDniPoWysylce || 18;
const strona = () => process.env.URL || SKLEP.domena || "https://thepurrfamily.com";
const kluczStripe = () => (process.env.STRIPE_SECRET_KEY || "").trim();

// --- Podpis linku do opinii: bez niego nikt nie wystawi opinii za kogoś innego ---
function token(platnosc) {
  const sekret = (process.env.OPINIE_SEKRET || kluczStripe()).trim();
  if (!sekret) throw new Error("Brak STRIPE_SECRET_KEY w Netlify");
  return crypto.createHmac("sha256", "opinie|" + sekret).update(String(platnosc)).digest("base64url").slice(0, 24);
}
function poprawnyToken(platnosc, t) {
  if (!/^pi_[A-Za-z0-9]+$/.test(platnosc || "") || typeof t !== "string") return false;
  const a = Buffer.from(token(platnosc)), b = Buffer.from(t);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
const linkOpinii = (platnosc) => `${strona()}/opinia.html?z=${platnosc}&t=${token(platnosc)}`;
const linkRezygnacji = (platnosc) => `${linkOpinii(platnosc)}&stop=1`;

// --- Stripe ---
async function stripe(sciezka, body) {
  const r = await fetch(`https://api.stripe.com/v1/${sciezka}`, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `Bearer ${kluczStripe()}`, ...(body && { "Content-Type": "application/x-www-form-urlencoded" }) },
    body,
  });
  const d = await r.json();
  if (!r.ok) throw new Error(d.error?.message || "Błąd Stripe");
  return d;
}
async function zamowienie(platnosc) {
  const { data } = await stripe(`checkout/sessions?payment_intent=${platnosc}&limit=1&expand[]=data.payment_intent`);
  const s = data[0];
  if (!s || s.payment_status !== "paid") return null;
  let ids = String(s.metadata?.produkty || "").split(",").filter(Boolean).map((x) => x.split(":")[0]);
  if (!ids.length) {
    const li = await stripe(`checkout/sessions/${s.id}/line_items?limit=100`);
    ids = li.data.map((x) => PRODUKTY.find((p) => p.nazwa === x.description)?.id).filter(Boolean).map(String);
  }
  const produkty = [...new Set(ids)].map((id) => PRODUKTY.find((p) => String(p.id) === id)).filter(Boolean);
  const pi = typeof s.payment_intent === "object" ? s.payment_intent : null;
  const imie = s.collected_information?.shipping_details?.name || s.customer_details?.name || "";
  return { s, pi, produkty, imie, email: s.customer_details?.email || "", kraj: s.collected_information?.shipping_details?.address?.country || s.customer_details?.address?.country || "" };
}
const ustawMetadane = (platnosc, pola) => {
  const f = new URLSearchParams();
  for (const [k, v] of Object.entries(pola)) f.append(`metadata[${k}]`, v);
  return stripe(`payment_intents/${platnosc}`, f);
};

// --- Zapis opinii (store = Netlify Blobs, nazwa "opinie") ---
// Klucz "p/<id produktu>" = lista opinii tego produktu. "podsumowanie" = średnia dla każdego produktu.
const czysc = (s, n) => String(s ?? "").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "").replace(/\n{3,}/g, "\n\n").trim().slice(0, n);
const domyslnyPodpis = (pelne) => {
  const [a = "", b = ""] = String(pelne || "").trim().split(/\s+/);
  return czysc(a ? a + (b ? " " + b[0].toUpperCase() + "." : "") : "Verified buyer", 40);
};

async function listaProduktu(store, id) {
  return (await store.get(`p/${id}`, { type: "json" })) || [];
}
async function przeliczPodsumowanie(store) {
  const sum = {};
  for (const p of PRODUKTY) {
    const widoczne = (await listaProduktu(store, p.id)).filter((o) => !o.ukryta);
    if (widoczne.length) sum[p.id] = { srednia: zaokr(widoczne.reduce((s, o) => s + o.gwiazdki, 0) / widoczne.length), liczba: widoczne.length };
  }
  await store.setJSON("podsumowanie", sum);
  return sum;
}
const zaokr = (n) => Math.round(n * 10) / 10;

// Opinie widoczne dla wszystkich (bez numerów płatności)
function publiczne(lista) {
  const widoczne = lista.filter((o) => !o.ukryta).sort((a, b) => b.data.localeCompare(a.data));
  return {
    liczba: widoczne.length,
    srednia: widoczne.length ? zaokr(widoczne.reduce((s, o) => s + o.gwiazdki, 0) / widoczne.length) : 0,
    opinie: widoczne.map(({ gwiazdki, tekst, podpis, kraj, data, zmieniona }) => ({ gwiazdki, tekst, podpis, kraj, data, zmieniona: zmieniona || null })),
  };
}

async function zapiszOpinie(store, { zam, platnosc, produkt, gwiazdki, tekst, podpis }) {
  const lista = await listaProduktu(store, produkt);
  const id = `${platnosc}-${produkt}`;
  const stara = lista.find((o) => o.id === id);
  const teraz = new Date().toISOString().slice(0, 10);
  const nowa = {
    id, platnosc, produkt: Number(produkt), gwiazdki, tekst, podpis, kraj: zam.kraj,
    data: stara?.data || teraz, ...(stara && { zmieniona: teraz }), ukryta: stara?.ukryta || false,
  };
  await store.setJSON(`p/${produkt}`, stara ? lista.map((o) => (o.id === id ? nowa : o)) : [...lista, nowa]);
  return { nowa, poprawiona: !!stara };
}

// --- Wysyłka próśb o opinię ---
async function wyslijProsbe(platnosc, { reczna = false } = {}) {
  const zam = await zamowienie(platnosc);
  if (!zam || !zam.email) throw new Error("Nie ma takiego opłaconego zamówienia z adresem e-mail");
  const md = zam.pi?.metadata || {};
  if (md.opinia_prosba === "nie") throw new Error("Klient zrezygnował z prośby o opinię");
  if (md.opinia_prosba && !reczna) return false;
  const m = M.mailProsbaOpinia({ imieKlienta: zam.imie, nr: M.numerZamowienia(zam.s), produkty: zam.produkty, link: linkOpinii(platnosc) });
  await M.wyslij({ do: zam.email, ...m, klucz: `opinia-${platnosc}` });
  await ustawMetadane(platnosc, { opinia_prosba: new Date().toISOString().slice(0, 10) });
  return true;
}

// Codziennie: zamówienia, którym wysłano numer śledzenia co najmniej DNI_PO_WYSYLCE dni temu
async function wyslijZaplanowane() {
  const od = Math.floor(Date.now() / 1000) - 90 * 86400;
  const doWyslania = [];
  let po = "";
  for (let strona = 0; strona < 10; strona++) {
    const q = `checkout/sessions?limit=100&status=complete&created[gte]=${od}&expand[]=data.payment_intent.latest_charge${po}`;
    const { data, has_more } = await stripe(q);
    for (const s of data) {
      const pi = typeof s.payment_intent === "object" ? s.payment_intent : null;
      if (!pi || s.payment_status !== "paid" || !s.customer_details?.email) continue;
      const md = pi.metadata || {};
      if (md.opinia_prosba || !md.sledzenie_wyslano) continue;
      if (pi.latest_charge?.refunded) continue;
      const dni = (Date.now() - Date.parse(md.sledzenie_wyslano)) / 86400000;
      if (dni >= DNI_PO_WYSYLCE) doWyslania.push(pi.id);
    }
    if (!has_more || !data.length) break;
    po = `&starting_after=${data[data.length - 1].id}`;
  }
  const wynik = { wyslane: 0, bledy: 0 };
  for (const platnosc of doWyslania) {
    try { if (await wyslijProsbe(platnosc)) wynik.wyslane++; }
    catch (e) { wynik.bledy++; console.error("Prośba o opinię", platnosc, e.message); }
  }
  return wynik;
}

module.exports = {
  DNI_PO_WYSYLCE, token, poprawnyToken, linkOpinii, linkRezygnacji, zamowienie, ustawMetadane,
  czysc, domyslnyPodpis, listaProduktu, przeliczPodsumowanie, publiczne, zapiszOpinie,
  wyslijProsbe, wyslijZaplanowane,
};
