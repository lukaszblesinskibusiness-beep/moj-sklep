// ============================================================
//  DOSTAWCY (AliExpress) — TYLKO DLA CIEBIE, klienci tego nie widzą
//  Dla każdego produktu (po numerze id z produkty.js):
//  - aliexpress:  link do oferty na AliExpress, z której zamawiasz
//  - wariant:     co dokładnie wybrać na stronie (kolor, rozmiar, zestaw)
//  - cenaZakupu:  ile płacisz na AliExpress razem z wysyłką (w euro)
//  - sprawdzono:  kiedy ostatnio sprawdziłeś cenę (rrrr-mm-dd)
//  Gdy cena na AliExpress się zmieni, popraw tu cenaZakupu,
//  a panel /zamowienia.html pokaże Ci nowy zysk na każdej sztuce.
// ============================================================
const DOSTAWCY = {
  1: { aliexpress: "https://www.aliexpress.com/item/1005003943221563.html", wariant: "Zestaw 7 wędek (sprzedajemy jako zestaw za 19,90 €)", cenaZakupu: 12.5, sprawdzono: "" },
  2: { aliexpress: "https://www.aliexpress.us/item/3256812290381288.html", wariant: "Zestaw 3 poduszek. Cena zakupu szacunkowa, sprawdź", cenaZakupu: 6, sprawdzono: "" },
  3: { aliexpress: "https://www.aliexpress.us/item/3256812537900018.html", wariant: "Do sprawdzenia", cenaZakupu: 8.2, sprawdzono: "" },
  4: { aliexpress: "https://www.aliexpress.us/item/3256809902784141.html", wariant: "Do sprawdzenia", cenaZakupu: 3.7, sprawdzono: "" },
  5: { aliexpress: "https://www.aliexpress.us/item/3256810490406099.html", wariant: "Do sprawdzenia: wersja ładowana USB. Cena zakupu szacunkowa", cenaZakupu: 6, sprawdzono: "" },
};

if (typeof module !== "undefined") module.exports = { DOSTAWCY };
