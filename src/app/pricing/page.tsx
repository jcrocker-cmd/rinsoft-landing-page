import type { Metadata } from "next";
import Pricing from "@/components/Pricing";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing — Plans & Quotation",
  description:
    "RinSoft ERP pricing: Basic ₱3,000/mo, Standard ₱5,000/mo, Premium ₱10,000/mo, plus custom Enterprise. Estimate your exact monthly cost by users and branches.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: `Pricing — ${SITE.name}`,
    url: `${SITE.url}/pricing`,
  },
};

export default function PricingPage() {
  return (
    <main className="flex-1 pt-28">
      <h1 className="sr-only">RinSoft ERP Pricing & Plans</h1>
      <Pricing />
    </main>
  );
}
