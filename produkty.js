// ============================================================
//  TWOJE PRODUKTY
//  Aby dodać, zmienić lub usunąć produkt, edytuj listę poniżej.
//  - nazwa:  nazwa produktu
//  - cena:   cena w euro (np. 12.99)
//  - opis:   krótki opis
//  - obrazek: link do zdjęcia LUB emoji (np. "🧺")
// ============================================================
const PRODUKTY = [
  { id: 1, nazwa: "Wędka z naturalnymi piórami", cena: 19.9, opis: "Zestaw 7 wędek: drewniane kije, mocne linki i naturalne pióra. Kot poluje, a Ty się bawisz razem z nim.", obrazek: "img/wedka.svg" },
  { id: 2, nazwa: "Poduszka z kozłkiem i kocimiętką", cena: 8.9, opis: "Bawełniana poduszka do kopania, wypełniona kozłkiem lekarskim (Baldrian) i kocimiętką. Rozbudza nawet leniuchy.", obrazek: "img/poduszka.svg" },
  { id: 3, nazwa: "Mata węchowa z filcu", cena: 19.9, opis: "Schowaj smakołyki między filcowymi listkami. Kot szuka nosem i łapką, uspokaja się i nie nudzi.", obrazek: "img/mata.svg" },
  { id: 4, nazwa: "Interaktywna piłka samotoczka", cena: 19.9, opis: "Sama się toczy i omija przeszkody, ładowana przez USB. Zabawa, gdy jesteś poza domem.", obrazek: "img/pilka.svg" },
];

// Dane sklepu
const SKLEP = {
  nazwa: "Kocie Zabawki",
  email: "lukaszblesinskibusiness@gmail.com", // e-mail, na który przychodzą zamówienia
  waluta: "eur",
  kosztDostawy: 4.9,
  darmowaDostawaOd: 50.0,
};

// (nie zmieniaj) — pozwala serwerowi płatności odczytać ceny
if (typeof module !== "undefined") module.exports = { PRODUKTY, SKLEP };
