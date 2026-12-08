// ============================================================
//  TWOJE PRODUKTY
//  Aby dodać, zmienić lub usunąć produkt, edytuj listę poniżej.
//  - nazwa:  nazwa produktu
//  - cena:   cena w złotych (np. 49.99)
//  - opis:   krótki opis
//  - obrazek: link do zdjęcia LUB emoji (np. "🧺")
// ============================================================
const PRODUKTY = [
  { id: 1, nazwa: "Przykładowy produkt 1", cena: 49.99, opis: "Krótki opis produktu. Zmień go na swój.", obrazek: "🎁" },
  { id: 2, nazwa: "Przykładowy produkt 2", cena: 89.0,  opis: "Tu wpisz, co sprzedajesz i dlaczego warto.", obrazek: "🧺" },
  { id: 3, nazwa: "Przykładowy produkt 3", cena: 19.5,  opis: "Możesz dodać dowolną liczbę produktów.", obrazek: "🕯️" },
  { id: 4, nazwa: "Przykładowy produkt 4", cena: 129.0, opis: "Zamiast emoji możesz wstawić link do zdjęcia.", obrazek: "👜" },
  { id: 5, nazwa: "Przykładowy produkt 5", cena: 34.9,  opis: "Ceny są w złotówkach (PLN).", obrazek: "☕" },
  { id: 6, nazwa: "Przykładowy produkt 6", cena: 59.0,  opis: "Ostatni przykład — usuń lub zmień.", obrazek: "🌿" },
];

// Dane sklepu
const SKLEP = {
  nazwa: "Mój Sklep",
  email: "twoj-email@example.com", // <- tu wpisz swój e-mail, na który przyjdą zamówienia
  waluta: "pln",
  kosztDostawy: 15.0,
  darmowaDostawaOd: 200.0,
};

// (nie zmieniaj) — pozwala serwerowi płatności odczytać ceny
if (typeof module !== "undefined") module.exports = { PRODUKTY, SKLEP };
