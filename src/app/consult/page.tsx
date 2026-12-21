import { ConsultPageContent } from "@/components/ConsultPageContent";
import { getConsultBookingUrl, getConsultPaymentUrl } from "@/lib/booking";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Video consultation and second opinion",
  description:
    "Request a paid video consultation or a second opinion with a specialist. The team confirms the fee and the next step after review.",
};

export default function ConsultPage() {
  return <ConsultPageContent bookingUrl={getConsultBookingUrl()} paymentUrl={getConsultPaymentUrl()} />;
}
