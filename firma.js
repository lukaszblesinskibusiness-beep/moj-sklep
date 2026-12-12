// ============================================================
//  DANE SPRZEDAWCY — wymagane prawem na stronach Regulamin i Zwroty.
//  Wpisz swoje dane w miejsce tekstów w nawiasach [ ].
// ============================================================
const FIRMA = {
  nazwa: "[Imię i nazwisko lub nazwa firmy]",
  adres: "[Ulica i numer, kod pocztowy, miasto, kraj]",
  nip: "[NIP, jeśli masz firmę — albo usuń tę linijkę]",
  adresZwrotow: "[Adres, na który klient odsyła zwrot — zwykle Twój adres]",
  dniDostawy: "7–20 dni roboczych",
};

document.querySelectorAll("[data-firma]").forEach((el) => {
  const v = FIRMA[el.dataset.firma];
  if (v) el.textContent = v; else el.closest("[data-opcjonalne]")?.remove();
});
document.querySelectorAll("[data-sklep]").forEach((el) => {
  const v = { nazwa: SKLEP.nazwa, dostawa: SKLEP.kosztDostawy.toLocaleString("pl-PL") + " €", darmowa: SKLEP.darmowaDostawaOd.toLocaleString("pl-PL") + " €", email: SKLEP.email }[el.dataset.sklep];
  if (v) el.textContent = v;
});
