"use client";

import Link from "next/link";
import { ServiceGroups } from "@/components/ServiceGroups";
import { SpecialtyExplorer } from "@/components/SpecialtyExplorer";
import { CountryVisaNotes } from "@/components/CountryVisaNotes";
import { StartGuide } from "@/components/StartGuide";
import { countrySlugForName } from "@/lib/country-pages";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useI18n } from "@/lib/use-i18n";

const TRUST = [
  { title: "We work with accredited hospitals", text: "Care is arranged with accredited partner hospitals in Hyderabad." },
  { title: "Interpreters", text: "English, Spanish, German, Arabic, French, Swahili, and other languages for consultations and ward rounds." },
  { title: "Hyderabad airport", text: "Rajiv Gandhi International Airport connections, with pickup arranged on arrival." },
  { title: "Hospital quotes", text: "Request a quote for your case. Written hospital figures come after report review. Treatment guides show typical estimates only." },
];

const HYDERABAD_PROS = [
  {
    title: "Specialist hospital care",
    text: "Hyderabad has hospitals with teams in heart surgery, joint replacement, cancer care, transplants, fertility, eye care, and spine treatment. We match your reports to a partner hospital.",
  },
  {
    title: "Shorter journeys for many patients",
    text: "Rajiv Gandhi International Airport connects Hyderabad with the Gulf, East Africa, and South Asia. For many families that means a shorter flight than a long-haul trip to Europe or North America.",
  },
  {
    title: "A written quote before you travel",
    text: "Hospital charges depend on the diagnosis and the plan of care. You request a quote, reports are reviewed, and the partner hospital can share a written figure before you book flights.",
  },
  {
    title: "Support around the hospital stay",
    text: "A coordinator helps get the hospital's invitation letter for your medical visa, plus airport pickup and a stay coordinated to your requested class, budget, and other preferences. Ask on the quote form or WhatsApp.",
  },
  {
    title: "Care for you and a companion",
    text: "One companion can be planned with the stay and airport pickup. Say yes or no when you first write.",
  },
];

const JOURNEY = [
  { step: "01", title: "Free report review", text: "Share your reports. A coordinator helps arrange hospital review and a written quote for your case." },
  { step: "02", title: "Medical visa letter", text: "Once a hospital accepts your case, we get the hospital's invitation letter for your medical visa." },
  { step: "03", title: "Airport pickup & stay", text: "Airport meet-and-greet, local travel, and a recovery stay coordinated to your request, including class of stay, budget, and other preferences." },
  { step: "04", title: "Hospital & interpreter", text: "A case manager coordinates appointments, admission, interpreters, and hospital communication." },
  { step: "05", title: "Tele-follow-up", text: "After you return home, follow-up teleconsults and check-up reminders can be arranged with the treating team." },
];

