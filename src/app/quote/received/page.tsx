import { QuoteReceivedContent } from "@/components/QuoteReceivedContent";
import { whatsappHref, whatsappInquiry } from "@/lib/config";

export const metadata = { title: "Quote request received" };

export default async function QuoteReceivedPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  const reference = ref && /^(?:AFIYA|NIYYAH)-[A-Z0-9]{6,12}$/.test(ref) ? ref : null;
  const wa = whatsappHref(reference ? whatsappInquiry({ reference }) : undefined);
  return <QuoteReceivedContent reference={reference} wa={wa} />;
}
