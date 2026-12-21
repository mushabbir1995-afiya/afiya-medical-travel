export type LandingPage = {
  slug: string;
  eyebrow: string;
  title: string;
  intro: string;
  sections: { title: string; text: string }[];
  links: { href: string; label: string }[];
};

export const LANDING_PAGES: LandingPage[] = [
  {
    slug: "nri-parent-care",
    eyebrow: "NRI Parent Care",
    title: "Coordinate care in Hyderabad for parents living in India",
    intro:
      "Adult children abroad can ask Niyyah Medical Travel to coordinate a parent’s hospital review, appointments, and practical support in Hyderabad. We work with accredited hospitals. The hospital decides the treatment plan. Niyyah Medical Travel will take care of elderly parents, or recovering parents, in designated elderly care centres.",
    sections: [
      {
        title: "What we coordinate",
        text: "Share the parent’s reports and the question you want the hospital to answer. A coordinator helps arrange hospital review, a written quote after that review, appointments, interpreter support, and local travel for the visit.",
      },
      {
        title: "Elderly and recovering parents",
        text: "Niyyah Medical Travel will take care of elderly parents, or recovering parents, in designated elderly care centres.",
      },
      {
        title: "Support around the parent’s stay",
        text: "Around the hospital visit, a parent can ask for stay and recovery support, case management, arrival help, and meals that fit their diet and faith. The support groups are listed on the homepage.",
      },
      {
        title: "Who travels",
        text: "A parent can attend with a companion. Say who will travel when you first write. Stay, airport pickup, and interpreter support can be planned for the people making the trip.",
      },
      {
        title: "How to start",
        text: "Send a short summary and the reports you already have. Do not send passport numbers in the first message. A written hospital quote comes after report review.",
      },
    ],
    links: [
      { href: "/quote", label: "Get a free quote" },
      { href: "/start", label: "What to send first" },
      { href: "/teleconsult", label: "Teleconsult booking" },
    ],
  },
  {
    slug: "health-checkups",
    eyebrow: "Health Checkups for Visitors",
    title: "Plan a health checkup in Hyderabad during a visit",
    intro:
      "Visitors can ask for a hospital health checkup while they are in Hyderabad, or before they travel. The hospital confirms which tests are suitable after reviewing the request, and any charges are shared after that review.",
    sections: [
      {
        title: "What to send",
        text: "Share age, the reason for the checkup, current medicines, and any recent reports. The hospital uses that information to advise which review is appropriate.",
      },
      {
        title: "During the visit",
        text: "We can help arrange the appointment, interpreter support, and local travel. Arrival for international patients is at Rajiv Gandhi International Airport, and airport pickup can be arranged.",
      },
      {
        title: "After the checkup",
        text: "The hospital shares its findings with the patient. If further treatment is advised, a written quote comes after that review.",
      },
    ],
    links: [
      { href: "/quote", label: "Get a free quote" },
      { href: "/start", label: "What to send first" },
    ],
  },
  {
    slug: "dental-eye-care",
    eyebrow: "Dental & Eye Care Trips",
    title: "Plan a dental or eye care trip to Hyderabad",
    intro:
      "Niyyah Medical Travel coordinates dental and eye care with partner clinics and hospitals in Hyderabad. The treating clinician decides the plan after examining the patient and reviewing records.",
    sections: [
      {
        title: "Dental care",
        text: "Share dental X-rays, photos, and notes on previous implants, crowns, or surgery. Some dental plans need more than one visit, so the stay depends on healing and the clinic’s advice.",
      },
      {
        title: "Eye care",
        text: "Share recent eye examination notes, scan reports if you have them, and the current glasses or vision history. The ophthalmology team decides the procedure and when travel is suitable.",
      },
      {
        title: "Quote and travel",
        text: "A written quote comes after review. If the clinic or hospital accepts the case, we can help arrange the invitation letter for a medical visa, airport pickup, and a stay matched to the visit.",
      },
    ],
    links: [
      { href: "/treatments/dental-cosmetic", label: "Dental treatment guide" },
      { href: "/treatments/ophthalmology", label: "Eye care treatment guide" },
      { href: "/quote", label: "Get a free quote" },
    ],
  },
  {
    slug: "corporate-partnerships",
    eyebrow: "Corporate & Insurer Partnerships",
    title: "Partner with Niyyah Medical Travel for employee or member care",
    intro:
      "Companies, clinics, and insurance organisations can send a partnership inquiry. We reply using the details you provide. Send the organisation name and a short note about the partnership you have in mind.",
    sections: [
      {
        title: "Who can write",
        text: "A company arranging care for employees, a clinic seeking coordination support, or an insurance organisation can send a short inquiry with a contact name and organisation.",
      },
      {
        title: "What happens next",
        text: "The coordination team reviews the inquiry and replies by email or phone. Any working arrangement is confirmed in writing after that conversation.",
      },
      {
        title: "Patient requests stay separate",
        text: "A patient or family should use the quote form or WhatsApp. Partnership inquiries use the partner form, and they go to the same coordination team that receives quote requests.",
      },
    ],
    links: [
      { href: "/partner", label: "Become a partner" },
      { href: "/quote", label: "Get a free quote" },
    ],
  },
];

export function getLandingPage(slug: string): LandingPage | undefined {
  return LANDING_PAGES.find((page) => page.slug === slug);
}
