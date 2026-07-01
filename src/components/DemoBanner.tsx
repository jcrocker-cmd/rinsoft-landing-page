import { PlayCircle, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";

export default function DemoBanner() {
  return (
    <section id="demo" className="px-4 py-16 sm:py-20">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-[var(--brand-blue)]/15 bg-gradient-to-br from-[var(--brand-blue)]/10 via-white to-[var(--brand-purple)]/10 px-6 py-12 text-center sm:px-12 sm:py-14">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-[var(--brand-blue)] ring-1 ring-[var(--brand-blue)]/15">
          <PlayCircle className="h-3.5 w-3.5" />
          Live demo
        </span>

        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Wanna try our free account demo?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base text-slate-600">
          Get your own RinSoft ERP demo company — pre-loaded with sample data and free for 14 days. Just enter your email and we&apos;ll send your login. Full access to inventory, accounting, POS, HR, and payroll.
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={SITE.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-2xl bg-[var(--brand-blue)] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_28px_-16px_rgba(47,107,255,0.55)] transition hover:brightness-110"
          >
            Try the Free Demo
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </a>
          <a
            href="#quote"
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Get a Quotation
          </a>
        </div>

        <p className="mt-4 text-xs text-slate-500">14-day free trial · no credit card · your own sandbox, nothing affects real data.</p>
      </div>
    </section>
  );
}
