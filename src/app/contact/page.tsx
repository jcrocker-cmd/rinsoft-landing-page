import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Sales",
  description:
    "Get in touch with the RinSoft ERP team. Email or call our sales line, or request a quotation tailored to your users and branches.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact — ${SITE.name}`,
    url: `${SITE.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <main className="flex-1 px-4 pt-36 pb-24">
      <div className="mx-auto max-w-3xl">
        <span className="inline-flex items-center rounded-full border border-[var(--brand-blue)]/20 bg-[var(--brand-blue)]/8 px-3 py-1 text-xs font-semibold text-[var(--brand-blue)]">
          Contact
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Talk to our sales team
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-slate-600">
          Questions about RinSoft ERP, or ready to get started? Reach us directly —
          we serve businesses across the Philippines.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <a
            href={`mailto:${SITE.email}`}
            className="card flex items-center gap-4 rounded-3xl p-6 transition hover:-translate-y-1 hover:shadow-[0_20px_50px_-24px_rgba(16,24,40,0.4)]"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--brand-blue)]/10 text-[var(--brand-blue)]">
              <Mail className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-slate-900">Email</span>
              <span className="block text-sm text-slate-500">{SITE.email}</span>
            </span>
          </a>
          <a
            href={`tel:${SITE.phone.replace(/\s/g, "")}`}
            className="card flex items-center gap-4 rounded-3xl p-6 transition hover:-translate-y-1 hover:shadow-[0_20px_50px_-24px_rgba(16,24,40,0.4)]"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--brand-blue)]/10 text-[var(--brand-blue)]">
              <Phone className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-slate-900">Phone</span>
              <span className="block text-sm text-slate-500">{SITE.phone}</span>
            </span>
          </a>
        </div>

        <div className="mt-10">
          <Link
            href="/pricing#quote"
            className="inline-flex items-center gap-2 rounded-2xl bg-[var(--brand-yellow)] px-5 py-3.5 text-sm font-bold text-slate-900 transition hover:brightness-105"
          >
            Request a quotation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