const COUNTRY_GROUPS = [
  {
    title: "East Africa",
    countries: [
      { name: "Somalia", flag: "🇸🇴" },
      { name: "Kenya", flag: "🇰🇪" },
      { name: "Ethiopia", flag: "🇪🇹" },
      { name: "Tanzania", flag: "🇹🇿" },
      { name: "Uganda", flag: "🇺🇬" },
      { name: "Rwanda", flag: "🇷🇼" },
      { name: "Sudan", flag: "🇸🇩" },
      { name: "South Sudan", flag: "🇸🇸" },
      { name: "Djibouti", flag: "🇩🇯" },
    ],
  },
  {
    title: "West & Central Africa",
    countries: [
      { name: "Nigeria", flag: "🇳🇬" },
      { name: "Ghana", flag: "🇬🇭" },
      { name: "Cameroon", flag: "🇨🇲" },
      { name: "DR Congo", flag: "🇨🇩" },
      { name: "Côte d'Ivoire", flag: "🇨🇮" },
    ],
  },
  {
    title: "Southern Africa & Islands",
    countries: [
      { name: "Zambia", flag: "🇿🇲" },
      { name: "Zimbabwe", flag: "🇿🇼" },
      { name: "Malawi", flag: "🇲🇼" },
      { name: "Mozambique", flag: "🇲🇿" },
      { name: "Mauritius", flag: "🇲🇺" },
      { name: "Seychelles", flag: "🇸🇨" },
    ],
  },
  {
    title: "Middle East",
    countries: [
      { name: "Iraq", flag: "🇮🇶" },
      { name: "Yemen", flag: "🇾🇪" },
      { name: "Oman", flag: "🇴🇲" },
      { name: "Saudi Arabia", flag: "🇸🇦" },
      { name: "UAE", flag: "🇦🇪" },
      { name: "Kuwait", flag: "🇰🇼" },
      { name: "Qatar", flag: "🇶🇦" },
      { name: "Bahrain", flag: "🇧🇭" },
    ],
  },
  {
    title: "Central Asia",
    countries: [
      { name: "Uzbekistan", flag: "🇺🇿" },
      { name: "Turkmenistan", flag: "🇹🇲" },
      { name: "Tajikistan", flag: "🇹🇯" },
      { name: "Kazakhstan", flag: "🇰🇿" },
      { name: "Kyrgyzstan", flag: "🇰🇬" },
    ],
  },
  {
    title: "South Asia",
    countries: [
      { name: "Bangladesh", flag: "🇧🇩" },
      { name: "Nepal", flag: "🇳🇵" },
      { name: "Sri Lanka", flag: "🇱🇰" },
      { name: "Maldives", flag: "🇲🇻" },
      { name: "Afghanistan", flag: "🇦🇫" },
      { name: "Myanmar", flag: "🇲🇲" },
    ],
  },
  {
    title: "Global & NRI",
    countries: [
      { name: "USA", flag: "🇺🇸" },
      { name: "UK", flag: "🇬🇧" },
      { name: "Canada", flag: "🇨🇦" },
      { name: "Australia", flag: "🇦🇺" },
      { name: "Indian diaspora", flag: "🇮🇳" },
    ],
  },
];

const CARE_PATHS = [
  {
    href: "/nri-parent-care",
    title: "NRI Parent Care",
    text: "Coordinate hospital review and practical support in Hyderabad for parents. Niyyah Medical Travel will take care of elderly parents, or recovering parents, in designated elderly care centres.",
  },
  {
    href: "/health-checkups",
    title: "Health Checkups for Visitors",
    text: "Ask about a hospital health checkup during a visit to Hyderabad.",
  },
  {
    href: "/dental-eye-care",
    title: "Dental & Eye Care Trips",
    text: "Plan a dental or eye care trip, with the clinician deciding the treatment plan.",
  },
  {
    href: "/corporate-partnerships",
    title: "Corporate & Insurer Partnerships",
    text: "Companies and insurance organisations can send a partnership inquiry.",
  },
];

const FAQS = [
  {
    q: "Are the cost ranges a quote?",
    a: "Treatment pages show typical Hyderabad NRI and international-patient USD estimates for planning. Hospital charges depend on diagnosis, implants or devices, room category, and length of stay. The hospital figure is confirmed after report review, and that written figure is the quote for your case.",
  },
  {
    q: "Who provides the treatment?",
    a: "The hospital or clinic provides the treatment. Niyyah Medical Travel coordinates appointments, travel support, and communication.",
  },
  {
    q: "Do you arrange the medical visa?",
    a: "We can help get the hospital's invitation letter after a hospital accepts the case. The Indian mission issues the visa. Check current rules with the Indian embassy or consulate that serves your country.",
  },
  {
    q: "Can a family member travel with me?",
    a: "Yes. One companion can be planned with the stay and airport pickup. Say yes or no when you first write. Rooms, local transport, and interpreter support can be planned for both of you.",
  },
  {
    q: "Can you arrange the stay?",
    a: "Yes. We can coordinate the stay as you request, including class of stay, budget, and other preferences. Stay and recovery, meals, and other practical support are grouped on this page and can be arranged on request. Ask on the quote form or WhatsApp.",
  },
  {
    q: "Which languages do interpreters cover?",
    a: "English, Spanish, German, Arabic, French, and Swahili are regularly arranged. Other languages can be requested when you submit your quote.",
  },
  {
    q: "How do I follow my request after I submit it?",
    a: "You receive a tracking reference immediately. Message us on WhatsApp with that reference and we will update you.",
  },
];

