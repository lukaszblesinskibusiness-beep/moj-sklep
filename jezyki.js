// ============================================================
//  JĘZYKI SKLEPU (przełącznik języka w nagłówku)
//  Sklep jest pisany po angielsku. Ten plik podmienia teksty na stronie
//  na wybrany język, korzystając ze słowników z folderu jezyki/
//  (np. jezyki/de.json: "angielski tekst": "tłumaczenie").
//  - Liczby i ceny w tekście są zamieniane na {0}, {1}… więc jedno
//    tłumaczenie pasuje do każdej ceny.
//  - Tekst bez tłumaczenia zostaje po angielsku (nic się nie psuje).
//  - Nazwa sklepu i opinie klientów nie są tłumaczone.
//  Nowy produkt? Uruchom: node jezyki/sprawdz.js  (pokaże brakujące tłumaczenia).
// ============================================================
(() => {
  const JEZYKI = [
    ["en", "English"],
    ["pl", "Polski"],
    ["de", "Deutsch"],
    ["fr", "Français"],
    ["es", "Español"],
    ["it", "Italiano"],
    ["nl", "Nederlands"],
    ["pt", "Português"],
    ["ru", "Русский"],
    ["uk", "Українська"],
  ];
  const KODY = JEZYKI.map(([k]) => k);
  // Strona zbudowana już w innym języku (np. /de/ dla Google, seo/niemiecki.js)
  const STRONA = document.documentElement.dataset.strona || "";
  // Adres tej samej strony w innym języku (z <link rel="alternate" hreflang=…>)
  const wersja = (kod) => {
    const l = document.querySelector(`link[rel="alternate"][hreflang="${kod}"]`);
    return l && new URL(l.href, location.href).pathname + location.hash;
  };
  // Nie tłumaczymy: nazwy sklepu, przycisku języka, treści opinii i imion klientów
  const POMIN = "script,style,noscript,code,.logo,.shop-name,[data-sklep],.notranslate,[translate=no],.op > p,.op-gora > b,.lang";
  const ATRYBUTY = ["placeholder", "aria-label", "alt", "title"];
  const LICZBY = /€\s?\d+(?:[.,]\d+)*|\d+(?:[.,]\d+)*\s?€|\d+(?:[.,]\d+)*/g;
  const LITERA = /\p{L}/u;

  // "Free shipping from €50.00" → { klucz: "Free shipping from {0}", liczby: ["€50.00"] }
  const rozbierz = (t) => {
    const liczby = [];
    const klucz = t.replace(/\s+/g, " ").trim().replace(LICZBY, (m) => (liczby.push(m), `{${liczby.length - 1}}`));
    return { klucz, liczby };
  };

  let slownik = null; // null = angielski
  let jezyk = "en";
  const oryginal = new WeakMap(); // węzeł tekstu → tekst angielski
  const ustawione = new WeakMap(); // węzeł tekstu → tekst, który wpisaliśmy my
  const oryginalAtr = new WeakMap(); // element → { atrybut: tekst angielski }
  let tytul = null;

  const przetlumacz = (en) => {
    if (!slownik || !LITERA.test(en)) return en;
    const { klucz, liczby } = rozbierz(en);
    const t = slownik[klucz];
    if (t == null) return en;
    const poczatek = en.match(/^\s*/)[0], koniec = en.match(/\s*$/)[0];
    return poczatek + t.replace(/\{(\d+)\}/g, (_, i) => liczby[i] ?? "") + koniec;
  };

  const pominiety = (el) => el && el.closest && el.closest(POMIN);

  const tekst = (n) => {
    const rodzic = n.parentElement;
    if (!rodzic || rodzic.tagName === "TEXTAREA" || pominiety(rodzic)) return;
    if (!oryginal.has(n) || n.nodeValue !== ustawione.get(n)) oryginal.set(n, n.nodeValue);
    const nowy = przetlumacz(oryginal.get(n));
    ustawione.set(n, nowy);
    if (n.nodeValue !== nowy) n.nodeValue = nowy;
  };

  const atrybuty = (el) => {
    if (pominiety(el)) return;
    let o = oryginalAtr.get(el);
    for (const a of ATRYBUTY) {
      if (!el.hasAttribute(a)) continue;
      if (!o) oryginalAtr.set(el, (o = {}));
      const teraz = el.getAttribute(a);
      if (!(a in o) || teraz !== o["_" + a]) o[a] = teraz;
      const nowy = przetlumacz(o[a]);
      o["_" + a] = nowy;
      if (teraz !== nowy) el.setAttribute(a, nowy);
    }
  };

  const przejdz = (korzen) => {
    if (korzen.nodeType === 3) return tekst(korzen);
    if (korzen.nodeType !== 1) return;
    if (pominiety(korzen)) return;
    atrybuty(korzen);
    korzen.querySelectorAll("[placeholder],[aria-label],[alt],[title]").forEach(atrybuty);
    const w = document.createTreeWalker(korzen, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode()); ) tekst(n);
  };

  const obserwator = new MutationObserver((zmiany) => {
    for (const z of zmiany) {
      if (z.type === "characterData") tekst(z.target);
      else z.addedNodes.forEach(przejdz);
    }
  });

  // Teksty z całej strony (dla jezyki/zbierz.js, który szuka brakujących tłumaczeń)
  const zbierz = () => {
    const klucze = new Set();
    const dodaj = (t) => t && LITERA.test(t) && klucze.add(rozbierz(t).klucz);
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode()); ) if (n.parentElement.tagName !== "TEXTAREA" && !pominiety(n.parentElement)) dodaj(oryginal.get(n) ?? n.nodeValue);
    document.body.querySelectorAll("[placeholder],[aria-label],[alt],[title]").forEach((el) => {
      if (pominiety(el)) return;
      const o = oryginalAtr.get(el) || {};
      ATRYBUTY.forEach((a) => el.hasAttribute(a) && dodaj(o[a] ?? el.getAttribute(a)));
    });
    dodaj(tytul ?? document.title);
    return [...klucze];
  };

  const zastosuj = () => {
    if (tytul == null) tytul = document.title;
    document.title = przetlumacz(tytul);
    document.documentElement.lang = jezyk;
    przejdz(document.body);
    // Daj znać reszcie sklepu (np. daty dostawy), że język się zmienił
    document.dispatchEvent(new CustomEvent("jezyk", { detail: jezyk }));
  };

  async function ustaw(kod, zapamietaj = true) {
    if (!KODY.includes(kod)) kod = "en";
    try {
      slownik = kod === "en" ? null : await (await fetch(`/jezyki/${kod}.json`)).json();
      jezyk = kod;
      if (zapamietaj) localStorage.setItem("jezyk", kod);
    } catch (e) {
      console.warn("Języki:", e);
      slownik = null;
      jezyk = "en";
    }
    const start = () => {
      zastosuj();
      document.documentElement.classList.remove("lang-czeka");
      obserwator.observe(document.body, { childList: true, subtree: true, characterData: true });
      odswiezPrzycisk();
    };
    if (document.body) start();
    else document.addEventListener("DOMContentLoaded", start, { once: true });
  }

  // --- Przycisk wyboru języka w nagłówku ---
  let przycisk = null;
  function odswiezPrzycisk() {
    if (!przycisk) return;
    przycisk.querySelector(".lang-kod").textContent = jezyk.toUpperCase();
    przycisk.querySelectorAll("[data-jezyk]").forEach((b) => b.setAttribute("aria-checked", b.dataset.jezyk === jezyk));
  }
  function wstawPrzycisk() {
    const naglowek = document.querySelector(".top-inner");
    if (!naglowek) return;
    przycisk = document.createElement("div");
    przycisk.className = "lang";
    przycisk.innerHTML = `
      <button type="button" class="lang-btn" aria-haspopup="true" aria-expanded="false" aria-label="Language">🌐 <span class="lang-kod">EN</span> ▾</button>
      <div class="lang-menu" role="menu" hidden>${JEZYKI.map(
        ([k, n]) => `<button type="button" role="menuitemradio" data-jezyk="${k}" lang="${k}">${n}</button>`
      ).join("")}</div>`;
    const logo = naglowek.querySelector(".logo");
    naglowek.insertBefore(przycisk, logo ? logo.nextSibling : naglowek.firstChild);
    const btn = przycisk.querySelector(".lang-btn");
    const menu = przycisk.querySelector(".lang-menu");
    const pokaz = (tak) => {
      menu.hidden = !tak;
      btn.setAttribute("aria-expanded", tak);
    };
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      pokaz(menu.hidden);
    });
    menu.addEventListener("click", (e) => {
      const k = e.target.closest("[data-jezyk]")?.dataset.jezyk;
      if (!k) return;
      pokaz(false);
      // Przejście między gotową stroną językową (/de/) a angielską: nowy adres
      const cel = STRONA && k !== STRONA ? wersja("en") : !STRONA && wersja(k);
      if (cel && cel !== location.pathname + location.hash) {
        localStorage.setItem("jezyk", k);
        location.href = cel;
        return;
      }
      ustaw(k);
    });
    document.addEventListener("click", () => pokaz(false));
    document.addEventListener("keydown", (e) => e.key === "Escape" && pokaz(false));
    odswiezPrzycisk();
  }

  // Pierwsza wizyta: język przeglądarki klienta (jeśli go mamy), potem jego wybór
  const zapisany = localStorage.getItem("jezyk");
  const zPrzegladarki = (navigator.languages || [navigator.language || "en"])
    .map((l) => String(l).slice(0, 2).toLowerCase())
    .find((l) => KODY.includes(l));
  const start = STRONA || zapisany || zPrzegladarki || "en";

  window.JEZYKI = { ustaw, zbierz, rozbierz, lista: JEZYKI, get jezyk() { return jezyk; } };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wstawPrzycisk, { once: true });
  else wstawPrzycisk();
  if (STRONA) ustaw(STRONA, false); // tekst jest już przetłumaczony, słownik tylko dla koszyka i komunikatów
  else if (start !== "en") {
    // Na chwilę ukryj stronę, żeby klient nie zobaczył mignięcia angielskiego tekstu
    const html = document.documentElement;
    html.classList.add("lang-czeka");
    const pokaz = () => html.classList.remove("lang-czeka");
    setTimeout(pokaz, 1500);
    ustaw(start, false).then(() => (document.body ? pokaz() : document.addEventListener("DOMContentLoaded", pokaz)));
  }
})();
