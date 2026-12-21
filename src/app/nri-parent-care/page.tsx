import { LandingPageContent } from "@/components/LandingPageContent";
import { getLandingPage } from "@/lib/landing-pages";

const page = getLandingPage("nri-parent-care")!;

export const metadata = {
  title: "NRI Parent Care",
  description:
    "Coordinate hospital review, appointments, and practical support in Hyderabad for parents, with a written quote after report review.",
};

export default function NriParentCarePage() {
  return <LandingPageContent page={page} />;
}
