import { getSpecialty, type Specialty } from "@/lib/specialties";

export type TreatmentGuide = {
  slug: string;
  covers: string[];
  timeline: { title: string; text: string }[];
  records: string[];
  useful: string[];
  hyderabad: string[];
};

const SHARED_RECORDS = [
  "A short written summary of the diagnosis and the question you want the hospital to answer.",
  "Recent consultation notes, discharge summaries, and the current medicine list.",
  "Relevant scans, lab reports, or procedure notes, with dates.",
  "Passport-style travel details only after a coordinator confirms a secure channel. Do not put passport numbers on the quote form.",
];

const SHARED_USEFUL = [
  "Most patients travel with one companion. Planning can cover rooms, local transport, and interpreter support for both of you.",
  "We can coordinate the recovery stay as you request, including class of stay, budget, and other preferences. Ask on the quote form or WhatsApp. Afiya does not own hotels, run a fixed stay package, or guarantee a specific property.",
  "Interpreters can be arranged in English, Spanish, German, Arabic, French, Swahili, and other languages for consultations, admission, and ward rounds.",
  "Typical stays on this site are planning guides only. The treating hospital decides the actual length of stay after reviewing your reports.",
  "Hospital charges are confirmed in a written quote after report review. This site does not publish price lists.",
];

const SHARED_HYDERABAD = [
  "Afiya Medical Travel is a facilitator, not a hospital. We match reports to a partner hospital; the hospital provides the treatment and decides the plan of care.",
  "Hyderabad has hospitals with specialist teams across the procedures listed on this site. We work with accredited hospitals.",
  "Rajiv Gandhi International Airport connects Hyderabad with the Gulf, East Africa, and South Asia, which can mean a shorter journey for many families.",
  "A coordinator helps get the hospital's invitation letter for your medical visa, plus airport pickup, a stay coordinated to your requested class, budget, and other preferences, and remote follow-up after you return home.",
];

