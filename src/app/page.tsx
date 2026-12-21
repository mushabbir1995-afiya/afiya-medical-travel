import { HomeContent } from "@/components/HomeContent";
import { whatsappHref } from "@/lib/config";

export default function HomePage() {
  return <HomeContent wa={whatsappHref()} />;
}
