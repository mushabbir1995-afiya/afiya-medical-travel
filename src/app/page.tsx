import Link from "next/link";
import { SpecialtyExplorer } from "@/components/SpecialtyExplorer";
import { VisaNotes } from "@/components/VisaNotes";
import { countrySlugForName } from "@/lib/country-pages";
import { StartGuide } from "@/components/StartGuide";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { whatsappHref } from "@/lib/config";

const TRUST = [
  { title: "We work with accredited hospitals", text: "Care is arranged with accredited partner hospitals in Hyderabad. The hospital remains responsible for treatment." },
  { title: "Interpreters", text: "English, Spanish, German, Arabic, French, Swahili, and other languages for consultations and ward rounds." },
  { title: "Hyderabad airport", text: "Rajiv Gandhi International Airport connections, with pickup arranged on arrival." },
  { title: "Hospital quotes", text: "Request a quote for your case. Written hospital figures come after report review. Treatment guides show typical estimates only." },
];

const HYDERABAD_PROS = [
  {
    title: "Specialist hospital care",
    text: "Hyderabad has hospitals with teams in heart surgery, joint replacement, cancer care, transplants, fertility, eye care, and spine treatment. We match your reports to a partner hospital; the hospital provides the treatment.",
  },
  {
    title: "Shorter journeys for many patients",
    text: "Rajiv Gandhi International Airport connects Hyderabad with the Gulf, East Africa, and South Asia. For many families that means a shorter flight than a long-haul trip to Europe or North America.",
  },
  {
    title: "Language support on the ground",
    text: "We arrange interpreters in English, Spanish, German, Arabic, French, Swahili, and other languages for consultations, admission, and ward rounds.",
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

const AFIYA_STANDS_OUT = [
  {
    title: "Hyderabad specialist hospitals",
    text: "We work with accredited hospitals in Hyderabad and match your reports to a partner team. The hospital provides the treatment.",
  },
  {
    title: "Report review before travel",
    text: "A coordinator helps arrange hospital review of your reports and a written quote before you book flights.",
  },
  {
    title: "Medical visa invitation letter",
    text: "Once a hospital accepts your case, we get the hospital's invitation letter for your medical visa.",
  },
  {
    title: "Airport pickup",
    text: "Arrival transfer from Hyderabad airport can be arranged for you and your companion.",
  },
  {
    title: "Interpreters",
    text: "Interpreters can be arranged in English, Spanish, German, Arabic, French, Swahili, and other languages.",
  },
  {
    title: "Stay and practical support on request",
    text: "We can coordinate the stay to your requested class, budget, and other preferences. Flats, to-and-fro commute, meal planners, physiotherapy, and other practical support that fits a medical stay can be arranged on request.",
  },
  {
    title: "Written coordination",
    text: "Next steps, hospital options, and the written hospital quote are shared in writing after report review.",
  },
  {
    title: "WhatsApp access",
    text: "You can message a coordinator on WhatsApp to ask about treatment, travel, or the stay.",
  },
];

const JOURNEY = [
  { step: "01", title: "Free report review", text: "Share your reports. A coordinator helps arrange hospital review and a written quote for your case." },
  { step: "02", title: "Medical visa letter", text: "Once a hospital accepts your case, we get the hospital's invitation letter for your medical visa." },
  { step: "03", title: "Airport pickup & stay", text: "Arrival transfer and a recovery stay coordinated to your request, including class of stay, budget, and other preferences." },
  { step: "04", title: "Hospital & interpreter", text: "Appointments, admission, and daily coordination, with an interpreter beside you when you need one." },
  { step: "05", title: "Tele-follow-up", text: "After you return home, we help schedule remote reviews with the treating team." },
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

const FAQS = [
  {
    q: "Are the cost ranges a quote?",
    a: "No. Treatment pages show typical Hyderabad NRI and international-patient USD estimates for planning. They are not a quote or a guarantee. Hospital charges depend on diagnosis, implants or devices, room category, and length of stay. The hospital figure is confirmed after report review. Request a quote or message us on WhatsApp.",
  },
  {
    q: "Are you a hospital?",
    a: "No. Afiya Medical Travel is a facilitator, not a hospital. We coordinate appointments, travel support, and communication. Treatment is provided by the hospital or clinic.",
  },
  {
    q: "Do you arrange the medical visa?",
    a: "We can help get the hospital's invitation letter after a hospital accepts the case. The Indian mission for your country issues the visa. Afiya does not issue visas, and a visa is not guaranteed. Requirements can differ by country, so confirm them with that mission.",
  },
  {
    q: "Can a family member travel with me?",
    a: "Yes. One companion can be planned with the stay and airport pickup. Say yes or no when you first write. Rooms, local transport, and interpreter support can be planned for both of you.",
  },
  {
    q: "Can you arrange the stay?",
    a: "Yes. We can coordinate the stay as you request, including class of stay, budget, and other preferences. Flats, to-and-fro commute, meal planners, physiotherapy, and other practical support that fits a medical stay can be arranged on request. Ask on the quote form or WhatsApp. Afiya does not own hotels, run a fixed stay package, or guarantee a specific property.",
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

export default function HomePage() {
  const wa = whatsappHref();

  return (
    <main>
      <section className="hero">
        <div className="wrap grid items-center gap-10 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-20">
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-gold uppercase">World-class treatment in Hyderabad, fully arranged</p>
            <h1 className="serif mt-4 max-w-xl text-4xl leading-tight md:text-6xl">
              Specialist treatment in Hyderabad, guided from first report to recovery.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/85">
              Afiya Medical Travel helps international patients reach accredited hospitals in Hyderabad
              for specialist care, with a coordinator, interpreter, and a written hospital quote before you fly.
            </p>
            <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className="btn btn-primary" href="/quote">
                Get a Free Treatment Quote
              </Link>
              <a className="btn btn-whatsapp" href={wa} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                WhatsApp a coordinator
              </a>
            </div>
          </div>
          <aside className="rounded-[28px] border border-white/15 bg-white/10 p-6 backdrop-blur">
            <p className="text-sm font-semibold text-gold">What patients ask first</p>
            <ul className="mt-4 space-y-4 text-sm leading-6 text-white/90">
              <li>Which Hyderabad hospital fits this diagnosis?</li>
              <li>What will the package cost, and what is included?</li>
              <li>How soon can we travel, and who meets us at Hyderabad airport?</li>
              <li>Will someone interpret in English, Spanish, German, Arabic, or another language?</li>
            </ul>
            <p className="mt-6 text-sm text-white/75">
              Welcome · Hola · Willkommen · أهلاً وسهلاً · Bienvenue · Karibu
            </p>
          </aside>
        </div>
      </section>

      <section className="wrap -mt-8 grid gap-4 md:grid-cols-4" aria-label="Why Hyderabad">
        {TRUST.map((item) => (
          <article key={item.title} className="card p-5">
            <h2 className="font-semibold text-teal-deep">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-ink-soft">{item.text}</p>
          </article>
        ))}
      </section>

      <section id="hyderabad" className="wrap scroll-mt-24 py-16">
        <p className="eyebrow">Why Hyderabad</p>
        <h2 className="serif section-title">How treatment in Hyderabad helps international patients</h2>
        <p className="section-copy">
          Patients choose Hyderabad for specialist hospital care, airport access, and coordinated support.
          Afiya Medical Travel is a facilitator, not a hospital.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {HYDERABAD_PROS.map((item) => (
            <article key={item.title} className="card p-5">
              <h3 className="font-semibold text-teal-deep">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="stands-out" className="wrap scroll-mt-24 pb-16">
        <p className="eyebrow">Why patients coordinate with us</p>
        <h2 className="serif section-title">How Afiya stands out</h2>
        <p className="section-copy">
          Afiya Medical Travel is a facilitator, not a hospital. These are the parts of treatment in Hyderabad
          we arrange around the hospital&apos;s care.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {AFIYA_STANDS_OUT.map((item) => (
            <article key={item.title} className="card p-5">
              <h3 className="font-semibold text-teal-deep">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="specialties" className="wrap scroll-mt-24 py-16">
        <p className="eyebrow">Specialties</p>
        <h2 className="serif section-title">Nine major Hyderabad specialties</h2>
        <p className="section-copy">
          Listed in the order international patients most often ask about for care in Hyderabad. Filter or search
          common procedures, open a treatment guide, then request a quote. Hospital charges are confirmed after
          report review. Typical stays are planning guides only.
        </p>
        <div className="mt-8">
          <SpecialtyExplorer />
        </div>
      </section>

      <section id="journey" className="scroll-mt-24 bg-sand/70 py-16">
        <div className="wrap">
          <p className="eyebrow">Patient journey</p>
          <h2 className="serif section-title">How it works</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-5">
            {JOURNEY.map((item) => (
              <li key={item.step} className="card p-5">
                <span className="text-sm font-bold text-copper">{item.step}</span>
                <h3 className="mt-2 font-semibold text-teal-deep">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="start" className="wrap scroll-mt-24 py-16">
        <p className="eyebrow">Before you write</p>
        <h2 className="serif section-title">What to send first</h2>
        <p className="section-copy">
          A short first message is enough to start. Use WhatsApp or the quote form. Do not send passport
          numbers in the first message.
        </p>
        <div className="mt-8">
          <StartGuide />
        </div>
        <p className="mt-6">
          <Link href="/start" className="font-semibold text-teal underline">
            Open the first-message guide
          </Link>
        </p>
      </section>

      <section id="countries" className="wrap scroll-mt-24 py-16">
        <p className="eyebrow">International patients</p>
        <h2 className="serif section-title">Countries we serve</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {COUNTRY_GROUPS.map((group) => (
            <article key={group.title} className="card p-5">
              <h3 className="serif text-2xl text-teal-deep">{group.title}</h3>
              <ul className="country-chips mt-4">
                {group.countries.map((country) => {
                  const slug = countrySlugForName(country.name);
                  return (
                    <li key={country.name} className="country-chip">
                      <span aria-hidden="true">{country.flag}</span>
                      {slug ? (
                        <Link href={`/countries/${slug}`} className="no-underline">
                          {country.name}
                        </Link>
                      ) : (
                        <span>{country.name}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-6 text-ink-soft">
          Not listed? Message us on{" "}
          <a className="font-semibold text-teal underline" href={wa} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          . We help patients from any country.
        </p>
      </section>

      <section className="wrap pb-8">
        <VisaNotes />
      </section>

      <section id="faq" className="wrap scroll-mt-24 pb-8">
        <p className="eyebrow">FAQ</p>
        <h2 className="serif section-title">Questions patients ask</h2>
        <div className="mt-6 grid gap-3">
          {FAQS.map((item) => (
            <details key={item.q} className="card faq-item p-5">
              <summary className="cursor-pointer font-semibold text-teal-deep">{item.q}</summary>
              <p className="mt-3 leading-7 text-ink-soft">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="wrap py-10">
        <div className="hero rounded-[28px] px-6 py-10 md:px-10">
          <h2 className="serif text-3xl md:text-4xl">Ready for a written treatment plan?</h2>
          <p className="mt-3 max-w-2xl text-white/85">
            Send a short summary and we will reply with next steps, hospital options, and a written quote after review.
          </p>
          <div className="hero-actions mt-6 flex flex-col gap-3 sm:flex-row">
            <Link className="btn btn-primary" href="/quote">Get a Free Treatment Quote</Link>
            <a className="btn btn-whatsapp" href={wa} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              WhatsApp a coordinator
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
