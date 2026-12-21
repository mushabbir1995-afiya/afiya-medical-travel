import { PartnerReceivedContent } from "@/components/PartnerReceivedContent";

export const metadata = {
  title: "Partner inquiry received",
  robots: { index: false, follow: false },
};

export default async function PartnerReceivedPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  const reference = ref && /^NIYYAH-P[A-Z0-9]{6}$/.test(ref) ? ref : null;
  return <PartnerReceivedContent reference={reference} />;
}
