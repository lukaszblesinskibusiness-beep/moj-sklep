// Publiczne opinie dla stron sklepu.
// GET ?produkt=5 → opinie jednego produktu (gwiazdki, tekst, podpis, data)
// GET            → średnia i liczba opinii każdego produktu (gwiazdki na kafelkach)
import { getStore } from "@netlify/blobs";
import O from "../../opinie.js";

const json = (status, obj) => new Response(JSON.stringify(obj), {
  status,
  headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=60" },
});

export default async (req) => {
  if (req.method !== "GET") return json(405, {});
  const produkt = new URL(req.url).searchParams.get("produkt");
  try {
    const store = getStore("opinie");
    if (produkt) {
      if (!/^\d{1,5}$/.test(produkt)) return json(400, {});
      return json(200, O.publiczne(await O.listaProduktu(store, produkt)));
    }
    return json(200, (await store.get("podsumowanie", { type: "json" })) || {});
  } catch (e) {
    console.error("Opinie:", e);
    return json(200, produkt ? { liczba: 0, srednia: 0, opinie: [] } : {});
  }
};