export const TREATMENT_GUIDES: TreatmentGuide[] = [
  {
    slug: "cardiac",
    covers: [
      "Heart rhythm, blocked arteries, valve disease, and planned heart surgery, coordinated with partner heart teams in Hyderabad.",
      "The hospital reviews whether medicines, a catheter procedure, or surgery is the right next step. Afiya does not diagnose or choose the procedure.",
      "Families often ask about angioplasty, bypass surgery, valve replacement, and pacemaker care.",
    ],
    timeline: [
      { title: "Report review", text: "Share recent heart reports. A coordinator helps arrange hospital review and a written quote for your case." },
      { title: "Travel planning", text: "Once a hospital accepts the case, we get the hospital's invitation letter for your medical visa and help plan arrival." },
      { title: "Hospital evaluation", text: "The heart team confirms the diagnosis, repeats tests if needed, and explains the proposed plan before any procedure." },
      { title: "Procedure and stay", text: "Catheter procedures often involve a shorter stay. Bypass or valve surgery usually needs a longer hospital stay and a recovery period before flying." },
      { title: "Follow-up", text: "After you return home, we help schedule remote reviews with the treating team." },
    ],
    records: [
      ...SHARED_RECORDS,
      "ECG, echocardiogram, angiography or CT reports, and notes from any previous stent or heart surgery.",
    ],
    useful: [
      ...SHARED_USEFUL,
      "Ask the hospital when it is safe to fly after a heart procedure. Do not book a return date until the treating team advises.",
    ],
    hyderabad: [
      ...SHARED_HYDERABAD,
      "Heart care in Hyderabad is coordinated with partner heart institutes. The hospital remains responsible for the procedure and recovery advice.",
    ],
  },
  {
    slug: "orthopedics",
    covers: [
      "Joint replacement, sports injuries, and complex fracture care, coordinated with partner orthopedic teams.",
      "Common requests include knee replacement, hip replacement, ACL reconstruction, and shoulder arthroscopy.",
      "The hospital decides whether surgery, rehabilitation, or further imaging is appropriate.",
    ],
    timeline: [
      { title: "Report review", text: "Share X-rays, MRI reports, and the current walking or pain history. The hospital reviews whether a procedure is suitable." },
      { title: "Quote and visa letter", text: "A written hospital quote comes after review. If the hospital accepts the case, we get the invitation letter for your medical visa." },
      { title: "Admission and surgery", text: "The orthopedic team confirms the plan, implant or repair approach, and expected ward stay." },
      { title: "Early recovery", text: "Joint replacement and ligament repair usually need physiotherapy and a recovery stay before a long flight." },
      { title: "Follow-up", text: "We help arrange remote reviews and share the hospital's rehabilitation advice with you after you return home." },
    ],
    records: [
      ...SHARED_RECORDS,
      "X-ray, MRI, or CT images and reports, plus notes on walking aids, previous joint surgery, and current pain medicines.",
    ],
    useful: [
      ...SHARED_USEFUL,
      "A companion is especially useful after joint surgery, when walking, stairs, and airport transfers need extra help.",
    ],
    hyderabad: [
      ...SHARED_HYDERABAD,
      "Orthopedic planning in Hyderabad can combine hospital surgery with a recovery-friendly stay, arranged around the treating team's advice.",
    ],
  },
  {
    slug: "oncology",
    covers: [
      "Medical, surgical, and radiation oncology, with report review by the treating hospital.",
      "Requests often involve chemotherapy planning, radiation courses, tumour surgery, or immunotherapy planning.",
      "Cancer care depends on the diagnosis, stage, and previous treatment. The hospital decides the plan. This site does not promise an outcome.",
    ],
    timeline: [
      { title: "Records first", text: "Oncology review needs pathology, imaging, and previous treatment notes. Incomplete records can delay a useful opinion." },
      { title: "Hospital opinion and quote", text: "The treating team reviews the case and may suggest further tests. A written quote follows that review." },
      { title: "Travel if accepted", text: "If the hospital accepts the case, we get the invitation letter for your medical visa and help plan the stay." },
      { title: "Treatment window", text: "Surgery may involve a defined hospital stay. Chemotherapy, radiation, or immunotherapy can require a longer stay or repeat visits." },
      { title: "Follow-up", text: "We help schedule remote reviews and share the hospital's follow-up plan after you return home." },
    ],
    records: [
      ...SHARED_RECORDS,
      "Biopsy or pathology reports, staging scans, operative notes, and a list of chemotherapy, radiation, or immunotherapy already given.",
    ],
    useful: [
      ...SHARED_USEFUL,
      "Tell the coordinator if treatment may last several weeks. Stay length for cancer care often varies and is set by the hospital.",
    ],
    hyderabad: [
      ...SHARED_HYDERABAD,
      "Cancer care is coordinated with partner hospitals. The treating team decides eligibility, the treatment plan, and what can safely be continued at home.",
    ],
  },
  {
    slug: "gastro",
    covers: [
      "Digestive, liver, and abdominal care, including endoscopy, liver disease, bariatric surgery, and complex abdominal procedures.",
      "Common requests include gallbladder removal, ERCP, bariatric or metabolic surgery, and liver resection.",
      "The hospital decides whether endoscopy, surgery, or medical treatment is appropriate.",
    ],
    timeline: [
      { title: "Report review", text: "Share endoscopy, scan, and liver-function reports. A coordinator helps arrange hospital review." },
      { title: "Quote and travel", text: "A written quote follows review. If the hospital accepts the case, we get the invitation letter for your medical visa." },
      { title: "Hospital tests", text: "The GI or liver team may repeat tests before confirming a procedure." },
      { title: "Procedure and stay", text: "Endoscopy or ERCP is often a shorter stay. Abdominal or liver surgery usually needs a longer ward stay and recovery before flying." },
      { title: "Follow-up", text: "Diet, wound care, and remote review are planned with the treating team before you travel home." },
    ],
    records: [
      ...SHARED_RECORDS,
      "Endoscopy or colonoscopy reports, ultrasound or CT findings, liver-function tests, and notes on previous abdominal surgery.",
    ],
    useful: [
      ...SHARED_USEFUL,
      "Ask the hospital about diet and activity after abdominal or bariatric surgery before you book the return flight.",
    ],
    hyderabad: [
      ...SHARED_HYDERABAD,
      "GI and liver care is arranged with partner hospitals in Hyderabad. The hospital decides the procedure and the recovery plan.",
    ],
  },
  {
    slug: "ivf",
    covers: [
      "Fertility assessment and IVF coordination with registered ART clinics.",
      "Common requests include an IVF cycle, an ICSI cycle, and egg freezing.",
      "IVF and related ART services are regulated under Indian law, including the ART Act. Eligibility and treatment are decided by the registered clinic after review.",
    ],
    timeline: [
      { title: "Clinic review", text: "Share fertility reports. A coordinator helps arrange review by a registered ART clinic." },
      { title: "Plan and quote", text: "The clinic decides whether treatment is appropriate. A written quote follows that review." },
      { title: "Travel if accepted", text: "If the clinic accepts the case, we get the invitation letter for your medical visa and help plan the stay." },
      { title: "Cycle timing", text: "An IVF or ICSI cycle often needs about two to three weeks in Hyderabad. Egg freezing may be shorter. The clinic sets the actual dates." },
      { title: "Follow-up", text: "The clinic advises on medicines and the next review. We help arrange remote follow-up after you return home." },
    ],
    records: [
      ...SHARED_RECORDS,
      "Hormone tests, ultrasound reports, semen analysis if relevant, and notes from any previous fertility treatment.",
    ],
    useful: [
      ...SHARED_USEFUL,
      "Cycle dates can change after the clinic reviews you in person. Keep travel dates flexible until the clinic confirms the plan.",
    ],
    hyderabad: [
      ...SHARED_HYDERABAD,
      "Fertility care is coordinated with registered ART clinics. The clinic decides eligibility and treatment under Indian law.",
    ],
  },
  {
    slug: "dental-cosmetic",
    covers: [
      "Dental implants, full-mouth rehabilitation, veneers, and selected cosmetic procedures such as rhinoplasty.",
      "The treating dentist or surgeon decides whether a procedure is suitable after examining you and reviewing records.",
      "Cosmetic and dental plans often need more than one visit, so the stay depends on healing and the hospital or clinic advice.",
    ],
    timeline: [
      { title: "Record review", text: "Share dental X-rays, photos, or previous treatment notes. The clinic reviews what is realistic for your case." },
      { title: "Quote and travel", text: "A written quote follows review. If the clinic accepts the case, we get the invitation letter for your medical visa." },
      { title: "In-person assessment", text: "The dentist or surgeon examines you and confirms the plan before treatment starts." },
      { title: "Treatment and healing", text: "Implants, full-mouth work, and rhinoplasty usually need several days in Hyderabad for treatment and early healing checks." },
      { title: "Follow-up", text: "We help arrange remote review and share aftercare advice from the treating team." },
    ],
    records: [
      ...SHARED_RECORDS,
      "Dental X-rays or OPG, photos of the teeth or area of concern, and notes on previous implants, crowns, or surgery.",
    ],
    useful: [
      ...SHARED_USEFUL,
      "Some dental plans need a later review visit. Ask the clinic before you assume one trip will complete every stage.",
    ],
    hyderabad: [
      ...SHARED_HYDERABAD,
      "Dental and cosmetic care is arranged with partner clinics or hospitals. The treating clinician decides the plan and the healing timeline.",
    ],
  },
  {
    slug: "ophthalmology",
    covers: [
      "Cataract, refractive, retina, and corneal care.",
      "Common requests include cataract surgery, LASIK or other refractive surgery, retinal surgery, and corneal transplant evaluation.",
      "The eye hospital decides the procedure after examining you. Evaluation is not a promise that surgery will go ahead.",
    ],
    timeline: [
      { title: "Report review", text: "Share eye examination notes, scan reports, and the current glasses or vision history." },
      { title: "Quote and travel", text: "A written quote follows hospital review. If the hospital accepts the case, we get the invitation letter for your medical visa." },
      { title: "Eye examination", text: "The ophthalmology team examines both eyes and confirms whether the planned procedure is suitable." },
      { title: "Procedure and checks", text: "Cataract or refractive surgery is often a short stay. Retina or corneal care may need a longer stay and more than one review." },
      { title: "Follow-up", text: "The hospital advises when it is safe to fly. We help arrange remote review after you return home." },
    ],
    records: [
      ...SHARED_RECORDS,
      "Recent eye examination notes, OCT or visual-field reports if you have them, and a list of eye drops or previous eye surgery.",
    ],
    useful: [
      ...SHARED_USEFUL,
      "Vision can be blurred for a short time after eye surgery. A companion helps with airport transfers and the first days of recovery.",
    ],
    hyderabad: [
      ...SHARED_HYDERABAD,
      "Eye care is coordinated with partner hospitals. The ophthalmology team decides the procedure and when you can travel.",
    ],
  },
  {
    slug: "transplants",
    covers: [
      "Evaluation at authorised transplant centres, as per Indian law, for liver, kidney, or bone marrow transplant pathways.",
      "This page is about evaluation and coordination. It is not an offer of a transplant.",
      "Foreign patients needing a transplant must go through the hospital authorisation process, with strict donor rules. Acceptance, donor eligibility, and treatment are decided by the authorised centre under Indian law.",
    ],
    timeline: [
      { title: "Records for evaluation", text: "Share diagnosis notes, organ-function tests, and previous treatment history. Incomplete records can delay evaluation." },
      { title: "Centre review", text: "An authorised centre decides whether evaluation can proceed. Afiya can help arrange that evaluation. The centre decides acceptance." },
      { title: "Authorisation and travel", text: "If the centre accepts the case for evaluation, we help with the invitation letter and travel planning required for that process." },
      { title: "In-person evaluation", text: "The stay depends on the centre's tests and authorisation steps. Length of stay is as advised by the centre." },
      { title: "Next steps", text: "Any transplant, if approved, follows Indian law and the centre's decision. We help with communication and follow-up planning." },
    ],
    records: [
      ...SHARED_RECORDS,
      "Diagnosis notes, recent organ-function tests, imaging, and a clear statement of the relationship if a donor is being considered. Donor rules are decided by the centre under Indian law.",
    ],
    useful: [
      ...SHARED_USEFUL,
      "Do not assume a donor can travel or donate until the authorised centre confirms eligibility. Rules are strict and are not decided by Afiya.",
    ],
    hyderabad: [
      ...SHARED_HYDERABAD,
      "Transplant evaluation is arranged only at authorised centres, as per Indian law. The centre decides acceptance and treatment.",
    ],
  },
  {
    slug: "neuro",
    covers: [
      "Brain tumour, aneurysm, spine decompression, and complex neurosurgical care.",
      "Common requests include brain tumour surgery, spine decompression or fusion, aneurysm clipping or coiling, and deep brain stimulation.",
      "The neurosurgery team decides whether surgery, further imaging, or another treatment is appropriate.",
    ],
    timeline: [
      { title: "Scan and report review", text: "Share MRI, CT, and neurology notes. A coordinator helps arrange hospital review." },
      { title: "Quote and travel", text: "A written quote follows review. If the hospital accepts the case, we get the invitation letter for your medical visa." },
      { title: "Hospital evaluation", text: "The neurosurgery team reviews the scans, may repeat imaging, and explains the proposed plan." },
      { title: "Surgery and stay", text: "Brain and spine procedures usually need a hospital stay and a recovery period before a long flight. The hospital sets both." },
      { title: "Follow-up", text: "We help arrange remote reviews and share the hospital's rehabilitation advice after you return home." },
    ],
    records: [
      ...SHARED_RECORDS,
      "MRI or CT images and reports, neurology notes, and details of weakness, seizures, or previous spine or brain surgery.",
    ],
    useful: [
      ...SHARED_USEFUL,
      "A companion is important after brain or spine surgery. Ask the hospital about mobility, wound care, and when flying is safe.",
    ],
    hyderabad: [
      ...SHARED_HYDERABAD,
      "Neurosurgery and spine care are coordinated with partner hospitals. The treating team decides the procedure and recovery plan.",
    ],
  },
];

export function getTreatmentGuide(slug: string): (TreatmentGuide & { specialty: Specialty }) | undefined {
  const guide = TREATMENT_GUIDES.find((item) => item.slug === slug);
  const specialty = getSpecialty(slug);
  if (!guide || !specialty) return undefined;
  return { ...guide, specialty };
}
