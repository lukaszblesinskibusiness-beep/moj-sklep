// ============================================================
//  TWOJE PRODUKTY
//  Aby dodać, zmienić lub usunąć produkt, edytuj listę poniżej.
//  - nazwa:  nazwa produktu
//  - cena:   cena w euro (np. 12.99)
//  - opis:   krótki opis
//  - obrazek: główne zdjęcie (link) LUB emoji (np. "🧺")
//  - zdjecia:  (opcjonalnie) wszystkie zdjęcia na stronie produktu
//  - autorzy:  (opcjonalnie) podpisy autorów zdjęć
// ============================================================
const PRODUKTY = [
  {
    id: 1, nazwa: "Wędka z naturalnymi piórami", cena: 9.9,
    opis: "Drewniany kij, mocna linka i wymienne naturalne pióra. Kot poluje, a Ty się bawisz razem z nim.",
    obrazek: "https://images.unsplash.com/photo-1638826595775-e2eae86cda8e?w=900&q=80&auto=format&fit=crop",
    zdjecia: ["https://images.unsplash.com/photo-1638826595775-e2eae86cda8e?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1786777031533-e67a73ccd700?w=900&q=80&auto=format&fit=crop"],
    autorzy: ["Piotr Musioł / Unsplash", "Anna Krylova / Unsplash"],
  },
  {
    id: 2, nazwa: "Poduszka z kozłkiem i kocimiętką", cena: 8.9,
    opis: "Bawełniana poduszka do kopania, wypełniona kozłkiem lekarskim (Baldrian) i kocimiętką. Rozbudza nawet leniuchy.",
    obrazek: "https://images.unsplash.com/photo-1647235861707-006ae4392464?w=900&q=80&auto=format&fit=crop",
    zdjecia: ["https://images.unsplash.com/photo-1647235861707-006ae4392464?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1795944366732-c14bd512fd27?w=900&q=80&auto=format&fit=crop"],
    autorzy: ["Akira Cake / Unsplash", "Johan Saenz / Unsplash"],
  },
  {
    id: 3, nazwa: "Mata węchowa z filcu", cena: 19.9,
    opis: "Schowaj smakołyki między filcowymi listkami. Kot szuka nosem i łapką, uspokaja się i nie nudzi.",
    obrazek: "img/mata.svg",
  },
  {
    id: 4, nazwa: "Interaktywna piłka samotoczka", cena: 19.9,
    opis: "Sama się toczy i omija przeszkody, ładowana przez USB. Zabawa, gdy jesteś poza domem.",
    obrazek: "https://images.unsplash.com/photo-1716487621020-462aa91a6af6?w=900&q=80&auto=format&fit=crop",
    zdjecia: ["https://images.unsplash.com/photo-1716487621020-462aa91a6af6?w=900&q=80&auto=format&fit=crop", "https://images.unsplash.com/photo-1669891340245-5b787bb7fa70?w=900&q=80&auto=format&fit=crop"],
    autorzy: ["Edgar Pimenta / Unsplash", "Anastasiya D / Unsplash"],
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
