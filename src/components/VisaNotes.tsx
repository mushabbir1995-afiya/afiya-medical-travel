const EMBASSY_MEDICAL = "https://www.indianembassydublin.gov.in/page/medical/";
const EMBASSY_VISA = "https://www.indianembassydublin.gov.in/page/medical-visa2/";
const EMBASSY_ESCORT = "https://www.indianembassydublin.gov.in/page/m-escort-visa/";

export function VisaNotes() {
  return (
    <section className="card p-6">
      <p className="eyebrow">Medical visa</p>
      <h2 className="serif text-2xl text-teal-deep">The Indian mission issues the visa</h2>
      <p className="mt-3 leading-7 text-ink-soft">
        Afiya Medical Travel is a facilitator, not a hospital, and Afiya does not issue visas. The Indian
        embassy or consulate for your country decides the medical visa and any attendant visa. A hospital
        invitation letter is not a visa, and a visa is not guaranteed.
      </p>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
        <li>
          The Embassy of India in Dublin says a medical visa is given for medical treatment. The duration
          and number of entries depend on the illness and the treatment certified by the Indian consulting doctor.
        </li>
        <li>
          That embassy asks for letters from the hospital in India explaining the treatment, its duration,
          and the cost, signed and stamped by the hospital.
        </li>
        <li>
          The same embassy says a medical escort visa is for a person accompanying a patient. At most two
          escorts are permitted, and the escort visa runs with the patient&apos;s visa. The escort papers
          include a doctor or hospital letter certifying that an attendant is required in India.
        </li>
        <li>
          Once a hospital accepts your case, Afiya can help get the hospital&apos;s invitation letter. You
          apply to the Indian mission. Requirements can differ by country, so confirm the current rules with
          the Indian mission for your country before you apply.
        </li>
      </ul>
      <p className="mt-4 text-sm leading-6 text-ink-soft">
        Sources:{" "}
        <a className="font-semibold text-teal underline" href={EMBASSY_MEDICAL} target="_blank" rel="noopener noreferrer">
          Embassy of India, Dublin, India Medical Tourism
        </a>
        {", "}
        <a className="font-semibold text-teal underline" href={EMBASSY_VISA} target="_blank" rel="noopener noreferrer">
          Medical Visa
        </a>
        {", and "}
        <a className="font-semibold text-teal underline" href={EMBASSY_ESCORT} target="_blank" rel="noopener noreferrer">
          Medical Escort Visa
        </a>
        . Those pages describe that embassy&apos;s process. They are not legal advice for every country.
      </p>
    </section>
  );
}
