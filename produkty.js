// ============================================================
//  TWOJE PRODUKTY
//  Aby dodać, zmienić lub usunąć produkt, edytuj listę poniżej.
//  - nazwa:  nazwa produktu
//  - cena:   cena w euro (np. 12.99)
//  - opis:   krótki opis
//  - obrazek: link do zdjęcia LUB emoji (np. "🧺")
// ============================================================
const PRODUKTY = [
  { id: 1, nazwa: "Wędki z naturalnymi piórami (7 szt.)", cena: 19.9, opis: "Zestaw 7 wędek: drewniane kije, mocne linki i naturalne pióra. Kot poluje, a Ty się bawisz razem z nim.", obrazek: "img/wedka.svg" },
  { id: 2, nazwa: "Poduszki z kocimiętką (3 szt.)", cena: 12.9, opis: "Zestaw 3 miękkich poduszek do kopania, wypełnionych kocimiętką. Rozbudzają nawet leniuchy.", obrazek: "img/poduszka.svg" },
  { id: 3, nazwa: "Mata węchowa", cena: 19.9, opis: "Schowaj smakołyki w zakamarkach maty. Kot szuka nosem i łapką, uspokaja się i nie nudzi.", obrazek: "img/mata.svg" },
  { id: 4, nazwa: "Interaktywna piłka samotoczka", cena: 19.9, opis: "Sama się toczy i odbija, ładowana przez USB. Zabawa, gdy jesteś poza domem.", obrazek: "img/pilka.svg" },
  {
    id: 5, nazwa: "Samojezdna pluszowa myszka", cena: 19.9,
    opis: "Puszysta myszka, która sama biega po podłodze i zmienia kierunek, gdy kot jej dotknie. Ładowana przez USB.",
    obrazek: "https://images.unsplash.com/photo-1573583182942-2091977a2f62?w=900&q=80&auto=format&fit=crop",
    autorzy: ["lilartsy (Unsplash)"],
    zalety: [
      "Rusza się jak prawdziwa mysz: ucieka, skręca i zatrzymuje się, więc kot naprawdę poluje.",
      "Bawi kota także wtedy, gdy nie masz czasu albo nie ma Cię w domu.",
      "Miękki plusz jest bezpieczny dla zębów i pazurów.",
      "Ładowanie przez USB, bez kupowania baterii.",
      "Ulubiona zabawka kotów z filmików w internecie.",
    ],
  },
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
