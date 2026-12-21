import { TeleconsultPageContent } from "@/components/TeleconsultPageContent";
import { getCalcomEmbed } from "@/lib/booking";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Teleconsult booking",
  description:
    "Book a video consultation or a second opinion. The scheduling calendar appears when the Cal.com link is configured.",
};

export default function TeleconsultPage() {
  return <TeleconsultPageContent embed={getCalcomEmbed()} />;
}
