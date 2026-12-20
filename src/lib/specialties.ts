export type Procedure = {
  name: string;
  stay: string;
};

export type Specialty = {
  id: string;
  name: string;
  short: string;
  summary: string;
  note?: string;
  procedures: Procedure[];
};

// Patient-demand order for international patients coming to Hyderabad.
export const SPECIALTIES: Specialty[] = [
  {
    id: "oncology",
    name: "Oncology & Cancer Care",
    short: "Oncology",
    summary: "Medical, surgical, and radiation oncology, with report review by the treating hospital.",
    procedures: [
      { name: "Chemotherapy cycle planning", stay: "Varies" },
      { name: "Radiation therapy course", stay: "4–6 weeks" },
      { name: "Surgical tumour resection", stay: "7–14 days" },
      { name: "Immunotherapy cycle planning", stay: "Varies" },
    ],
  },
  {
    id: "cardiac",
    name: "Cardiac Care & Heart Surgery",
    short: "Cardiac",
    summary: "Bypass, valve, angioplasty, and rhythm care coordinated with partner heart institutes in Hyderabad.",
    procedures: [
      { name: "Coronary angioplasty with stent", stay: "3–5 days" },
      { name: "Coronary artery bypass (CABG)", stay: "10–14 days" },
      { name: "Heart valve replacement", stay: "10–14 days" },
      { name: "Pacemaker implantation", stay: "3–5 days" },
    ],
  },
  {
    id: "orthopedics",
    name: "Orthopedics & Joint Replacement",
    short: "Orthopedics",
    summary: "Knee and hip replacement, sports injuries, and complex fracture care.",
    procedures: [
      { name: "Total knee replacement (one knee)", stay: "10–14 days" },
      { name: "Total hip replacement", stay: "10–14 days" },
      { name: "ACL reconstruction", stay: "7–10 days" },
      { name: "Shoulder arthroscopy", stay: "5–7 days" },
    ],
  },
  {
    id: "gastro",
    name: "Gastroenterology & Liver/GI Care",
    short: "GI & Liver",
    summary: "Endoscopy, liver disease, bariatric surgery, and complex abdominal procedures.",
    procedures: [
      { name: "Laparoscopic gallbladder removal", stay: "3–5 days" },
      { name: "ERCP", stay: "2–4 days" },
      { name: "Bariatric / metabolic surgery", stay: "5–7 days" },
      { name: "Liver resection", stay: "10–14 days" },
    ],
  },
  {
    id: "neuro",
    name: "Neurosurgery & Spine Care",
    short: "Neuro & Spine",
    summary: "Brain tumour, aneurysm, spine decompression, and complex neurosurgical care.",
    procedures: [
      { name: "Brain tumour surgery", stay: "10–14 days" },
      { name: "Spine decompression / fusion", stay: "10–14 days" },
      { name: "Aneurysm clipping or coiling", stay: "10–14 days" },
      { name: "Deep brain stimulation", stay: "10–14 days" },
    ],
  },
  {
    id: "ophthalmology",
    name: "Eye Care & Ophthalmology",
    short: "Eye Care",
    summary: "Cataract, refractive, retina, and corneal care.",
    procedures: [
      { name: "Cataract surgery (per eye)", stay: "2–4 days" },
      { name: "LASIK / refractive surgery (both eyes)", stay: "2–3 days" },
      { name: "Retinal surgery", stay: "5–7 days" },
      { name: "Corneal transplant evaluation", stay: "7–10 days" },
    ],
  },
  {
    id: "transplants",
    name: "Organ Transplants (Liver, Kidney, Bone Marrow)",
    short: "Transplants",
    summary: "Evaluation at authorised transplant centres, as per Indian law.",
    note: "Foreign patients needing a transplant must go through the hospital authorisation process, with strict donor rules. Afiya Medical Travel can help arrange evaluation at an authorised centre. Acceptance, donor eligibility, and treatment are decided by that centre under Indian law.",
    procedures: [
      { name: "Kidney transplant evaluation", stay: "As advised by the centre" },
      { name: "Liver transplant evaluation", stay: "As advised by the centre" },
      { name: "Bone marrow transplant evaluation", stay: "As advised by the centre" },
    ],
  },
  {
    id: "ivf",
    name: "IVF & Fertility",
    short: "IVF",
    summary: "Fertility assessment and IVF coordination with registered ART clinics.",
    note: "IVF and related ART services are regulated under Indian law, including the ART Act. Eligibility and treatment are decided by the registered clinic after review.",
    procedures: [
      { name: "IVF cycle", stay: "14–21 days" },
      { name: "ICSI cycle", stay: "14–21 days" },
      { name: "Egg freezing", stay: "10–14 days" },
    ],
  },
  {
    id: "dental-cosmetic",
    name: "Dental & Cosmetic Surgery",
    short: "Dental & Cosmetic",
    summary: "Implants, full-mouth rehabilitation, and selected cosmetic procedures.",
    procedures: [
      { name: "Dental implant (per implant)", stay: "3–7 days" },
      { name: "Full-mouth rehabilitation", stay: "7–14 days" },
      { name: "Porcelain veneers (per tooth)", stay: "5–7 days" },
      { name: "Rhinoplasty", stay: "7–10 days" },
    ],
  },
];

export const SPECIALTY_IDS = SPECIALTIES.map((s) => s.id);

export function getSpecialty(id: string): Specialty | undefined {
  return SPECIALTIES.find((s) => s.id === id);
}

export const COUNTRIES = [
  "Somalia",
  "Kenya",
  "Ethiopia",
  "Tanzania",
  "Uganda",
  "Rwanda",
  "Sudan",
  "South Sudan",
  "Djibouti",
  "Nigeria",
  "Ghana",
  "Cameroon",
  "DR Congo",
  "Côte d'Ivoire",
  "Zambia",
  "Zimbabwe",
  "Malawi",
  "Mozambique",
  "Mauritius",
  "Seychelles",
  "Iraq",
  "Yemen",
  "Oman",
  "Saudi Arabia",
  "United Arab Emirates",
  "Kuwait",
  "Qatar",
  "Bahrain",
  "Uzbekistan",
  "Turkmenistan",
  "Tajikistan",
  "Kazakhstan",
  "Kyrgyzstan",
  "Bangladesh",
  "Nepal",
  "Sri Lanka",
  "Maldives",
  "Afghanistan",
  "Myanmar",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Other",
] as const;

export const TIMEFRAMES = [
  "As soon as possible",
  "Within 1 month",
  "1–3 months",
  "3–6 months",
  "Just exploring options",
] as const;

export const QUOTE_STATUSES = ["Received", "Under Medical Review", "Estimate Ready"] as const;
export type QuoteStatus = (typeof QUOTE_STATUSES)[number];
