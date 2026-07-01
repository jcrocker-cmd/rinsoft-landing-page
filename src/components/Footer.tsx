import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import Wordmark from "./Wordmark";
import { SITE } from "@/lib/site";

const COLS = [
  { title: "Product", links: [
    { label: "Features", href: "/#features" },
    { label: "Modules", href: "/modules" },
    { label: "Pricing", href: "/pricing" },
    { label: "FAQ", href: "/#faq" },
  ]},
  { title: "Company", links: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Get a Quotation", href: "/pricing#quote" },
  ]},
];

export default function Footer() {
  return (
    <footer className="relative mt-10 border-t border-slate-200 bg-slate-50 px-4 py-12">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Wordmark />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">
            {SITE.tagline}. RinSoft ERP unifies inventory, accounting, POS, HR &amp;
            payroll, and purchasing for Philippine businesses.
          </p>
          <div className="mt-5 space-y-2 text-sm text-slate-500">
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-slate-900">
              <Mail className="h-4 w-4" /> {SITE.email}
            </a>
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-slate-900">
              <Phone className="h-4 w-4" /> {SITE.phone}
            </a>
          </div>
        </div>

        {COLS.map((c) => (
          <div key={c.title}>
            <h3 className="text-sm font-semibold text-slate-900">{c.title}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-slate-500 transition hover:text-slate-900">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
        <p>© {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</p>
        <p>Made in the Philippines 🇵🇭 · Cloud ERP Software</p>
      </div>
    </footer>
  );
}
