import { notFound } from "next/navigation";
import { TreatmentGuideContent } from "@/components/TreatmentGuideContent";
import { whatsappHref, whatsappInquiry } from "@/lib/config";
import { getTreatmentGuide, TREATMENT_GUIDES } from "@/lib/treatments";

export function generateStaticParams() {
  return TREATMENT_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getTreatmentGuide(slug);
  if (!guide) return { title: "Treatment guide" };
  return {
    title: guide.specialty.name,
    description: `${guide.specialty.summary} Coordinated by Niyyah Medical Travel in Hyderabad.`,
  };
}

export default async function TreatmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getTreatmentGuide(slug);
  if (!guide) notFound();
  const wa = whatsappHref(whatsappInquiry({ specialty: guide.specialty.name }));
  return <TreatmentGuideContent guide={guide} wa={wa} />;
}
