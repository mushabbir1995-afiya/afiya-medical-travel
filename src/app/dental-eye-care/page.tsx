import { LandingPageContent } from "@/components/LandingPageContent";
import { getLandingPage } from "@/lib/landing-pages";

const page = getLandingPage("dental-eye-care")!;

export const metadata = {
  title: "Dental & Eye Care Trips",
  description:
    "Plan a dental or eye care trip to Hyderabad. The treating clinician decides the plan after examination and record review.",
};

export default function DentalEyeCarePage() {
  return <LandingPageContent page={page} />;
}
