import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About RinSoft ERP",
  description:
    "RinSoft ERP is an all-in-one cloud ERP built for Philippine businesses — unifying inventory, accounting, POS, HR & payroll, and purchasing with BIR-ready reports in one system.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About — ${SITE.name}`,
    url: `${SITE.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <main className="flex-1 px-4 pt-36 pb-24">
      <div className="mx-auto max-w-3xl">
        <span className="inline-flex items-center rounded-full border border-[var(--brand-blue)]/20 bg-[var(--brand-blue)]/8 px-3 py-1 text-xs font-semibold text-[var(--brand-blue)]">
          About
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Built for Philippine businesses
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-slate-600">
          {SITE.tagline}. RinSoft ERP unifies inventory, accounting, point of sale,
          HR &amp; payroll, and purchasing into a single cloud system — so your team
          works from one source of truth instead of scattered spreadsheets and
          disconnected apps.
        </p>

        <div className="mt-12 space-y-8 text-slate-600">
          <section>
            <h2 className="text-2xl font-bold text-slate-900">What we do</h2>
            <p className="mt-3 leading-relaxed">
              We build an all-in-one ERP that runs your whole operation online. Sell an
              item and your inventory, accounting, and reports update together,
              automatically. From counter sales to books of accounts, every module talks
              to the others.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900">Made for local compliance</h2>
            <p className="mt-3 leading-relaxed">
              RinSoft ERP produces BIR-ready books of accounts and supports compliant
              workflows — VAT, withholding tax, and Senior/PWD discounts built in for
              Philippine retail and services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900">Grows with you</h2>
            <p className="mt-3 leading-relaxed">
              Start on a single branch and scale to multi-branch operations. Add users
              and branches anytime, with onboarding assistance on every plan.
            </p>
          </section>
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            href="/pricing#quote"
            className="inline-flex items-center gap-2 rounded-2xl bg-[var(--brand-yellow)] px-5 py-3.5 text-sm font-bold text-slate-900 transition hover:brightness-105"
          >
            Get a quotation <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/modules"
            className="inline-flex items-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-300 transition hover:text-slate-900"
          >
            Explore modules
          </Link>
        </div>
      </div>
    </main>
  );
}
