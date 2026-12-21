export type ListedFlight = {
  airline: string;
  city?: string;
};

export type CountryTravel = {
  flights: ListedFlight[];
  evisaFee: { medical: number; attendant: number } | null;
};

// Flight names come from the official Hyderabad airport airline list.
// Fees come from the official e-Visa fee list dated 15 April 2026.
// null means that country name was not on that fee list.
export const COUNTRY_TRAVEL: Record<string, CountryTravel> = {
  somalia: { flights: [], evisaFee: null },
  kenya: { flights: [], evisaFee: { medical: 80, attendant: 80 } },
  ethiopia: {
    flights: [{ airline: "Ethiopian Airlines", city: "Addis Ababa" }],
    evisaFee: null,
  },
  tanzania: { flights: [], evisaFee: { medical: 80, attendant: 80 } },
  uganda: { flights: [], evisaFee: { medical: 80, attendant: 80 } },
  rwanda: { flights: [], evisaFee: { medical: 80, attendant: 80 } },
  sudan: { flights: [], evisaFee: null },
  "south-sudan": { flights: [], evisaFee: null },
  djibouti: { flights: [], evisaFee: { medical: 80, attendant: 80 } },
  nigeria: { flights: [], evisaFee: null },
  ghana: { flights: [], evisaFee: { medical: 80, attendant: 80 } },
  cameroon: { flights: [], evisaFee: { medical: 80, attendant: 80 } },
  "dr-congo": { flights: [], evisaFee: null },
  "cote-divoire": { flights: [], evisaFee: { medical: 80, attendant: 80 } },
  zambia: { flights: [], evisaFee: { medical: 80, attendant: 80 } },
  zimbabwe: { flights: [], evisaFee: { medical: 80, attendant: 80 } },
  malawi: { flights: [], evisaFee: { medical: 80, attendant: 80 } },
  mozambique: { flights: [], evisaFee: { medical: 80, attendant: 80 } },
  mauritius: { flights: [], evisaFee: { medical: 0, attendant: 0 } },
  seychelles: { flights: [], evisaFee: { medical: 0, attendant: 0 } },
  iraq: { flights: [], evisaFee: null },
  yemen: { flights: [], evisaFee: null },
  oman: {
    flights: [
      { airline: "Oman Air", city: "Muscat" },
      { airline: "SalamAir" },
    ],
    evisaFee: { medical: 80, attendant: 80 },
  },
  "saudi-arabia": {
    flights: [
      { airline: "flynas", city: "Riyadh" },
      { airline: "Saudia" },
    ],
    evisaFee: { medical: 80, attendant: 80 },
  },
  "united-arab-emirates": {
    flights: [
      { airline: "Emirates", city: "Dubai" },
      { airline: "flydubai", city: "Dubai" },
      { airline: "Etihad", city: "Abu Dhabi" },
      { airline: "Air Arabia", city: "Sharjah" },
    ],
    evisaFee: { medical: 80, attendant: 80 },
  },
  kuwait: {
    flights: [
      { airline: "Kuwait Airways", city: "Kuwait City" },
      { airline: "Jazeera Airways", city: "Kuwait City" },
    ],
    evisaFee: { medical: 80, attendant: 80 },
  },
  qatar: {
    flights: [{ airline: "Qatar Airways", city: "Doha" }],
    evisaFee: { medical: 80, attendant: 80 },
  },
  bahrain: {
    flights: [{ airline: "Gulf Air", city: "Manama" }],
    evisaFee: { medical: 80, attendant: 80 },
  },
  uzbekistan: { flights: [], evisaFee: { medical: 80, attendant: 80 } },
  turkmenistan: { flights: [], evisaFee: null },
  tajikistan: { flights: [], evisaFee: { medical: 80, attendant: 80 } },
  kazakhstan: { flights: [], evisaFee: { medical: 0, attendant: 0 } },
  kyrgyzstan: { flights: [], evisaFee: { medical: 80, attendant: 80 } },
  bangladesh: { flights: [], evisaFee: { medical: 0, attendant: 0 } },
  nepal: { flights: [], evisaFee: null },
  "sri-lanka": {
    flights: [{ airline: "SriLankan Airlines", city: "Colombo" }],
    evisaFee: { medical: 25, attendant: 25 },
  },
  maldives: { flights: [], evisaFee: null },
  afghanistan: { flights: [], evisaFee: null },
  myanmar: { flights: [], evisaFee: { medical: 0, attendant: 0 } },
  "united-states": { flights: [], evisaFee: { medical: 100, attendant: 100 } },
  "united-kingdom": { flights: [{ airline: "British Airways", city: "London" }], evisaFee: { medical: 129, attendant: 129 } },
  canada: { flights: [], evisaFee: { medical: 80, attendant: 80 } },
  australia: { flights: [], evisaFee: { medical: 80, attendant: 80 } },
};

export function getCountryTravel(slug: string): CountryTravel {
  return COUNTRY_TRAVEL[slug] ?? { flights: [], evisaFee: null };
}