export const PARTNER_APPLICANT_TYPES = ["Hospital", "Clinic", "Organisation", "Agent"] as const;
export type PartnerApplicantType = (typeof PARTNER_APPLICANT_TYPES)[number];
