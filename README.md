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

## Automatyczne maile do klientów
Sklep sam wysyła klientom maile (po angielsku):
- **Potwierdzenie zamówienia** zaraz po płatności (z numerem zamówienia `PF-...`). Ty dostajesz krótkie powiadomienie „Nowe zamówienie” z linkiem do panelu.
- **Numer śledzenia**: w panelu, zakładka **Zamówione**, wpisujesz numer z AliExpress i klikasz **Wyślij numer klientowi**.
- **Porzucony koszyk**: tylko gdy klient zaznaczy w koszyku zgodę. Jeśli nie zapłaci w ciągu 1 godziny, dostaje jedno przypomnienie z linkiem do dokończenia zamówienia.

Ustawienie (raz):
1. Załóż darmowe konto na **resend.com** → **Domains** → **Add domain** → wpisz domenę sklepu i dodaj pokazane rekordy DNS u swojego dostawcy domeny. Poczekaj, aż status będzie „Verified”.
2. Resend → **API Keys** → **Create API key** (uprawnienie: Sending access). Skopiuj klucz `re_...`.
3. W Netlify → Environment variables dodaj:
   - `RESEND_API_KEY` = klucz `re_...`
   - `MAIL_OD` = `The Purr Family <hello@twojadomena.com>` (adres z domeny zweryfikowanej w Resend)
4. W Stripe → Developers → **Webhooks** → **Add endpoint**:
   - adres: `https://<adres-sklepu>/.netlify/functions/stripe-webhook`
   - zdarzenia: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.expired`
   - po zapisaniu kliknij **Reveal** przy „Signing secret” i skopiuj `whsec_...`.
5. W Netlify dodaj `STRIPE_WEBHOOK_SECRET` = `whsec_...` i zrób Deploys → Trigger deploy.
   Jeśli Stripe pokazuje przy zdarzeniu odpowiedź „Zły podpis”, sekret w Netlify jest z innego webhooka: skopiuj go jeszcze raz z tego webhooka, który ma adres sklepu, i wdróż ponownie.
6. Test: otwórz `https://<adres-sklepu>/.netlify/functions/stripe-webhook`. Powinno być „Maile działają”.

Treść maili zmienisz w pliku `maile.js`. Odpowiedzi klientom odpisujesz ze swojej skrzynki (pole „odpowiedz do” to Twój e-mail ze `SKLEP.email`).

## Gotowe odpowiedzi na pytania klientów
W panelu zamówień zakładka **Gotowe odpowiedzi**: kliknij pytanie, uzupełnij pola w [ ] i skopiuj odpowiedź do maila.
Teksty są w pliku `odpowiedzi.js`, możesz dopisywać własne. Klienci mają też stronę `/faq.html` z odpowiedziami na najczęstsze pytania (link w stopce).

## Google (SEO)
Każdy produkt ma teraz własną stronę, np. `/toys/snuffle-mat/`, którą Google może znaleźć i pokazać w wynikach (z ceną i zdjęciem).
Te strony, `sitemap.xml` i `robots.txt` tworzy plik `seo/zbuduj.js` z listy w `produkty.js`. Netlify uruchamia go sam przy każdym wdrożeniu,
więc po dodaniu lub zmianie produktu nic więcej nie trzeba robić. (Ręcznie: `node seo/zbuduj.js`.)
- Adres sklepu dla Google ustawiasz w `produkty.js` → `SKLEP.domena`.
- Tytuł i opis strony głównej oraz tekst „Toys and accessories for indoor cats” zmienisz w `seo/zbuduj.js`.
- Plików w folderze `toys/` nie edytuj ręcznie, bo przy następnym wdrożeniu zostaną nadpisane.

Raz, ręcznie: dodaj sklep do **Google Search Console** (search.google.com/search-console), potwierdź domenę i wyślij mapę strony `https://thepurrfamily.com/sitemap.xml`.

## Opinie klientów
Opinię może wystawić **tylko klient, który kupił** produkt. Nie da się dodać opinii bez zakupu ani wpisać fałszywej.
- **Prośba o opinię** idzie mailem sama, **18 dni po wysłaniu numeru śledzenia** (zmienisz w `produkty.js` → `SKLEP.opinieDniPoWysylce`). Każdy klient dostaje najwyżej jedną prośbę na zamówienie.
  W panelu, zakładka **Zamówione**, możesz też kliknąć **Wyślij prośbę teraz** (np. gdy klient napisał, że paczka doszła).
- Klient klika w mailu **Write a review**, wybiera gwiazdki (1–5) i może dopisać tekst. Opinia od razu pojawia się na stronie produktu z oznaczeniem „Verified buyer”, a Ty dostajesz maila.
- Gwiazdki widać na kafelkach na stronie głównej i przy nazwie produktu. Google dostaje średnią ocenę (dane strukturalne), więc może pokazać gwiazdki w wynikach wyszukiwania.
- Panel → zakładka **Opinie**: wszystkie opinie, przycisk **Ukryj** tylko na spam, wulgaryzmy albo dane osobowe. Uczciwych słabych opinii nie ukrywaj: w UE to zabronione.
- W mailu z potwierdzeniem zamówienia klient ma link, żeby zrezygnować z prośby o opinię.

Nic nie trzeba ustawiać: opinie zapisują się w **Netlify Blobs** (darmowa baza w Netlify, bez nowego konta), a wysyłka używa tych samych ustawień co inne maile (Resend + Stripe).
Prośby wysyła codziennie o 8:00 (UTC) funkcja `opinie-prosby` (Netlify → Logs → Functions pokaże, ile wysłano).

## Języki sklepu (przełącznik 🌐 w nagłówku)
Klient wybiera język w prawym górnym rogu: English, Polski, Deutsch, Français, Español, Italiano, Nederlands, Português, Русский, Українська.
Przy pierwszej wizycie sklep sam włącza język przeglądarki klienta (jeśli go mamy), potem pamięta wybór.
- Teksty pisz dalej po angielsku (w `produkty.js` i plikach `.html`). Tłumaczenia są w `jezyki/<kod>.json`
  w formacie `"angielski tekst": "tłumaczenie"`. Liczby i ceny są zamieniane na `{0}`, `{1}`…
- Tekst bez tłumaczenia po prostu zostaje po angielsku, nic się nie psuje.
- Nowy produkt lub zmieniony opis: uruchom `node jezyki/zbierz.js` (potrzebny Playwright). Pokaże, czego brakuje
  w każdym języku, i odświeży `jezyki/teksty.json`. Brakujące teksty dopisz do plików `jezyki/*.json` (albo poproś Claude).
- Nowy język: dodaj go do listy `JEZYKI` na górze `jezyki.js` i utwórz plik `jezyki/<kod>.json`.
- Nazwa sklepu, opinie klientów i adres e-mail nie są tłumaczone. Google dalej widzi sklep po angielsku.

## Strony po niemiecku dla Google (/de/)
Przełącznik języka tłumaczy sklep dopiero w przeglądarce, więc Google widzi go po angielsku.
Dlatego `seo/zbuduj.js` (przy każdym wdrożeniu) robi też gotowe strony po niemiecku: `/de/` i `/de/toys/<produkt>/`,
z tym samym słownikiem `jezyki/de.json`, i dopisuje Google, która strona jest w jakim języku (hreflang, także w sitemap.xml).
Na stronie `/de/` wybór innego języka w 🌐 przenosi na stronę angielską. Brakujące tłumaczenie = tekst zostaje po angielsku.
