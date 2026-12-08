// ============================================================
//  TWOJE PRODUKTY
//  Aby dodać, zmienić lub usunąć produkt, edytuj listę poniżej.
//  - nazwa:  nazwa produktu
//  - cena:   cena w euro (np. 12.99)
//  - opis:   krótki opis
//  - obrazek: link do zdjęcia LUB emoji (np. "🧺")
// ============================================================
const PRODUKTY = [
  { id: 1, nazwa: "Wędka z piórkami", cena: 7.99,  opis: "Klasyk zabawy: kolorowe piórka na elastycznej lince. Rozbudza instynkt łowcy.", obrazek: "🪶" },
  { id: 2, nazwa: "Myszka z kocimiętką", cena: 4.5, opis: "Miękka myszka wypełniona naturalną kocimiętką. Zestaw 3 sztuk.", obrazek: "🐭" },
  { id: 3, nazwa: "Piłeczki z dzwoneczkiem", cena: 3.9, opis: "Lekkie, szeleszczące piłeczki z dzwoneczkiem w środku. 6 sztuk.", obrazek: "🔔" },
  { id: 4, nazwa: "Tunel do zabawy", cena: 16.9, opis: "Składany, szeleszczący tunel z otworem na górze. Idealny do zabaw w chowanego.", obrazek: "🌀" },
  { id: 5, nazwa: "Drapak z kulką", cena: 24.0, opis: "Drapak z sizalu z kulką na sprężynie. Chroni meble i bawi.", obrazek: "🧶" },
  { id: 6, nazwa: "Interaktywny laser", cena: 12.5, opis: "Automatyczny wskaźnik laserowy z ruchomym punktem. Godziny gonitwy.", obrazek: "🔴" },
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
