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
   (Developers → API keys → **Secret key**). Na start użyj klucza testowego `sk_test_...`.
   Uwaga: klucz `pk_...` (Publishable key) tu NIE działa.
   Po każdej zmianie klucza zrób ponowne wdrożenie: Deploys → Trigger deploy.
4. Test: otwórz `https://<adres-sklepu>/.netlify/functions/checkout` — powinno być „Płatności działają”.
   Jeśli widzisz „W Netlify jest klucz publiczny (pk_...)”, wpisano zły klucz — potrzebny jest Secret key `sk_...`.
3. Klucza tajnego nigdy nie wklejaj do plików w repozytorium.

## Prawdziwe płatności (tryb live)
1. W Stripe dokończ aktywację konta (dane firmy, konto bankowe do wypłat).
2. Wyłącz tryb testowy, w Developers → API keys skopiuj **Secret key** `sk_live_...`.
3. W Netlify podmień `STRIPE_SECRET_KEY` na ten klucz i zrób ponowne wdrożenie.
4. Test: `https://<adres-sklepu>/.netlify/functions/checkout` pokaże „tryb: prawdziwe płatności”.
   Od tej chwili karty klientów są obciążane naprawdę. Karta testowa 4242… już nie zadziała.

## Zamówienia z AliExpress (półautomat)
Gdy klient zapłaci, Stripe wysyła Ci e-mail. Wtedy:
1. Otwórz `https://<adres-sklepu>/zamowienia.html` i wpisz hasło panelu.
2. Przy każdej zabawce kliknij **Zamów na AliExpress**, a adres klienta skopiuj przyciskami **Kopiuj** do formularza na AliExpress.
3. Wpisz numer zamówienia z AliExpress i kliknij **Oznacz jako zamówione**.

Ustawienie (raz): w Netlify → Site configuration → Environment variables dodaj `ADMIN_HASLO` = Twoje hasło do panelu, potem Deploys → Trigger deploy.

- Linki do ofert i ceny zakupu: plik `dostawcy.js` (klienci go nie widzą). Zakładka **Ceny i zysk** w panelu pokazuje zysk na każdej zabawce.
- Twoje dane sprzedawcy na stronach Regulamin i Zwroty: plik `firma.js`.

## Śledzenie reklam (Meta Pixel, TikTok Pixel, Google Analytics)
1. Otwórz plik `sledzenie.js` i wpisz identyfikatory w `SLEDZENIE` (meta, tiktok, google). Puste pole = wyłączone.
2. Sklep sam wysyła zdarzenia: oglądanie produktu, dodanie do koszyka, rozpoczęcie płatności i zakup (z wartością zamówienia).
3. Okienko zgody na cookies pokazuje się automatycznie, gdy wpiszesz choć jeden identyfikator. Bez kliknięcia „Accept” nic się nie ładuje (wymóg prawa UE).

## Zestawy (bundle)
Na dole `produkty.js` jest lista `ZESTAWY`: numery produktów (`zestaw`) i cena zestawu. Sklep sam pokazuje oszczędność,
proponuje zestaw na stronie produktu i w koszyku, a panel zamówień rozpisuje zestaw na pojedyncze zabawki z linkami do AliExpress.
