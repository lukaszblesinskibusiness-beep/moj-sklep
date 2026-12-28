// Codziennie rano Netlify sam uruchamia tę funkcję.
// Wysyła prośbę o opinię klientom, którym numer śledzenia wysłano
// co najmniej SKLEP.opinieDniPoWysylce dni temu (paczka powinna już dojść).
// Każdy klient dostaje najwyżej jedną prośbę na zamówienie.
import O from "../../opinie.js";

export default async () => {
  if (!(process.env.RESEND_API_KEY && process.env.MAIL_OD && process.env.STRIPE_SECRET_KEY)) {
    console.log("Prośby o opinię: brak ustawień maili lub Stripe, pomijam.");
    return;
  }
  const wynik = await O.wyslijZaplanowane();
  console.log(`Prośby o opinię: wysłano ${wynik.wyslane}, błędy ${wynik.bledy}`);
};

export const config = { schedule: "0 8 * * *" };
