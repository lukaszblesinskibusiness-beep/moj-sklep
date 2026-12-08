// ============================================================
//  TWOJE PRODUKTY
//  Aby dodać, zmienić lub usunąć produkt, edytuj listę poniżej.
//  - nazwa:  nazwa produktu
//  - cena:   cena w euro (np. 12.99)
//  - opis:   krótki opis
//  - obrazek: link do zdjęcia LUB emoji (np. "🧺")
// ============================================================
const PRODUKTY = [
  { id: 1, nazwa: "Przykładowy produkt 1", cena: 12.99, opis: "Krótki opis produktu. Zmień go na swój.", obrazek: "🎁" },
  { id: 2, nazwa: "Przykładowy produkt 2", cena: 24.9,  opis: "Tu wpisz, co sprzedajesz i dlaczego warto.", obrazek: "🧺" },
  { id: 3, nazwa: "Przykładowy produkt 3", cena: 5.5,   opis: "Możesz dodać dowolną liczbę produktów.", obrazek: "🕯️" },
  { id: 4, nazwa: "Przykładowy produkt 4", cena: 34.0 , opis: "Zamiast emoji możesz wstawić link do zdjęcia.", obrazek: "👜" },
  { id: 5, nazwa: "Przykładowy produkt 5", cena: 9.9,   opis: "Ceny są w euro (EUR).", obrazek: "☕" },
  { id: 6, nazwa: "Przykładowy produkt 6", cena: 15.0,  opis: "Ostatni przykład — usuń lub zmień.", obrazek: "🌿" },
];

// Dane sklepu
const SKLEP = {
  nazwa: "Mój Sklep",
  email: "lukaszblesinskibusiness@gmail.com", // e-mail, na który przychodzą zamówienia
  waluta: "eur",
  kosztDostawy: 4.9,
  darmowaDostawaOd: 50.0,
};

// (nie zmieniaj) — pozwala serwerowi płatności odczytać ceny
if (typeof module !== "undefined") module.exports = { PRODUKTY, SKLEP };
