import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative px-4 py-20 sm:py-28">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-slate-200 bg-gradient-to-br from-[var(--brand-blue)]/8 via-white to-[var(--brand-purple)]/8 p-10 text-center shadow-[0_24px_60px_-44px_rgba(16,24,40,0.16)] sm:p-16">
        <div className="absolute -top-16 left-1/2 -z-0 h-64 w-64 -translate-x-1/2 rounded-full bg-[var(--brand-blue)]/10 blur-3xl" aria-hidden />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Ready to run your business on <span className="text-gradient-brand">one ERP?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-600">
            Join Philippine businesses streamlining inventory, accounting, POS, and payroll
            with RinSoft ERP. Get a free, no-obligation quotation today.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#quote"
              className="group inline-flex items-center gap-2 rounded-2xl bg-[var(--brand-yellow)] px-7 py-3.5 text-sm font-bold text-slate-900 shadow-[0_12px_36px_-12px_rgba(245,166,35,0.7)] transition hover:brightness-105"
            >
              Get a Free Quotation
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Explore plans
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
