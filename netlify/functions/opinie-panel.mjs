// Panel /zamowienia.html → zakładka „Opinie” (tylko z hasłem ADMIN_HASLO).
// GET                               → wszystkie opinie (także ukryte)
// POST {produkt, id, ukryta}        → ukryj / pokaż opinię
// POST {prosba: "pi_..."}           → wyślij klientowi prośbę o opinię teraz
import crypto from "node:crypto";
import { getStore } from "@netlify/blobs";
import O from "../../opinie.js";
import sklep from "../../produkty.js";

const json = (status, obj) => new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
const zgodne = (a, b) => {
  const h = (s) => crypto.createHash("sha256").update(String(s)).digest();
  return crypto.timingSafeEqual(h(a), h(b));
};

export default async (req) => {
  const haslo = process.env.ADMIN_HASLO;
  if (!haslo) return json(500, { error: "Ustaw hasło panelu: w Netlify dodaj zmienną ADMIN_HASLO i wdróż ponownie." });
  if (!zgodne(req.headers.get("x-haslo") || "", haslo)) return json(401, { error: "Złe hasło" });

  try {
    const store = getStore({ name: "opinie", consistency: "strong" });
    if (req.method === "GET") {
      const wszystkie = [];
      for (const p of sklep.PRODUKTY) {
        for (const o of await O.listaProduktu(store, p.id)) wszystkie.push({ ...o, nazwa: p.nazwa, nr: "PF-" + o.platnosc.slice(-6).toUpperCase() });
      }
      wszystkie.sort((a, b) => (b.zmieniona || b.data).localeCompare(a.zmieniona || a.data));
      return json(200, { opinie: wszystkie, dni: O.DNI_PO_WYSYLCE });
    }
    if (req.method !== "POST") return json(405, { error: "" });
    const d = await req.json().catch(() => ({}));

    if (d.prosba) {
      if (!/^pi_[A-Za-z0-9]+$/.test(d.prosba)) return json(400, { error: "Złe dane" });
      await O.wyslijProsbe(d.prosba, { reczna: true });
      return json(200, { ok: true });
    }

    if (!/^\d{1,5}$/.test(String(d.produkt)) || typeof d.id !== "string") return json(400, { error: "Złe dane" });
    const lista = await O.listaProduktu(store, d.produkt);
    const o = lista.find((x) => x.id === d.id);
    if (!o) return json(404, { error: "Nie ma takiej opinii" });
    o.ukryta = d.ukryta === true;
    await store.setJSON(`p/${d.produkt}`, lista);
    await O.przeliczPodsumowanie(store);
    return json(200, { ok: true });
  } catch (e) {
    console.error("Panel opinii:", e);
    return json(502, { error: e.message || "Błąd" });
  }
};
