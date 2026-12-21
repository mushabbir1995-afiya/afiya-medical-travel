"use client";

import type { CountryPage } from "@/lib/country-pages";
import { getCountryTravel } from "@/lib/country-travel";
import { useI18n } from "@/lib/use-i18n";

const AIRPORT = "https://www.hyderabad.aero/";
const AIRLINES = "https://www.hyderabad.aero/passenger-airline";
const TIMETABLE = "https://www.hyderabad.aero/flight-timetable";
const E_ARRIVAL = "https://indianvisaonline.gov.in/earrival/";

export function CountryFlightNotes({ country }: { country: CountryPage }) {
  const { t, countryName } = useI18n();
  const travel = getCountryTravel(country.slug);
  const name = countryName(country.name);
  const listed = travel.flights
    .map((flight) => (flight.city ? t("{airline} to {city}", { airline: flight.airline, city: flight.city }) : flight.airline))
    .join(", ");

  return (
    <section className="card p-6">
      <p className="eyebrow">{t("Flights to Hyderabad")}</p>
      <h2 className="block-title">{t("Arrival is at Rajiv Gandhi International Airport")}</h2>
      <div className="mt-3 grid gap-3 leading-7 text-ink-soft">
        <p>{t("Treatment is arranged in Hyderabad. Arrival is at Rajiv Gandhi International Airport, and airport pickup can be arranged.")}</p>
        {travel.flights.length > 0 ? (
          <p>
            {t("The official Hyderabad airport airline list names these services: {services}.", { services: listed })}
          </p>
        ) : (
          <p>
            {t("The official Hyderabad airport airline list we checked does not name a direct service from {country}. A connection may be needed.", { country: name })}
          </p>
        )}
        <p>{t("Check the current schedule with the airline and the official Hyderabad airport timetable. This page does not list flight times or fares.")}</p>
        <p>{t("Hyderabad airport advises that some international flights may be disrupted, and passengers should verify flight status with the airline.")}</p>
        <p>
          {t("From 1 April 2026, Hyderabad airport advises foreign nationals to complete the official e-Arrival Card within 72 hours before arrival.")}{" "}
          <a className="font-semibold text-teal underline" href={E_ARRIVAL} target="_blank" rel="noopener noreferrer">
            {t("e-Arrival Card")}
          </a>
          .
        </p>
        <p>
          <a className="font-semibold text-teal underline" href={AIRPORT} target="_blank" rel="noopener noreferrer">
            {t("Official Hyderabad airport")}
          </a>
          {" · "}
          <a className="font-semibold text-teal underline" href={AIRLINES} target="_blank" rel="noopener noreferrer">
            {t("Airline list")}
          </a>
          {" · "}
          <a className="font-semibold text-teal underline" href={TIMETABLE} target="_blank" rel="noopener noreferrer">
            {t("Flight timetable")}
          </a>
        </p>
      </div>
    </section>
  );
}
