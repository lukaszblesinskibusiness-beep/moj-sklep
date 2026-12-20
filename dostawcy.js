// ============================================================
//  DOSTAWCY (AliExpress) — TYLKO DLA CIEBIE, klienci tego nie widzą
//  Dla każdego produktu (po numerze id z produkty.js):
//  - aliexpress:  link do oferty na AliExpress, z której zamawiasz
//  - wariant:     co dokładnie wybrać na stronie (kolor, rozmiar, zestaw)
//  - cenaZakupu:  ile płacisz na AliExpress razem z wysyłką (w euro)
//  - sprawdzono:  kiedy ostatnio sprawdziłeś cenę (rrrr-mm-dd)
//  Ceny zakupu bez wysyłki. Darmowa wysyłka od 10 € w jednym zamówieniu,
//  poniżej doliczana jest mała opłata za wysyłkę.
//  Gdy cena na AliExpress się zmieni, popraw tu cenaZakupu,
//  a panel /zamowienia.html pokaże Ci nowy zysk na każdej sztuce.
// ============================================================
const DOSTAWCY = {
  1: { aliexpress: "https://www.aliexpress.com/item/1005009734868345.html", wariant: "MULTICOLOR, zestaw 5 wędek (Choice, ocena 4.8, 1000+ sprzedanych)", cenaZakupu: 3.05, sprawdzono: "2026-12-15" },
  2: { aliexpress: "https://www.aliexpress.com/item/1005006354491640.html", wariant: "Kup 3 sztuki, kolory dowolne (2,96 € za szt. przy 2+; ocena 4.9, 1000+ sprzedanych)", cenaZakupu: 8.88, sprawdzono: "2026-12-15" },
  3: { aliexpress: "https://www.aliexpress.com/item/1005009412950765.html", wariant: "Kolor: Blue and grey (Choice, ocena 4.8, 324 sprzedanych)", cenaZakupu: 9.99, sprawdzono: "2026-12-15" },
  4: { aliexpress: "https://www.aliexpress.com/item/1005010228822586.html", wariant: "Kolor: Blue (Choice, USB, ocena 4.9, 1000+ sprzedanych)", cenaZakupu: 5.09, sprawdzono: "2026-12-15" },
  5: { aliexpress: "https://www.aliexpress.com/item/1005010676720851.html", wariant: "Grey with Remote (Choice, ocena 4.7, 207 sprzedanych)", cenaZakupu: 13.39, sprawdzono: "2026-12-15" },
  6: { aliexpress: "https://www.aliexpress.com/item/1005008463867776.html", wariant: "Kolor: Blue (Speedy Tail 2.0, Choice, ocena 4.8, 380 sprzedanych)", cenaZakupu: 7.79, sprawdzono: "2026-12-15" },
  7: { aliexpress: "https://www.aliexpress.com/item/1005010332289760.html", wariant: "Jumping shrimp (homar, USB, Choice, ocena 4.9, 1000+ sprzedanych)", cenaZakupu: 5.69, sprawdzono: "2026-12-15" },
  8: { aliexpress: "https://www.aliexpress.com/item/1005010759643078.html", wariant: "Oval 50x36cm (Choice, ocena 4.9, 1000+ sprzedanych, dostawa ok. 5-8 dni)", cenaZakupu: 33.19, sprawdzono: "2026-12-15" },
  9: { aliexpress: "https://www.aliexpress.com/item/1005012814796590.html", wariant: "Kolor: HIMMELBLAU, 1,2L (Pet Dance, Choice, ocena 4.9)", cenaZakupu: 11.69, sprawdzono: "2026-12-15" },
  10: { aliexpress: "https://www.aliexpress.com/item/1005007344783830.html", wariant: "Rozmiar S, Random Color - kup 3 sztuki (0,93 EUR/szt., ocena 4.9, 5000+ sprzedanych)", cenaZakupu: 2.79, sprawdzono: "2026-12-15" },
  11: { aliexpress: "https://www.aliexpress.com/item/1005008563565914.html", wariant: "Color: WEISS (biało-różowa łapka) albo schwarz - 1 sztuka (ocena 4.9, 1000+ sprzedanych)", cenaZakupu: 6.79, sprawdzono: "2026-12-16" },
  12: { aliexpress: "https://www.aliexpress.com/item/1005007097129366.html", wariant: "Farbe: Little Devil (biała wieża z rogami, USB lub 4xAA) - 1 sztuka (ocena 4.9, 500+ sprzedanych)", cenaZakupu: 19.89, sprawdzono: "2026-12-16" },
  13: { aliexpress: "https://www.aliexpress.com/item/1005010248257974.html", wariant: "PawHut 53 cm, Brown and Green (wysyłka z Hiszpanii, darmowa, najszybciej 3 dni, bez cła; ocena 4.8, 58 sprzedanych)", cenaZakupu: 50.01, sprawdzono: "2026-12-17" },
  14: { aliexpress: "https://www.aliexpress.com/item/1005010285603057.html", wariant: "Wróbel (Flapping Bird) - 1 sztuka (ocena 4.9, 10 000+ sprzedanych, USB, ćwierka, 3 tryby)", cenaZakupu: 6.68, sprawdzono: "2026-12-17" },
  15: { aliexpress: "https://www.aliexpress.com/item/1005007038385779.html", wariant: "Smart Sensing Snake, USB - 1 sztuka (ocena 4.9, 4000+ sprzedanych)", cenaZakupu: 14.14, sprawdzono: "2026-12-17" },
  16: { aliexpress: "https://www.aliexpress.com/item/1005011977054444.html", wariant: "Obroża z laserem LED, USB - 1 sztuka (ocena 4.6, 212 sprzedanych)", cenaZakupu: 3.93, sprawdzono: "2026-12-17" },
  17: { aliexpress: "https://www.aliexpress.com/item/1005013713030986.html", wariant: "Mata z rybkami i rozgwiazdami (niebieska), USB-C - 1 sztuka (Choice, darmowa wysyłka od 10 €; zapasowo z magazynu w UE: 1005013792516330 za 14,66 €)", cenaZakupu: 12.99, sprawdzono: "2026-12-17" },
  18: { aliexpress: "https://www.aliexpress.com/item/1005012229431152.html", wariant: "Smart Pet Trinkbrunnen 3L, bez filtra, osobny zbiornik na brudną wodę, bezprzewodowa - 1 sztuka (ocena 5.0, 45 sprzedanych). Zapasowo: 3LSmart 1005010130663327 za 71,99 €", cenaZakupu: 52.39, sprawdzono: "2026-12-17" },
  19: { aliexpress: "https://www.aliexpress.com/item/1005013012906252.html", wariant: "Zielona paczka MEOW z 3 patyczkami (sprawdź, czy cena dotyczy całego zestawu; zapasowa oferta 1005012581516423 za 12,43 €, ocena 5.0)", cenaZakupu: 10.50, sprawdzono: "2026-12-18" },
  20: { aliexpress: "https://www.aliexpress.com/item/1005013778303375.html", wariant: "Farbe: White (kocia główka), 1 sztuka, darmowa wysyłka, dostawa ok. 10-18 dni. Sklep Ineffable Destiny Store 95,1%, ocena 5.0 (12 opinii, 76 sprzedanych). Nowa oferta - najpierw zamów 1 sztukę na próbę. Nie używaj filmu z oferty (marka PounceBeam).", cenaZakupu: 25.19, sprawdzono: "2026-12-19" },
  21: { aliexpress: "https://www.aliexpress.com/item/1005013098745505.html", wariant: "Elektryczna zabawka na drzwi z 3 myszkami, USB - 1 sztuka (darmowa wysyłka, bez cła; 18,04 € w wynikach wyszukiwania 19.12). Nowa oferta, tylko 2 sprzedane - najpierw zamów 1 sztukę na próbę. Zapasowo: 1005013747485569 za 19,49 €", cenaZakupu: 18.04, sprawdzono: "2026-12-19" },
  22: { aliexpress: "https://www.aliexpress.com/item/1005006933605508.html", wariant: "Kręcący się motylek na kwiatku - 1 sztuka (184 sprzedanych, ocena 4.1; 6,59 € w wynikach wyszukiwania 19.12). Sprawdź, czy w zestawie są baterie. Zapasowo: 1005010457372854 za 5,89 € (ocena 4.4)", cenaZakupu: 6.59, sprawdzono: "2026-12-19" },
  23: { aliexpress: "https://www.aliexpress.com/item/1005007539897820.html", wariant: "Łuk do samoczesania z drapakiem w podstawie - 1 sztuka (Choice, darmowa wysyłka, ocena 4.9, 3000+ sprzedanych; 8,99 € w wynikach wyszukiwania 19.12)", cenaZakupu: 8.99, sprawdzono: "2026-12-19" },
  24: { aliexpress: "https://www.aliexpress.com/item/1005007959009804.html", wariant: "Śpiwór dla kota, kolor szary (jak na zdjęciach w sklepie), rozmiar dla dorosłego kota - 1 sztuka (Choice, darmowa wysyłka, ocena 4.8, 837 sprzedanych; 18,29 € 19.12). Sprawdź rozmiar przed zamówieniem.", cenaZakupu: 18.29, sprawdzono: "2026-12-19" },
  25: { aliexpress: "https://www.aliexpress.com/item/1005009741405750.html", wariant: "Legowisko z tunelem 2w1, szare pluszowe - 1 sztuka (Choice, darmowa wysyłka, ocena 4.8, 660 sprzedanych; 37,19 € 19.12)", cenaZakupu: 37.19, sprawdzono: "2026-12-19" },
  26: { aliexpress: "https://www.aliexpress.com/item/1005012939775873.html", wariant: "Domek-drapak 2w1 z kartonu, 56x28x30 cm - 1 sztuka (wysyłka z magazynu w UE, bez cła, ocena 4.9, 956 sprzedanych; 24,40 € 19.12)", cenaZakupu: 24.40, sprawdzono: "2026-12-19" },
  27: { aliexpress: "https://www.aliexpress.com/item/1005013211894620.html", wariant: "Wielorazowa szczotka do sierści, dwustronna - 1 sztuka (wysyłka z magazynu w UE, ocena 4.9, 30 000+ sprzedanych; 8,69 € 19.12)", cenaZakupu: 8.69, sprawdzono: "2026-12-19" },
  28: { aliexpress: "https://www.aliexpress.com/item/1005012940019525.html", wariant: "Farbe: L (100 cm, w środku 86 cm) - 1 sztuka. Wysyłka z Polski, darmowa, bez cła, dostawa ok. 2-8 dni. Nowy sprzedawca (Thunderbolt Whirlwind Slash Store, 9 sprzedanych, opinie dotyczą podobnych ofert) - sprawdź przy pierwszym zamówieniu. Najtańsza z tym samym zdjęciem (20.12; ta sama oferta 1005012734089392 kosztuje 67,99 €). Max 3 szt. na kupującego w tej cenie. Zapasowo: 1005011654140682 (76 cm, 50,74 €, 140 sprzedanych, ocena 4.9)", cenaZakupu: 62.99, sprawdzono: "2026-12-20" },
  29: { aliexpress: "https://www.aliexpress.com/item/1005012096526594.html", wariant: "Farbe: Blau - 1 sztuka. Wysyłka z Niemiec, darmowa, bez cła, dostawa ok. 1-3 dni (Top-Quality Supply Store, 95,7%; ocena 4.8, 41 sprzedanych). Najtańsza z tym samym zdjęciem (20.12). Cena tylko dla 1 szt. na kupującego. Zapasowo: 1005012731558835 za 31,79 € (też z Niemiec)", cenaZakupu: 28.59, sprawdzono: "2026-12-20" },
};

if (typeof module !== "undefined") module.exports = { DOSTAWCY };
