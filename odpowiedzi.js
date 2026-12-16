// ============================================================
//  GOTOWE ODPOWIEDZI NA PYTANIA KLIENTÓW (zakładka „Gotowe odpowiedzi” w panelu /zamowienia.html)
//  - pytanie: o co klient pyta (po polsku, tylko dla Ciebie)
//  - kiedy:   kiedy użyć tej odpowiedzi (po polsku)
//  - tekst:   odpowiedź po angielsku, którą kopiujesz do maila
//  W nawiasach [ ] uzupełnij dane klienta przed wysłaniem.
//  Możesz dopisywać własne odpowiedzi na końcu listy.
// ============================================================
const ODPOWIEDZI = [
  {
    pytanie: "Gdzie jest moja paczka? (jeszcze nie wysłana)",
    kiedy: "Zamówienie ma mniej niż 3–4 dni i nie ma jeszcze numeru śledzenia.",
    tekst: `Hi [Name],

thank you for your order [order number]! Your toys are being prepared and will be shipped within the next few days. As soon as the parcel is on its way, you will automatically get an email with the tracking number.

Delivery usually takes 7–20 business days from the order date.

Best wishes,
The Purr Family`,
  },
  {
    pytanie: "Gdzie jest moja paczka? (wysłana)",
    kiedy: "Paczka ma już numer śledzenia.",
    tekst: `Hi [Name],

good news, your order [order number] is already on its way! Your tracking number is [tracking number]. You can follow the parcel here: https://t.17track.net/en#nums=[tracking number]

Delivery usually takes 7–20 business days. If you ordered several toys, they may arrive in separate parcels.

Best wishes,
The Purr Family`,
  },
  {
    pytanie: "Numer śledzenia nic nie pokazuje / stoi w miejscu",
    kiedy: "Klient pisze, że śledzenie nie działa albo od kilku dni nic się nie zmienia.",
    tekst: `Hi [Name],

thank you for your message. International parcels often show no updates for a few days, for example while they travel between countries or wait for customs. This is completely normal and the parcel is still moving.

We are keeping an eye on your order [order number]. If there is still no update in 7 days, please write to us again and we will check it with the carrier.

Best wishes,
The Purr Family`,
  },
  {
    pytanie: "Paczka się spóźnia (ponad 20 dni roboczych)",
    kiedy: "Minęło ponad 20 dni roboczych od zamówienia. Najpierw sprawdź śledzenie i napisz do sprzedawcy na AliExpress.",
    tekst: `Hi [Name],

we are really sorry that your parcel is taking so long. We have contacted our shipping partner about your order [order number].

If the parcel does not arrive within the next 10 days, we will send you a new one for free or give you a full refund, whichever you prefer. You don't need to do anything else.

Thank you for your patience!
The Purr Family`,
  },
  {
    pytanie: "Przyszła tylko część zamówienia",
    kiedy: "Klient zamówił kilka produktów, a dostał tylko jeden.",
    tekst: `Hi [Name],

thank you for letting us know! Different toys are shipped from different warehouses, so they often arrive in separate parcels a few days apart. The rest of your order [order number] is on its way.

If the remaining items have not arrived within 10 days, please write to us and we will sort it out right away.

Best wishes,
The Purr Family`,
  },
  {
    pytanie: "Produkt uszkodzony albo nie działa",
    kiedy: "Reklamacja. Poproś o zdjęcie. Przy tanich zabawkach najprościej wysłać nową albo zwrócić pieniądze bez odsyłania.",
    tekst: `Hi [Name],

we are so sorry about that! Could you please send us a photo or a short video of the problem? Then we will send you a new one for free or refund you, whichever you prefer.

You don't need to send the damaged item back.

Best wishes,
The Purr Family`,
  },
  {
    pytanie: "Przyszedł zły kolor / zły produkt",
    kiedy: "Klient dostał inny wariant niż zamówił.",
    tekst: `Hi [Name],

we are sorry for the mix-up! Could you please send us a photo of the item you received? We will then send you the correct one for free, or refund you if you prefer.

You can keep the wrong item, there's no need to send it back.

Best wishes,
The Purr Family`,
  },
  {
    pytanie: "Chcę anulować zamówienie",
    kiedy: "Jeśli jeszcze NIE zamówiłeś na AliExpress: zwróć pieniądze w Stripe (Payments → Refund). Jeśli już zamówiłeś: użyj drugiej części.",
    tekst: `Hi [Name],

no problem! [JEŚLI NIE WYSŁANE:] We have cancelled your order [order number] and refunded the full amount. You will see the money on your account within 5–10 days, depending on your bank.

[JEŚLI JUŻ WYSŁANE:] Your order has already been shipped, so we can't stop it anymore. When it arrives, you can simply withdraw from the purchase within 14 days, as described here: {sklep}/zwroty.html

Best wishes,
The Purr Family`,
  },
  {
    pytanie: "Chcę zwrócić (odstąpienie od umowy, 14 dni)",
    kiedy: "Klient chce oddać produkt bez podania przyczyny. Adres zwrotu to Twój adres z firma.js, NIE adres z etykiety.",
    tekst: `Hi [Name],

of course! You can withdraw from your purchase within 14 days of receiving it. Please send the item back to:

[adres zwrotu z firma.js]

Please do not send it to the sender address on the parcel label, as that is our supplier's warehouse. The cost of the return shipping is paid by you. As soon as we receive the item (or a proof of sending it), we refund your payment including the original shipping cost.

Best wishes,
The Purr Family`,
  },
  {
    pytanie: "Kot się nie bawi / nie podoba mu się",
    kiedy: "Klient jest rozczarowany, ale produkt jest sprawny.",
    tekst: `Hi [Name],

thank you for your honest feedback! Some cats need a few days to get used to a new toy. A few tips that often help:
- play with the toy together for 5–10 minutes a day,
- rub a little catnip on it,
- hide it for a day and bring it back later, so it feels new again.

If your cat still doesn't like it, you can return it within 14 days of delivery and we will refund you: {sklep}/zwroty.html

Best wishes,
The Purr Family`,
  },
  {
    pytanie: "Zmiana adresu dostawy",
    kiedy: "Jeśli jeszcze nie zamówiłeś na AliExpress, po prostu wpisz nowy adres przy zamawianiu.",
    tekst: `Hi [Name],

thank you for letting us know! [JEŚLI NIE WYSŁANE:] We have updated the shipping address for your order [order number] to: [new address].

[JEŚLI JUŻ WYSŁANE:] Unfortunately your parcel has already been shipped, so we can't change the address anymore. If the parcel comes back to us, we will send it again to your new address for free.

Best wishes,
The Purr Family`,
  },
  {
    pytanie: "Czy to bezpieczne dla mojego kota?",
    kiedy: "Pytanie przed zakupem albo po.",
    tekst: `Hi [Name],

great question! Our toys are made for cats and we choose them carefully. As with any toy, we recommend:
- supervise your cat while playing, especially with wands, feathers and small parts,
- put wand toys away after playing so your cat can't chew the string alone,
- replace a toy when it is worn out or broken.

If you tell us a bit about your cat (age, size, how they like to play), we are happy to recommend the best toy.

Best wishes,
The Purr Family`,
  },
  {
    pytanie: "Płatność nie przeszła / pobrało dwa razy",
    kiedy: "Sprawdź w Stripe (Payments), czy są dwie udane płatności. Jeśli tak, zwróć jedną (Refund).",
    tekst: `Hi [Name],

thank you for letting us know! We have checked our payments. [JEŚLI PODWÓJNA:] You were charged twice by mistake, so we have refunded the second payment. You will see it on your account within 5–10 days. [JEŚLI NIEUDANA:] The payment didn't go through, so no money was taken. Your bank may show a temporary hold that disappears within a few days. You are welcome to try again.

Best wishes,
The Purr Family`,
  },
  {
    pytanie: "Prośba o fakturę / rachunek",
    kiedy: "Stripe sam wysyła potwierdzenie płatności (Receipt). Możesz je też wysłać ponownie: Stripe → Payments → płatność → Send receipt.",
    tekst: `Hi [Name],

of course! We have just sent the receipt for your order [order number] to your email address. If you need an invoice with your company details, please send us your company name, address and VAT number and we will prepare it for you.

Best wishes,
The Purr Family`,
  },
  {
    pytanie: "Ładowanie zabawki elektronicznej (piłka, myszka, homar)",
    kiedy: "Pytania o ładowanie, baterię, włączanie.",
    tekst: `Hi [Name],

the toy charges with the USB cable included in the box. Please charge it fully before the first use (usually 1–2 hours) using a normal USB port or phone charger. To save battery, switch it off after playing.

If it still doesn't work after charging, please send us a short video and we will replace it.

Best wishes,
The Purr Family`,
  },
];

if (typeof module !== "undefined") module.exports = { ODPOWIEDZI };
