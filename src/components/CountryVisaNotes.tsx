const E_VISA_PORTAL = "https://indianvisaonline.gov.in";

export function CountryVisaNotes() {
  return (
    <section className="card p-6">
      <p className="eyebrow">Medical visa</p>
      <h2 className="block-title">The Indian mission issues the visa</h2>
      <p className="mt-3 leading-7 text-ink-soft">
        Afiya Medical Travel does not issue visas. A hospital invitation letter is not a visa, and a visa
        is not guaranteed. Once a hospital accepts your case, Afiya can help get that invitation letter.
        You apply to the Indian mission.
      </p>
      <p className="mt-3 leading-7 text-ink-soft">
        India&apos;s official e-Visa portal:{" "}
        <a className="font-semibold text-teal underline" href={E_VISA_PORTAL} target="_blank" rel="noopener noreferrer">
          indianvisaonline.gov.in
        </a>
        .
      </p>
      <p className="mt-3 leading-7 text-ink-soft">
        Check current rules with the Indian embassy or consulate that serves your country.
      </p>
    </section>
  );
}
