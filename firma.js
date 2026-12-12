// ============================================================
//  DANE SPRZEDAWCY — wymagane prawem na stronach Regulamin, Zwroty i Impressum.
//  Wpisz swoje dane w miejsce tekstów w nawiasach [ ].
// ============================================================
const FIRMA = {
  nazwa: "Łukasz Blesiński",
  adres: "Zum Alten Strandbad 13, 13587 Berlin, Deutschland",
  nip: "",          // Steuernummer lub USt-IdNr., gdy będzie Gewerbe
  maleFirmy: "",    // wpisz "tak", jeśli wybierzesz Kleinunternehmer (§ 19 UStG)
  adresZwrotow: "Łukasz Blesiński, Zum Alten Strandbad 13, 13587 Berlin, Deutschland",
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
