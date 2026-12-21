import { LandingPageContent } from "@/components/LandingPageContent";
import { getLandingPage } from "@/lib/landing-pages";

const page = getLandingPage("corporate-partnerships")!;

export const metadata = {
  title: "Corporate & Insurer Partnerships",
  description:
    "Companies, clinics, and insurance organisations can send a partnership inquiry to Niyyah Medical Travel.",
};

export default function CorporatePartnershipsPage() {
  return <LandingPageContent page={page} />;
}
