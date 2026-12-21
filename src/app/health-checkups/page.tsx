import { LandingPageContent } from "@/components/LandingPageContent";
import { getLandingPage } from "@/lib/landing-pages";

const page = getLandingPage("health-checkups")!;

export const metadata = {
  title: "Health Checkups for Visitors",
  description:
    "Ask about a hospital health checkup in Hyderabad. The hospital confirms suitable tests after reviewing the request.",
};

export default function HealthCheckupsPage() {
  return <LandingPageContent page={page} />;
}
