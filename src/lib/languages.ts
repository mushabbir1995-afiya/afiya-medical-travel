export const PATIENT_LANGUAGES = [
  "English",
  "Spanish",
  "German",
  "Arabic",
  "French",
  "Swahili",
  "Other",
] as const;

export type PatientLanguage = (typeof PATIENT_LANGUAGES)[number];

export const LANGUAGE_STORAGE_KEY = "niyyah_language";

export function isPatientLanguage(value: string): value is PatientLanguage {
  return (PATIENT_LANGUAGES as readonly string[]).includes(value);
}
