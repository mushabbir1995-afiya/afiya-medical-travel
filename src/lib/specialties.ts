export type Procedure = {
  name: string;
  costMin: number;
  costMax: number;
  stay: string;
};

export type Specialty = {
  id: string;
  name: string;
  short: string;
  summary: string;
  procedures: Procedure[];
};

export const SPECIALTIES: Specialty[] = [
  {
    id: "cardiac",
    name: "Cardiac Care & Heart Surgery",
    short: "Cardiac",
    summary: "Bypass, valve, angioplasty, and rhythm care with partner heart institutes in Hyderabad.",
    procedures: [
      { name: "Coronary angioplasty with stent", costMin: 3500, costMax: 5500, stay: "3–5 days" },
      { name: "Coronary artery bypass (CABG)", costMin: 5500, costMax: 8500, stay: "10–14 days" },
      { name: "Heart valve replacement", costMin: 7000, costMax: 12000, stay: "10–14 days" },
      { name: "Pacemaker implantation", costMin: 4000, costMax: 7000, stay: "3–5 days" },
    ],
  },
  {
    id: "orthopedics",
    name: "Orthopedics & Joint Replacement",
    short: "Orthopedics",
    summary: "Knee and hip replacement, sports injuries, and complex fracture care.",
    procedures: [
      { name: "Total knee replacement (one knee)", costMin: 5500, costMax: 8000, stay: "10–14 days" },
      { name: "Total hip replacement", costMin: 6000, costMax: 9000, stay: "10–14 days" },
      { name: "ACL reconstruction", costMin: 3500, costMax: 5500, stay: "7–10 days" },
      { name: "Shoulder arthroscopy", costMin: 3000, costMax: 5000, stay: "5–7 days" },
    ],
  },
  {
    id: "oncology",
    name: "Oncology & Cancer Care",
    short: "Oncology",
    summary: "Medical, surgical, and radiation oncology with tumour-board review of your reports.",
    procedures: [
      { name: "Chemotherapy (per cycle, indicative)", costMin: 800, costMax: 2500, stay: "Varies" },
      { name: "Radiation therapy course", costMin: 3000, costMax: 6500, stay: "4–6 weeks" },
      { name: "Surgical tumour resection", costMin: 5000, costMax: 12000, stay: "7–14 days" },
      { name: "Immunotherapy (per cycle, indicative)", costMin: 2000, costMax: 6000, stay: "Varies" },
    ],
  },
  {
    id: "gastro",
    name: "Gastroenterology & Liver/GI Care",
    short: "GI & Liver",
    summary: "Endoscopy, liver disease, bariatric surgery, and complex abdominal procedures.",
    procedures: [
      { name: "Laparoscopic gallbladder removal", costMin: 2500, costMax: 4000, stay: "3–5 days" },
      { name: "ERCP", costMin: 1500, costMax: 3000, stay: "2–4 days" },
      { name: "Bariatric / metabolic surgery", costMin: 4500, costMax: 7500, stay: "5–7 days" },
      { name: "Liver resection", costMin: 6000, costMax: 11000, stay: "10–14 days" },
    ],
  },
  {
    id: "ivf",
    name: "IVF & Fertility",
    short: "IVF",
    summary: "IVF, ICSI, fertility preservation, and donor programmes with discreet coordination.",
    procedures: [
      { name: "IVF cycle", costMin: 2500, costMax: 4000, stay: "14–21 days" },
      { name: "ICSI cycle", costMin: 3000, costMax: 4500, stay: "14–21 days" },
      { name: "Egg freezing", costMin: 2000, costMax: 3500, stay: "10–14 days" },
      { name: "Donor IVF programme", costMin: 4000, costMax: 6500, stay: "14–21 days" },
    ],
  },
  {
    id: "dental-cosmetic",
    name: "Dental & Cosmetic Surgery",
    short: "Dental & Cosmetic",
    summary: "Implants, full-mouth rehabilitation, and selected cosmetic procedures.",
    procedures: [
      { name: "Dental implant (per implant)", costMin: 600, costMax: 1200, stay: "3–7 days" },
      { name: "Full-mouth rehabilitation", costMin: 6000, costMax: 12000, stay: "7–14 days" },
      { name: "Porcelain veneers (per tooth)", costMin: 250, costMax: 450, stay: "5–7 days" },
      { name: "Rhinoplasty", costMin: 2200, costMax: 3800, stay: "7–10 days" },
    ],
  },
  {
    id: "ophthalmology",
    name: "Eye Care & Ophthalmology",
    short: "Eye Care",
    summary: "Cataract, refractive, retina, and corneal care with short recovery stays.",
    procedures: [
      { name: "Cataract surgery (per eye)", costMin: 800, costMax: 1600, stay: "2–4 days" },
      { name: "LASIK / refractive surgery (both eyes)", costMin: 1200, costMax: 2200, stay: "2–3 days" },
      { name: "Retinal surgery", costMin: 2500, costMax: 4800, stay: "5–7 days" },
      { name: "Corneal transplant", costMin: 3000, costMax: 5500, stay: "7–10 days" },
    ],
  },
  {
    id: "transplants",
    name: "Organ Transplants (Liver, Kidney, Bone Marrow)",
    short: "Transplants",
    summary: "Kidney, liver, and bone marrow transplant pathways, including donor evaluation support.",
    procedures: [
      { name: "Kidney transplant", costMin: 13000, costMax: 19000, stay: "4–6 weeks" },
      { name: "Liver transplant", costMin: 28000, costMax: 42000, stay: "6–8 weeks" },
      { name: "Bone marrow transplant", costMin: 18000, costMax: 32000, stay: "4–8 weeks" },
    ],
  },
  {
    id: "neuro",
    name: "Neurosurgery & Spine Care",
    short: "Neuro & Spine",
    summary: "Brain tumour, aneurysm, spine decompression, and complex neurosurgical care.",
    procedures: [
      { name: "Brain tumour surgery", costMin: 7000, costMax: 14000, stay: "10–14 days" },
      { name: "Spine decompression / fusion", costMin: 5500, costMax: 10000, stay: "10–14 days" },
      { name: "Aneurysm clipping or coiling", costMin: 8000, costMax: 15000, stay: "10–14 days" },
      { name: "Deep brain stimulation", costMin: 16000, costMax: 26000, stay: "10–14 days" },
    ],
  },
];

export const SPECIALTY_IDS = SPECIALTIES.map((s) => s.id);

export function getSpecialty(id: string): Specialty | undefined {
  return SPECIALTIES.find((s) => s.id === id);
}

export function formatUsdRange(min: number, max: number): string {
  const fmt = (n: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(n);
  return `${fmt(min)} – ${fmt(max)}`;
}

export const COUNTRIES = [
  "United Arab Emirates",
  "Oman",
  "Saudi Arabia",
  "Kuwait",
  "Iraq",
  "Yemen",
  "Kenya",
  "Tanzania",
  "Ethiopia",
  "Nigeria",
  "Ghana",
  "Bangladesh",
  "Maldives",
  "Sri Lanka",
  "Nepal",
  "Uzbekistan",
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
