import Link from "next/link";
import { SpecialtyExplorer } from "@/components/SpecialtyExplorer";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { whatsappHref } from "@/lib/config";

const TRUST = [
  { title: "We work with accredited hospitals", text: "Care is arranged with accredited partner hospitals in Hyderabad. The hospital remains responsible for treatment." },
  { title: "Interpreters", text: "English, Spanish, German, Arabic, French, Swahili, and other languages for consultations and ward rounds." },
  { title: "Hyderabad airport", text: "Rajiv Gandhi International Airport connections, with pickup arranged on arrival." },
  { title: "Hospital quotes", text: "Request a quote for your case. Written hospital figures come after report review, not from a published price list." },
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
    text: "A coordinator helps with the invitation letter used for a medical visa, airport pickup, a recovery-friendly stay, and remote follow-up after you return home.",
  },
  {
    title: "Care for you and a companion",
    text: "Most patients travel with one family member. Planning can cover rooms, local transport, and interpreter support for both of you.",
  },
];

const JOURNEY = [
  { step: "01", title: "Free report review", text: "Share your reports. A coordinator helps arrange hospital review and a written quote for your case." },
  { step: "02", title: "Medical visa letter", text: "Once a hospital accepts your case, we issue the invitation letter used for an Indian medical visa." },
  { step: "03", title: "Airport pickup & stay", text: "Arrival transfer, a recovery-friendly stay, and local orientation for you and your companion." },
  { step: "04", title: "Hospital & interpreter", text: "Appointments, admission, and daily coordination, with an interpreter beside you when you need one." },
  { step: "05", title: "Tele-follow-up", text: "After you return home, we help schedule remote reviews with the treating team." },
];

const MARKETS = [
  {
    title: "Middle East desk",
    places: "UAE, Oman, Saudi Arabia, Kuwait, Iraq, Yemen",
    text: "Arabic-speaking coordination, family-travel planning, and hospital options used by Gulf patients.",
  },
  {
    title: "Africa desk",
    places: "Kenya, Tanzania, Ethiopia, Nigeria, Ghana",
    text: "English, French, and Swahili support, with guidance on visas, escorts, and longer recovery stays.",
  },
  {
    title: "South & Central Asia desk",
    places: "Bangladesh, Maldives, Sri Lanka, Nepal, Uzbekistan",
    text: "Short-haul planning for patients who want specialist care in Hyderabad without a long-haul journey.",
  },
  {
    title: "Global / NRI desk",
    places: "US, UK, Canada, Australia, and diaspora families",
    text: "Self-pay pathways, second opinions, and scheduling that respects work and family calendars abroad.",
  },
];

const FAQS = [
  {
    q: "Why are there no prices on this site?",
    a: "Hospital charges depend on diagnosis, implants or devices, room category, and length of stay. We do not publish sample USD ranges. Request a quote and the partner hospital can provide a written figure after reviewing your reports.",
  },
  {
    q: "Are you a hospital?",
    a: "No. Afiya Medical Travel is a facilitator, not a hospital. We coordinate appointments, travel support, and communication. Treatment is provided by the hospital or clinic.",
  },
  {
    q: "Do you arrange the medical visa?",
    a: "We provide the hospital invitation letter and a document checklist. The visa itself is issued by the Indian mission or e-visa system for your country.",
  },
  {
    q: "Can a family member travel with me?",
    a: "Yes. Most patients travel with one companion. We can help plan rooms, local transport, and interpreter support for both of you.",
  },
  {
    q: "Which languages do interpreters cover?",
    a: "English, Spanish, German, Arabic, French, and Swahili are regularly arranged. Other languages can be requested when you submit your quote.",
  },
  {
    q: "How do I follow my request after I submit it?",
    a: "You receive a tracking reference immediately. Create a patient account with the same email on the device you used to submit, and the request appears in your portal.",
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
        <p className="text-sm font-semibold tracking-[0.16em] text-copper uppercase">Why Hyderabad</p>
        <h2 className="serif mt-2 text-4xl text-teal-deep">How treatment in Hyderabad helps international patients</h2>
        <p className="mt-3 max-w-2xl text-ink-soft">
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

      <section id="specialties" className="wrap scroll-mt-24 py-16">
        <p className="text-sm font-semibold tracking-[0.16em] text-copper uppercase">Specialties</p>
        <h2 className="serif mt-2 text-4xl text-teal-deep">Nine major Hyderabad specialties</h2>
        <p className="mt-3 max-w-2xl text-ink-soft">
          Filter or search common procedures, then request a quote. Hospital charges are confirmed
          after report review. Typical stays are planning guides only.
        </p>
        <div className="mt-8">
          <SpecialtyExplorer />
        </div>
      </section>

      <section id="journey" className="scroll-mt-24 bg-sand/70 py-16">
        <div className="wrap">
          <p className="text-sm font-semibold tracking-[0.16em] text-copper uppercase">Patient journey</p>
          <h2 className="serif mt-2 text-4xl text-teal-deep">How it works</h2>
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

      <section id="markets" className="wrap scroll-mt-24 py-16">
        <p className="text-sm font-semibold tracking-[0.16em] text-copper uppercase">Markets we serve</p>
        <h2 className="serif mt-2 text-4xl text-teal-deep">Regional desks for the journeys patients actually take</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {MARKETS.map((market) => (
            <article key={market.title} className="card p-6">
              <h3 className="serif text-2xl text-teal-deep">{market.title}</h3>
              <p className="mt-1 text-sm font-semibold text-copper">{market.places}</p>
              <p className="mt-3 leading-7 text-ink-soft">{market.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="wrap scroll-mt-24 pb-8">
        <h2 className="serif text-4xl text-teal-deep">Questions patients ask</h2>
        <div className="mt-6 grid gap-3">
          {FAQS.map((item) => (
            <details key={item.q} className="card p-5">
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
            <Link className="btn btn-ghost" href="/sign-up">Create a patient account</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
