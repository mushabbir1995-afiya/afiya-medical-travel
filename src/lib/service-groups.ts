export type ServiceGroup = {
  id: string;
  title: string;
  text: string;
  href?: string;
  linkLabel?: string;
};

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "stay-recovery",
    title: "Stay and recovery",
    text: "Furnished apartments near hospitals can be arranged, with home nursing and attendants at the apartment, physiotherapy and rehab at home, medicine delivery, and rental of wheelchairs, oxygen, or hospital beds.",
  },
  {
    id: "case-management",
    title: "Case management",
    text: "A dedicated case manager can handle the practical side of the trip. That includes translating medical reports into English, an interpreter at consultations and ward rounds, checking hospital bills and estimates, and a female coordinator for women patients.",
  },
  {
    id: "arrival-travel",
    title: "Arrival and travel",
    text: "Airport meet-and-greet can include a wheelchair or ambulance when needed. Local SIM, forex, and local transport can be coordinated. You can also ask us to coordinate flights and travel insurance.",
  },
  {
    id: "meals-faith",
    title: "Meals and faith",
    text: "Halal and home-style meals can be arranged, including Somali, Arab, and Uzbek food. Prayer, Ramadan, and dietary arrangements can be planned with the stay.",
  },
  {
    id: "remote-follow-up",
    title: "Remote care and follow-up",
    text: "A paid second opinion or video consult is requested on the teleconsult page. Follow-up teleconsults, coordination of lab tests in the home country, and reminders for repeat visits and check-ups can also be arranged.",
    href: "/teleconsult",
    linkLabel: "Teleconsult booking",
  },
  {
    id: "family-stay",
    title: "Family during the stay",
    text: "Family members can ask for help with city visits and shopping, including pearls, Laad Bazaar, and Charminar.",
  },
];

export const SERVICE_GROUP_SUMMARY =
  "Stay and recovery, case management, arrival and travel, meals and faith, remote care and follow-up, and family visits during the stay can be arranged on request. Ask on the quote form or WhatsApp.";
