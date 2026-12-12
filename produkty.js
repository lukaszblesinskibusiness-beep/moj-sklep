// ============================================================
//  TWOJE PRODUKTY
//  Aby dodać, zmienić lub usunąć produkt, edytuj listę poniżej.
//  - nazwa:  nazwa produktu (po angielsku, sklep jest po angielsku)
//  - cena:   cena w euro (np. 12.99)
//  - opis:   krótki opis
//  - obrazek: link do zdjęcia LUB emoji (np. "🧺")
// ============================================================
const PRODUKTY = [
  { id: 1, nazwa: "Natural Feather Cat Wands (set of 7)", cena: 19.9, opis: "A set of 7 wands with wooden sticks, strong strings and natural feathers. Your cat hunts, and you get to play along.", obrazek: "img/wedka.svg" },
  { id: 2, nazwa: "Catnip Kicker Pillows (set of 3)", cena: 12.9, opis: "Three soft kicker pillows filled with catnip. They wake up even the laziest cats.", obrazek: "img/poduszka.svg" },
  { id: 3, nazwa: "Snuffle Mat", cena: 19.9, opis: "Hide treats in the folds of the mat. Your cat searches with nose and paws, calms down and never gets bored.", obrazek: "img/mata.svg" },
  { id: 4, nazwa: "Self-Rolling Smart Ball", cena: 19.9, opis: "Rolls and bounces on its own, USB rechargeable. Fun for your cat even when you are out.", obrazek: "img/pilka.svg" },
  {
    id: 5, nazwa: "Self-Moving Plush Mouse", cena: 19.9,
    opis: "A fluffy mouse that scurries across the floor on its own and changes direction when your cat touches it. USB rechargeable.",
    obrazek: "https://images.unsplash.com/photo-1573583182942-2091977a2f62?w=900&q=80&auto=format&fit=crop",
    autorzy: ["lilartsy (Unsplash)"],
    zalety: [
      "Moves like a real mouse: it runs, turns and stops, so your cat truly hunts.",
      "Keeps your cat busy when you have no time or are away from home.",
      "Soft plush is safe for teeth and claws.",
      "Charges via USB, no batteries to buy.",
      "The cat favourite from viral online videos.",
    ],
  },
];

// Dane sklepu
const SKLEP = {
  nazwa: "Happy Cat Toys",
  email: "lukaszblesinskibusiness@gmail.com", // e-mail, na który przychodzą zamówienia
  waluta: "eur",
  kosztDostawy: 4.9,
  darmowaDostawaOd: 50.0,
};

// (nie zmieniaj) — pozwala serwerowi płatności odczytać ceny
if (typeof module !== "undefined") module.exports = { PRODUKTY, SKLEP };