export function HomeContent({ wa }: { wa: string }) {
  const { t, countryName } = useI18n();

  return (
    <main>
      <nav className="path-strip" aria-label={t("Pages for families, visitors, and partners")}>
        <div className="wrap">
          <p className="path-strip-label">{t("Start with the page that fits your visit")}</p>
          <div className="path-strip-grid">
            {CARE_PATHS.map((item) => (
              <Link key={item.href} href={item.href} className="path-strip-link">
                {t(item.title)}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="wrap grid items-center gap-10 py-14 md:grid-cols-[1.2fr_0.8fr] md:py-16">
          <div>
            <p className="hero-kicker">{t("World-class treatment in Hyderabad, fully arranged")}</p>
            <h1 className="serif mt-4 max-w-xl text-4xl leading-[1.08] md:text-[3.35rem]">
              {t("Specialist treatment in Hyderabad, guided from first report to recovery.")}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">
              {t("Niyyah Medical Travel helps international patients reach accredited hospitals in Hyderabad for specialist care, with a coordinator, interpreter, and a written hospital quote before you fly.")}
            </p>
            <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className="btn btn-primary" href="/quote">
                {t("Get a Free Treatment Quote")}
              </Link>
              <a className="btn btn-whatsapp" href={wa} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                {t("WhatsApp a coordinator")}
              </a>
            </div>
          </div>
          <aside className="hero-panel">
            <p className="hero-panel-title">{t("What patients ask first")}</p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-white/85">
              <li>{t("Which Hyderabad hospital fits this diagnosis?")}</li>
              <li>{t("What will the package cost, and what is included?")}</li>
              <li>{t("How soon can we travel, and who meets us at Hyderabad airport?")}</li>
              <li>{t("Will someone interpret in English, Spanish, German, Arabic, or another language?")}</li>
            </ul>
            <p className="mt-6 text-sm text-white/70">
              Welcome · Hola · Willkommen · أهلاً وسهلاً · Bienvenue · Karibu
            </p>
          </aside>
        </div>
      </section>

      <section id="care-paths" className="path-band scroll-mt-24" aria-labelledby="care-paths-title">
        <div className="wrap">
          <p className="eyebrow">{t("Pages for families, visitors, and partners")}</p>
          <h2 id="care-paths-title" className="serif section-title">{t("Care for families, visitors, and partners")}</h2>
          <p className="section-copy">
            {t("Choose a page for parents abroad, a visitor checkup, dental or eye care, or a partnership.")}
          </p>
          <div className="path-grid mt-6">
            {CARE_PATHS.map((item) => (
              <Link key={item.href} href={item.href} className="card path-card no-underline">
                <h3 className="block-title">{t(item.title)}</h3>
                <p className="mt-2 leading-7 text-ink-soft">{t(item.text)}</p>
                <span className="path-open">{t("Open this page")}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="support" className="wrap section-block scroll-mt-24" aria-labelledby="support-title">
        <p className="eyebrow">{t("Around the hospital stay")}</p>
        <h2 id="support-title" className="serif section-title">{t("Support we can arrange")}</h2>
        <p className="section-copy">
          {t("Ask for the help that fits your trip. These groups can be arranged on request, through the quote form or WhatsApp.")}
        </p>
        <ServiceGroups />
      </section>

      <section className="trust-band" aria-label={t("Why Hyderabad")}>
        <div className="wrap trust-strip">
          {TRUST.map((item) => (
            <article key={item.title} className="trust-item">
              <h2>{t(item.title)}</h2>
              <p>{t(item.text)}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="hyderabad" className="wrap section-block scroll-mt-24">
        <p className="eyebrow">{t("Why Hyderabad")}</p>
        <h2 className="serif section-title">{t("How treatment in Hyderabad helps international patients")}</h2>
        <p className="section-copy">
          {t("Patients choose Hyderabad for specialist hospital care, airport access, and coordinated support.")}
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {HYDERABAD_PROS.map((item, index) => (
            <article
              key={item.title}
              className={`card p-5 ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${index === HYDERABAD_PROS.length - 1 ? "md:col-span-2 lg:col-span-3" : ""}`}
            >
              <h3 className="card-title">{t(item.title)}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{t(item.text)}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="specialties" className="wrap section-block scroll-mt-24">
        <p className="eyebrow">{t("Specialties")}</p>
        <h2 className="serif section-title">{t("Nine major Hyderabad specialties")}</h2>
        <p className="section-copy">
          {t("Listed in the order international patients most often ask about for care in Hyderabad. Filter or search common procedures, open a treatment guide, then request a quote. Hospital charges are confirmed after report review. Typical stays are planning guides only.")}
        </p>
        <div className="mt-8">
          <SpecialtyExplorer />
        </div>
      </section>

      <section id="journey" className="section-band scroll-mt-24">
        <div className="wrap">
          <p className="eyebrow">{t("Patient journey")}</p>
          <h2 className="serif section-title">{t("How it works")}</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-5">
            {JOURNEY.map((item) => (
              <li key={item.step} className="journey-step">
                <span className="journey-index">{item.step}</span>
                <h3 className="card-title mt-2">{t(item.title)}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{t(item.text)}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6">
            <Link href="/#support" className="font-semibold text-teal underline">
              {t("See the support we can arrange")}
            </Link>
          </p>
        </div>
      </section>

      <section id="start" className="wrap section-block scroll-mt-24">
        <p className="eyebrow">{t("Before you write")}</p>
        <h2 className="serif section-title">{t("What to send first")}</h2>
        <p className="section-copy">
          {t("A short first message is enough to start. Use WhatsApp or the quote form.")}
        </p>
        <div className="mt-8">
          <StartGuide detailsTitle="Include these details" />
        </div>
        <p className="mt-6">
          <Link href="/start" className="font-semibold text-teal underline">
            {t("Open the first-message guide")}
          </Link>
        </p>
      </section>

      <section id="countries" className="wrap section-block scroll-mt-24">
        <p className="eyebrow">{t("International patients")}</p>
        <h2 className="serif section-title">{t("Countries we serve")}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {COUNTRY_GROUPS.map((group) => (
            <article key={group.title} className="card p-5">
              <h3 className="block-title">{t(group.title)}</h3>
              <ul className="country-chips mt-4">
                {group.countries.map((country) => {
                  const slug = countrySlugForName(country.name);
                  return (
                    <li key={country.name} className="country-chip">
                      <span aria-hidden="true">{country.flag}</span>
                      {slug ? (
                        <Link href={`/countries/${slug}`} className="no-underline">
                          {countryName(country.name)}
                        </Link>
                      ) : (
                        <span>{countryName(country.name)}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-6 text-ink-soft">
          {t("Not listed? Message us on")}{" "}
          <a className="font-semibold text-teal underline" href={wa} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          . {t("We help patients from any country.")}
        </p>
      </section>

      <section className="wrap pb-8">
        <CountryVisaNotes />
      </section>

      <section id="faq" className="wrap scroll-mt-24 pb-8">
        <p className="eyebrow">{t("FAQ")}</p>
        <h2 className="serif section-title">{t("Questions patients ask")}</h2>
        <div className="mt-6 grid gap-3">
          {FAQS.map((item) => (
            <details key={item.q} className="card faq-item p-5">
              <summary className="cursor-pointer font-semibold text-teal-deep">{t(item.q)}</summary>
              <p className="mt-3 leading-7 text-ink-soft">{t(item.a)}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="wrap py-10">
        <div className="hero cta-panel px-6 py-10 md:px-10">
          <h2 className="serif text-3xl md:text-4xl">{t("Ready for a written treatment plan?")}</h2>
          <p className="mt-3 max-w-2xl text-white/85">
            {t("Send a short summary and we will reply with next steps, hospital options, and a written quote after review.")}
          </p>
          <div className="hero-actions mt-6 flex flex-col gap-3 sm:flex-row">
            <Link className="btn btn-primary" href="/quote">{t("Get a Free Treatment Quote")}</Link>
            <Link className="btn btn-outline" href="/consult">{t("Video consultation")}</Link>
            <a className="btn btn-whatsapp" href={wa} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              {t("WhatsApp a coordinator")}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
