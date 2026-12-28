// Strona /opinia.html: klient wystawia opinię przez link z maila.
// GET  ?z=pi_...&t=podpis         → co kupił klient i jego wcześniejsze opinie
// POST {z, t, opinie:[...]}        → zapis opinii (gwiazdki 1–5, tekst, podpis)
// POST {z, t, stop:true}           → klient nie chce maila z prośbą o opinię
import { getStore } from "@netlify/blobs";
import O from "../../opinie.js";
import M from "../../maile.js";
import sklep from "../../produkty.js";

const json = (status, obj) => new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
const zdjecie = (p) => {
  const z = (p.zdjecia && p.zdjecia[0]) || p.obrazek || "";
  return /^https?:/.test(z) ? z : z ? "/" + z.replace(/^\//, "") : "";
};

export default async (req) => {
  const url = new URL(req.url);
  let dane = {};
  if (req.method === "POST") { try { dane = await req.json(); } catch { return json(400, { error: "Bad request" }); } }
  else if (req.method === "GET") dane = { z: url.searchParams.get("z"), t: url.searchParams.get("t") };
  else return json(405, { error: "" });

  const platnosc = String(dane.z || "");
  if (!O.poprawnyToken(platnosc, dane.t)) return json(403, { error: "This review link is not valid. Please use the link from our email." });

  try {
    const store = getStore({ name: "opinie", consistency: "strong" });

    if (dane.stop === true) {
      const zam = await O.zamowienie(platnosc);
      if (zam && !zam.pi?.metadata?.opinia_prosba) await O.ustawMetadane(platnosc, { opinia_prosba: "nie" });
      return json(200, { ok: true });
    }

    const zam = await O.zamowienie(platnosc);
    if (!zam) return json(404, { error: "We couldn't find this order." });

    if (req.method === "GET") {
      const opinie = {};
      for (const p of zam.produkty) {
        const o = (await O.listaProduktu(store, p.id)).find((x) => x.platnosc === platnosc);
        if (o) opinie[p.id] = { gwiazdki: o.gwiazdki, tekst: o.tekst, podpis: o.podpis };
      }
      return json(200, {
        nr: M.numerZamowienia(zam.s),
        podpis: O.domyslnyPodpis(zam.imie),
        produkty: zam.produkty.map((p) => ({ id: p.id, nazwa: p.nazwa, zdjecie: zdjecie(p) })),
        opinie,
      });
    }

    // POST: zapis
    const wpisy = Array.isArray(dane.opinie) ? dane.opinie.slice(0, 20) : [];
    const zapisane = [];
    for (const w of wpisy) {
      const p = zam.produkty.find((x) => String(x.id) === String(w.produkt));
      const gwiazdki = Math.round(Number(w.gwiazdki));
      if (!p || !(gwiazdki >= 1 && gwiazdki <= 5)) continue;
      const tekst = O.czysc(w.tekst, 1500);
      const podpis = O.czysc(w.podpis, 40) || O.domyslnyPodpis(zam.imie);
      const { poprawiona } = await O.zapiszOpinie(store, { zam, platnosc, produkt: p.id, gwiazdki, tekst, podpis });
      zapisane.push({ produkt: p.nazwa, gwiazdki, tekst, podpis, poprawiona });
    }
    if (!zapisane.length) return json(400, { error: "Please choose the stars (1 to 5) for at least one toy." });
    await O.przeliczPodsumowanie(store);

    // Powiadomienie dla właściciela. Błąd tutaj nie blokuje zapisu opinii.
    for (const z of zapisane) {
      try {
        const m = M.mailNowaOpinia({ ...z, nr: M.numerZamowienia(zam.s) });
        await M.wyslij({ do: sklep.SKLEP.email, ...m });
      } catch (e) { console.error("Powiadomienie o opinii:", e.message); }
    }
    return json(200, { ok: true, zapisane: zapisane.length });
  } catch (e) {
    console.error("Opinia:", e);
    return json(502, { error: "Something went wrong. Please try again in a moment." });
  }
};
