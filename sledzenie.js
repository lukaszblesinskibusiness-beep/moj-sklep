// ============================================================
//  ŚLEDZENIE REKLAM (Meta Pixel, TikTok Pixel, Google Analytics 4)
//  Wpisz swoje identyfikatory poniżej. Puste pole = to narzędzie jest wyłączone.
//  - meta:   Meta (Facebook/Instagram) → Menedżer zdarzeń → Pixel ID, same cyfry, np. "123456789012345"
//  - tiktok: TikTok Ads Manager → Narzędzia → Zdarzenia → Pixel ID, np. "CABCDEFGHIJ1234567"
//  - google: Google Analytics → Administracja → Strumienie danych → Identyfikator pomiaru, np. "G-ABC123XYZ"
//
//  Prawo UE (RODO i niemiecki TDDDG): narzędzia ładują się dopiero wtedy,
//  gdy klient kliknie „Accept” w okienku cookies. Okienko pokazuje się tylko,
//  gdy wpiszesz co najmniej jeden identyfikator.
// ============================================================
const SLEDZENIE = {
  meta: "",
  tiktok: "",
  google: "G-7S56FX96SC",
};

(function () {
  const ID = SLEDZENIE;
  const wlaczone = ID.meta || ID.tiktok || ID.google;
  let zaladowane = false;
  const kolejka = [];

  const zgoda = () => localStorage.getItem("zgodaCookies");

  function zaladuj() {
    if (zaladowane || !wlaczone || zgoda() !== "tak") return;
    zaladowane = true;
    if (ID.meta) {
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
      fbq("init", ID.meta);
      fbq("track", "PageView");
    }
    if (ID.tiktok) {
      !function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=d.createElement("script");o.type="text/javascript",o.async=!0,o.src=r+"?sdkid="+e+"&lib="+t;var a=d.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)}}(window,document,"ttq");
      ttq.load(ID.tiktok);
      ttq.page();
    }
    if (ID.google) {
      const s = document.createElement("script");
      s.async = true;
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID.google;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag("js", new Date());
      gtag("config", ID.google, { anonymize_ip: true });
    }
    kolejka.splice(0).forEach((a) => wyslij(...a));
  }

  // Nazwy zdarzeń w każdym narzędziu
  const NAZWY = {
    ViewContent: { meta: "ViewContent", tiktok: "ViewContent", google: "view_item" },
    AddToCart: { meta: "AddToCart", tiktok: "AddToCart", google: "add_to_cart" },
    InitiateCheckout: { meta: "InitiateCheckout", tiktok: "InitiateCheckout", google: "begin_checkout" },
    Purchase: { meta: "Purchase", tiktok: "CompletePayment", google: "purchase" },
  };

  // d = { wartosc, waluta, produkty: [{ id, nazwa, cena, ile }], idZamowienia }
  function wyslij(zdarzenie, d) {
    const n = NAZWY[zdarzenie];
    const waluta = (d.waluta || "eur").toUpperCase();
    const pr = d.produkty || [];
    const opcje = d.idZamowienia ? { eventID: d.idZamowienia } : undefined;
    if (ID.meta && window.fbq) fbq("track", n.meta, {
      value: d.wartosc, currency: waluta, content_type: "product",
      content_ids: pr.map((p) => String(p.id)), contents: pr.map((p) => ({ id: String(p.id), quantity: p.ile })),
    }, opcje);
    if (ID.tiktok && window.ttq) ttq.track(n.tiktok, {
      value: d.wartosc, currency: waluta,
      contents: pr.map((p) => ({ content_id: String(p.id), content_name: p.nazwa, quantity: p.ile, price: p.cena })),
    }, d.idZamowienia ? { event_id: d.idZamowienia } : undefined);
    if (ID.google && window.gtag) gtag("event", n.google, {
      value: d.wartosc, currency: waluta, transaction_id: d.idZamowienia,
      items: pr.map((p) => ({ item_id: String(p.id), item_name: p.nazwa, price: p.cena, quantity: p.ile })),
    });
  }

  // Wywoływane ze sklepu (app.js): sledz("AddToCart", {...})
  window.sledz = function (zdarzenie, d) {
    if (!wlaczone || zgoda() !== "tak") return;
    if (zaladowane) wyslij(zdarzenie, d); else kolejka.push([zdarzenie, d]);
  };

  // Okienko zgody na cookies (klient ma równy wybór: Accept / Reject)
  function okienko() {
    if (!wlaczone || document.getElementById("cookieBox")) return;
    const box = document.createElement("div");
    box.id = "cookieBox";
    box.className = "cookie-box";
    box.innerHTML = `
      <p>We use cookies from Meta, TikTok and Google to measure our ads and improve the shop. They are only set if you agree.
      You can change your choice at any time under “Cookie settings” at the bottom of the page. <a href="/privacy.html#cookies">Privacy policy</a></p>
      <div><button data-zgoda="nie">Reject</button><button data-zgoda="tak">Accept</button></div>`;
    box.onclick = (e) => {
      const z = e.target.dataset.zgoda;
      if (!z) return;
      const bylo = zgoda();
      localStorage.setItem("zgodaCookies", z);
      box.remove();
      if (z === "tak") zaladuj();
      else if (bylo === "tak") location.reload(); // wycofanie zgody: przeładuj stronę bez skryptów
    };
    document.body.appendChild(box);
  }

  window.ustawieniaCookies = okienko;
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".cookie-link").forEach((a) => {
      if (!wlaczone) return a.remove();
      a.onclick = (e) => { e.preventDefault(); okienko(); };
    });
    if (!zgoda()) okienko();
    zaladuj();
  });
})();
