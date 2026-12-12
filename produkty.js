// ============================================================
//  TWOJE PRODUKTY (sklep jest po angielsku, więc teksty piszemy po angielsku)
//  Aby dodać, zmienić lub usunąć produkt, edytuj listę poniżej.
//  - nazwa:  nazwa produktu
//  - cena:   cena w euro (np. 12.99)
//  - opis:   krótki opis
//  - obrazek: główne zdjęcie (link) LUB emoji (np. "🧺")
//  - zdjecia:  (opcjonalnie) wszystkie zdjęcia na stronie produktu
//  - autorzy:  (opcjonalnie) podpisy autorów zdjęć
//  - zalety:   (opcjonalnie) punkty „Why buy?” na stronie produktu
//  Linki do AliExpress i ceny zakupu są w pliku dostawcy.js.
// ============================================================
const PRODUKTY = [
  {
    id: 1, nazwa: "Natural Feather Cat Wands (set of 7)", cena: 19.9,
    opis: "A set of 7 wands with wooden sticks, strong strings and natural feathers. Your cat hunts, and you get to play along.",
    obrazek: "https://images.unsplash.com/photo-1638826595775-e2eae86cda8e?w=900&q=80&auto=format&fit=crop",
    zdjecia: ["https://images.unsplash.com/photo-1638826595775-e2eae86cda8e?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1786777031533-e67a73ccd700?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1744710835733-936ab49ee0b4?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1786777031547-ddd3d03efc9d?w=900&q=80&auto=format&fit=crop"],
    autorzy: ["Piotr Musioł", "Anna Krylova", "Tatyana Rubleva (Unsplash)"],
    zalety: [
      "Wakes up the hunter: the feathers move like a real bird, so your cat stalks, jumps and pounces.",
      "Playing together strengthens the bond between you and your cat.",
      "Great exercise for indoor cats that move too little and gain weight easily.",
      "Seven different wands in one set, so there is always a fresh one when another wears out.",
      "Wooden sticks and strong strings stand up to even wild play.",
    ],
  },
  {
    id: 2, nazwa: "Catnip Kicker Pillows (set of 3)", cena: 12.9,
    opis: "Three soft kicker pillows filled with catnip. They wake up even the laziest cats.",
    obrazek: "https://images.unsplash.com/photo-1647235861707-006ae4392464?w=900&q=80&auto=format&fit=crop",
    zdjecia: ["https://images.unsplash.com/photo-1647235861707-006ae4392464?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1795944366732-c14bd512fd27?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1570450466756-c1c0bc431719?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1736331552081-e716cfe8cf25?w=900&q=80&auto=format&fit=crop"],
    autorzy: ["Akira Cake", "Johan Saenz", "Nina Mercado", "Tatyana Rubleva (Unsplash)"],
    zalety: [
      "Perfect for bunny-kicking with the back legs, your cat's favourite play-fight move.",
      "Catnip gets even lazy and older cats playing again.",
      "Your cat lets off energy on the pillow, not on your hands or furniture.",
      "Three pillows in a set: one for each room, or a spare when one gets worn.",
      "Soft and cuddly, great for hugging and biting.",
    ],
  },
  {
    id: 3, nazwa: "Snuffle Mat", cena: 19.9,
    opis: "Hide treats in the folds of the mat. Your cat searches with nose and paws, calms down and never gets bored.",
    obrazek: "https://images.pexels.com/photos/41356149/pexels-photo-41356149.jpeg?auto=compress&cs=tinysrgb&w=900",
    zdjecia: ["https://images.pexels.com/photos/41356149/pexels-photo-41356149.jpeg?auto=compress&cs=tinysrgb&w=900", "https://images.pexels.com/photos/41356156/pexels-photo-41356156.jpeg?auto=compress&cs=tinysrgb&w=900", "img/mata.svg"],
    autorzy: ["Helena Jankovičová Kováčová (Pexels)"],
    zalety: [
      "Turns mealtime into a hunt: your cat finds treats with nose and paws, just like in the wild.",
      "Tires the mind, not just the paws. A few minutes of sniffing calms and relaxes your cat.",
      "Helps cats that eat too fast, because every bite has to be found first.",
      "Keeps your cat busy when home alone, reducing boredom and mischief.",
      "Soft to the touch and easy to shake out and refresh.",
    ],
  },
  {
    id: 4, nazwa: "Self-Rolling Smart Ball", cena: 19.9,
    opis: "Rolls and bounces on its own, USB rechargeable. Fun for your cat even when you are out.",
    obrazek: "https://images.unsplash.com/photo-1716487621020-462aa91a6af6?w=900&q=80&auto=format&fit=crop",
    zdjecia: ["https://images.unsplash.com/photo-1716487621020-462aa91a6af6?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1669891340245-5b787bb7fa70?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1516750105099-4b8a83e217ee?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1669895968313-ea3eea70e09c?w=900&q=80&auto=format&fit=crop"],
    autorzy: ["Edgar Pimenta", "Anastasiya D", "Kim Davies (Unsplash)"],
    zalety: [
      "Play even when you are not home: the ball rolls by itself and changes direction.",
      "Unpredictable movement looks like escaping prey, so your cat gets interested fast.",
      "Lots of exercise for apartment cats.",
      "USB rechargeable: no batteries to buy or replace.",
      "Bounces off furniture and keeps going, so the fun doesn't stop after a minute.",
    ],
  },
  {
    id: 5, nazwa: "Self-Moving Plush Mouse", cena: 19.9,
    opis: "A fluffy mouse that scurries across the floor on its own and changes direction when your cat touches it. USB rechargeable.",
    obrazek: "https://images.unsplash.com/photo-1573583182942-2091977a2f62?w=900&q=80&auto=format&fit=crop",
    zdjecia: ["https://images.unsplash.com/photo-1573583182942-2091977a2f62?w=900&q=80&auto=format&fit=crop"],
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
