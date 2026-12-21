import { ConsultReceivedContent } from "@/components/ConsultReceivedContent";

export const metadata = {
  title: "Consultation request received",
  robots: { index: false, follow: false },
};

export default async function ConsultReceivedPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  const reference = ref && /^NIYYAH-C[A-Z0-9]{6}$/.test(ref) ? ref : null;
  return <ConsultReceivedContent reference={reference} />;
}
