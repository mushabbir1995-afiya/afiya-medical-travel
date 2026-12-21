"use client";

import type { CountryPage } from "@/lib/country-pages";
import { getCountryTravel } from "@/lib/country-travel";
import { useI18n } from "@/lib/use-i18n";

const E_VISA_HOME = "https://indianvisaonline.gov.in";
const E_VISA_APPLY = "https://indianvisaonline.gov.in/evisa/tvoa.html";
const E_VISA_FEES = "https://indianvisaonline.gov.in/evisa/images/eTV_revised_fee_final.pdf";
const BOI = "https://boi.gov.in";

export function CountryVisaNotes({ country }: { country?: CountryPage }) {
  const { t, countryName } = useI18n();
  const travel = country ? getCountryTravel(country.slug) : null;
  const name = country ? countryName(country.name) : "";

  return (
    <section className="card p-6">
      <p className="eyebrow">{t("Medical visa")}</p>
      <h2 className="block-title">{t("How the e-Medical Visa works")}</h2>
      <div className="mt-3 grid gap-3 leading-7 text-ink-soft">
        <p>
          {t("After a hospital accepts your case, Niyyah Medical Travel can help arrange the hospital invitation letter for your medical visa. You apply to the Indian embassy or consulate for your country. An attendant visa can be requested for a companion when the hospital letter supports it.")}
        </p>
        <p>{t("Apply only on the official Government of India e-Visa portal. The portal lists e-Medical Visa and e-Medical Attendant Visa among the e-Visa categories.")}</p>
        <p>{t("Apply online, upload the photo and passport page, pay the e-Visa fee, receive the Electronic Travel Authorization by email, and present the printed authorisation at immigration, where the visa is stamped.")}</p>
        <p>{t("Indian mission guidance says eligible applicants may apply for an e-Medical Visa or e-Medical Attendant Visa at least 4 days before arrival, within a 120-day window.")}</p>
        <p>{t("For an e-Medical Visa, mission guidance asks for the passport bio page and a hospital letter on letterhead with the admission date or tentative date. An attendant application needs the passport bio page.")}</p>
        <p>{t("Only two e-Medical Attendant Visas are granted against one e-Medical Visa, according to Indian mission guidance.")}</p>
        <p>{t("Confirm that the Electronic Travel Authorization status is GRANTED before travel. Biometrics are captured at immigration on arrival.")}</p>
        <p>{t("The Government of India does not charge an emergency or express e-Visa fee.")}</p>
        <p>{t("The official e-Visa portal currently describes e-Medical and e-Medical Attendant visas as valid for one year from arrival, with multiple entries. Some Indian mission pages describe a shorter validity. Check the portal and the embassy or consulate before you apply.")}</p>
        {travel && country ? (
          travel.evisaFee ? (
            <p>
              {t("The official e-Visa fee list dated 15 April 2026 shows an e-Medical Visa fee of {medical} and an e-Medical Attendant Visa fee of {attendant} for {country}. Check the current list. Fees can change, and a visa is not guaranteed.", {
                medical: String(travel.evisaFee.medical),
                attendant: String(travel.evisaFee.attendant),
                country: name,
              })}
            </p>
          ) : (
            <p>
              {t("{country} was not named on the official e-Visa fee list dated 15 April 2026. Check the current list and apply through the Indian embassy or consulate that serves your country if an e-Visa is not available.", {
                country: name,
              })}
            </p>
          )
        ) : (
          <p>{t("e-Visa fees depend on nationality. Check the official fee list for the current amount.")}</p>
        )}
        <p>{t("Indian mission fee guidance describes e-Visa fees in US dollars. Check the current official list.")}</p>
        <p>
          {t("India's official e-Visa portal:")}{" "}
          <a className="font-semibold text-teal underline" href={E_VISA_HOME} target="_blank" rel="noopener noreferrer">
            indianvisaonline.gov.in
          </a>
          .
        </p>
        <p>
          <a className="font-semibold text-teal underline" href={E_VISA_APPLY} target="_blank" rel="noopener noreferrer">
            {t("Official e-Visa application page")}
          </a>
          {" · "}
          <a className="font-semibold text-teal underline" href={E_VISA_FEES} target="_blank" rel="noopener noreferrer">
            {t("Official e-Visa fee list")}
          </a>
          {" · "}
          <a className="font-semibold text-teal underline" href={BOI} target="_blank" rel="noopener noreferrer">
            {t("Bureau of Immigration")}
          </a>
        </p>
        <p>{t("Check current rules with the Indian embassy or consulate that serves your country.")}</p>
      </div>
    </section>
  );
}
