import type { Metadata } from "next";
import Modules from "@/components/Modules";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Modules — Inventory, Accounting, POS, HR & Payroll",
  description:
    "Every RinSoft ERP module: inventory, accounting, sales & POS, HR & payroll, purchasing, CRM, project management, reports, and a built-in AI assistant — fully integrated.",
  alternates: { canonical: "/modules" },
  openGraph: {
    title: `Modules — ${SITE.name}`,
    url: `${SITE.url}/modules`,
  },
};

export default function ModulesPage() {
  return (
    <main className="flex-1 pt-28">
      <h1 className="sr-only">RinSoft ERP Modules</h1>
      <Modules />
    </main>
  );
}
