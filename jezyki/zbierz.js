// ============================================================
//  Zbiera wszystkie angielskie teksty sklepu i sprawdza słowniki.
//  Użycie (na komputerze z Node i Playwright):
//    node jezyki/zbierz.js
//  Wynik: jezyki/teksty.json (wszystkie teksty) i lista brakujących
//  tłumaczeń dla każdego języka. Brakujące teksty zostają po angielsku.
// ============================================================
const fs = require("fs");
const path = require("path");
const http = require("http");
const { chromium } = require("playwright");

const KORZEN = path.join(__dirname, "..");
const TYPY = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml" };

const serwer = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const plik = path.join(KORZEN, p);
  if (!plik.startsWith(KORZEN) || !fs.existsSync(plik)) return res.writeHead(404).end();
  res.writeHead(200, { "Content-Type": TYPY[path.extname(plik)] || "application/octet-stream" });
  fs.createReadStream(plik).pipe(res);
});

(async () => {
  await new Promise((r) => serwer.listen(0, r));
  const adres = `http://localhost:${serwer.address().port}`;
  const strony = ["/", "/404.html", "/dostawa.html", "/zwroty.html", "/faq.html", "/regulamin.html", "/privacy.html", "/impressum.html", "/opinia.html"];
  for (const d of fs.readdirSync(path.join(KORZEN, "toys"))) strony.push(`/toys/${d}/`);

  const przegladarka = await chromium.launch();
  const kontekst = await przegladarka.newContext({ locale: "en-GB" });
  await kontekst.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
  const strona = await kontekst.newPage();
  const klucze = new Set();
  const zbierz = async () => (await strona.evaluate(() => window.JEZYKI.zbierz())).forEach((k) => klucze.add(k));

  for (const s of strony) {
    await strona.goto(adres + s, { waitUntil: "domcontentloaded" });
    await strona.waitForTimeout(150);
    await zbierz();
  }
  // Koszyk z produktami (podsumowanie, podpowiedzi, darmowa dostawa)
  for (const koszyk of [{ 1: 1 }, { 1: 2, 7: 1, 9: 3 }, { 13: 1 }]) {
    await strona.evaluate((k) => localStorage.setItem("koszyk", JSON.stringify(k)), koszyk);
    await strona.goto(adres + "/", { waitUntil: "domcontentloaded" });
    await strona.click("#openCart");
    await strona.waitForTimeout(100);
    await zbierz();
  }
  await przegladarka.close();
  serwer.close();

  const lista = [...klucze].sort();
  fs.writeFileSync(path.join(__dirname, "teksty.json"), JSON.stringify(lista, null, 1) + "\n");
  console.log(`Teksty na stronie: ${lista.length}`);
  for (const plik of fs.readdirSync(__dirname).filter((f) => /^[a-z]{2}\.json$/.test(f))) {
    const slownik = JSON.parse(fs.readFileSync(path.join(__dirname, plik), "utf8"));
    const brak = lista.filter((k) => !(k in slownik));
    console.log(`${plik}: brakuje ${brak.length}`);
    brak.slice(0, 30).forEach((k) => console.log("   - " + k));
  }
})();
