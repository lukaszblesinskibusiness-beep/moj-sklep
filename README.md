# Kocie Zabawki

Prosty sklep internetowy: lista produktów, koszyk i formularz zamówienia.
Działa bez serwera, więc można go za darmo opublikować na GitHub Pages.

## Jak zmienić produkty
Otwórz plik `produkty.js` i edytuj listę `PRODUKTY` (nazwa, cena, opis, zdjęcie).
Na dole tego pliku wpisz swój e-mail w `SKLEP.email` — tam będą przychodzić zamówienia.

## Jak opublikować za darmo (GitHub Pages)
1. W repozytorium wejdź w **Settings → Pages**.
2. W „Branch” wybierz `main` i folder `/ (root)`, kliknij **Save**.
3. Po minucie sklep będzie pod adresem `https://<twoja-nazwa>.github.io/moj-sklep/`.

## Co dalej
- Płatności online (np. Przelewy24, PayU, Stripe) — do dodania, gdy wybierzesz operatora.
- Na razie zamówienie wysyłane jest e-mailem do sklepu.

## Płatności online (Stripe)
Przycisk „Zapłać online” otwiera bezpieczną stronę płatności Stripe
(karta, Apple Pay, Google Pay, Przelewy24, Klarna i inne — zależnie od kraju klienta).
Waluta: euro (zmienisz w `produkty.js`, pole `waluta`). BLIK działa tylko w złotówkach.
Metody płatności włączasz w panelu Stripe: Settings → Payment methods.

Płatności wymagają darmowego hostingu Netlify (GitHub Pages nie wystarczy):
1. Na netlify.com: „Add new site” → „Import from GitHub” → wybierz to repozytorium.
2. W Site settings → Environment variables dodaj `STRIPE_SECRET_KEY` = Twój klucz tajny ze Stripe
   (Developers → API keys). Na start użyj klucza testowego `sk_test_...`.
3. Klucza tajnego nigdy nie wklejaj do plików w repozytorium.
