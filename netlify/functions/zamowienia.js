// Panel zamówień dla właściciela sklepu (strona /zamowienia.html).
// Pokazuje opłacone zamówienia ze Stripe, adres klienta i link do oferty na AliExpress.
// Dostęp tylko po haśle z ustawienia ADMIN_HASLO w Netlify.
const crypto = require("crypto");
const { PRODUKTY } = require("../../produkty.js");
const { DOSTAWCY } = require("../../dostawcy.js");

exports.handler = async (event) => {
  const haslo = process.env.ADMIN_HASLO;
  const key = (process.env.STRIPE_SECRET_KEY || "").trim();
  if (!haslo) return json(500, { error: "Ustaw hasło panelu: w Netlify dodaj zmienną ADMIN_HASLO i wdróż ponownie." });
  if (!key) return json(500, { error: "Brak klucza Stripe (STRIPE_SECRET_KEY)" });
  if (!zgodne(event.headers["x-haslo"] || "", haslo)) return json(401, { error: "Złe hasło" });

  try {
    if (event.httpMethod === "GET") return json(200, { zamowienia: await lista(key), produkty: cennik() });
    if (event.httpMethod === "POST") {
      const { platnosc, nrAli, zwrot } = JSON.parse(event.body || "{}");
      if (!/^pi_[A-Za-z0-9]+$/.test(platnosc || "")) return json(400, { error: "Złe dane" });
      // Zwrot całej kwoty klientowi (przycisk „Zwróć pieniądze” w panelu)
      if (zwrot === true) {
        const f = new URLSearchParams({ payment_intent: platnosc });
        const r = await stripe(key, "refunds", f);
        return json(200, { ok: true, kwota: r.amount / 100, waluta: r.currency, status: r.status });
      }
      const f = new URLSearchParams();
      f.append("metadata[aliexpress_zamowienie]", String(nrAli || "").slice(0, 100));
      f.append("metadata[zrealizowano]", nrAli ? new Date().toISOString().slice(0, 10) : "");
      await stripe(key, `payment_intents/${platnosc}`, f);
      return json(200, { ok: true });
    }
    return json(405, { error: "" });
  } catch (e) {
    console.error("Panel zamówień:", e);
    return json(502, { error: e.message || "Błąd Stripe" });
  }
};

async function lista(key) {
  const q = "checkout/sessions?limit=50&status=complete&expand[]=data.payment_intent.latest_charge";
  const { data } = await stripe(key, q);
  const oplacone = data.filter((s) => s.payment_status === "paid");
  return Promise.all(
    oplacone.map(async (s) => {
      const pi = typeof s.payment_intent === "object" ? s.payment_intent : null;
      const c = s.customer_details || {};
      const wys = s.collected_information?.shipping_details || s.shipping_details || {};
      return {
        data: new Date(s.created * 1000).toISOString(),
        kwota: s.amount_total / 100,
        waluta: s.currency,
        platnosc: pi?.id || s.payment_intent || null,
        zwrot: pi?.latest_charge && typeof pi.latest_charge === "object" ? pi.latest_charge.refunded : false,
        nrAli: pi?.metadata?.aliexpress_zamowienie || "",
        zrealizowano: pi?.metadata?.zrealizowano || "",
        nrSledzenia: pi?.metadata?.nr_sledzenia || "",
        sledzenieWyslano: pi?.metadata?.sledzenie_wyslano || "",
        opiniaProsba: pi?.metadata?.opinia_prosba || "",
        klient: {
          imie: wys.name || c.name || "",
          email: c.email || "",
          telefon: c.phone || "",
          adres: wys.address || c.address || null,
        },
        pozycje: await pozycje(key, s),
      };
    })
  );
}

// Które produkty kupiono: z opisu zamówienia (nowe zamówienia) albo po nazwie (starsze)
async function pozycje(key, s) {
  let lista = [];
  if (s.metadata?.produkty) {
    lista = s.metadata.produkty.split(",").map((x) => {
      const [id, ile] = x.split(":");
      return { p: PRODUKTY.find((p) => String(p.id) === id), id, ile: Number(ile) || 1 };
    });
  } else {
    const { data } = await stripe(key, `checkout/sessions/${s.id}/line_items?limit=100`);
    lista = data.map((li) => {
      const p = PRODUKTY.find((p) => p.nazwa === li.description);
      return { p, id: p ? String(p.id) : null, ile: li.quantity, nazwa: li.description };
    });
  }
  return lista.map(({ p, id, ile, nazwa }) => ({
    nazwa: p?.nazwa || nazwa || `Produkt ${id}`,
    ile,
    aliexpress: DOSTAWCY[id]?.aliexpress || "",
    wariant: DOSTAWCY[id]?.wariant || "",
  }));
}

function cennik() {
  return PRODUKTY.map((p) => {
    const d = DOSTAWCY[p.id] || {};
    return { nazwa: p.nazwa, cena: p.cena, cenaZakupu: d.cenaZakupu || 0, aliexpress: d.aliexpress || "", sprawdzono: d.sprawdzono || "" };
  });
}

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
