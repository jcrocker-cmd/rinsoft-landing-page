import { ArrowRight, Sparkles, CheckCircle2, PlayCircle } from "lucide-react";
import { SITE } from "@/lib/site";

const TRUST = ["BIR-ready books", "Multi-branch", "Cloud-based", "Philippine peso"];

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden px-4 pt-36 pb-24 sm:pt-44">
      {/* Soft decorative brand glows + faint grid */}
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <div className="ring-grid absolute inset-0" />
        <div className="absolute -top-24 right-[8%] h-72 w-72 rounded-full bg-[var(--brand-blue)]/10 blur-3xl" />
        <div className="absolute top-10 left-[6%] h-64 w-64 rounded-full bg-[var(--brand-purple)]/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl text-center">
        <div className="animate-rise mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-medium text-slate-600 shadow-sm">
          <Sparkles className="h-3.5 w-3.5 text-[var(--brand-yellow)]" />
          The all-in-one ERP built for the Philippines
        </div>

        <h1 className="animate-rise text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl md:text-7xl" style={{ animationDelay: "60ms" }}>
          <span className="text-gradient-brand">ERP software</span> that runs your
          <br className="hidden sm:block" /> whole business in one place
        </h1>

        <p className="animate-rise mx-auto mt-6 max-w-2xl text-pretty text-base text-slate-600 sm:text-lg" style={{ animationDelay: "120ms" }}>
          RinSoft ERP unifies inventory, accounting, point of sale, HR &amp; payroll,
          and purchasing into one fast, cloud-based system — with BIR-ready reports
          and real-time visibility across every branch.
        </p>

        <div className="animate-rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ animationDelay: "180ms" }}>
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
            See Pricing
          </a>
          <a
            href={SITE.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-2xl border border-[var(--brand-blue)]/30 bg-[var(--brand-blue)]/5 px-7 py-3.5 text-sm font-semibold text-[var(--brand-blue)] transition hover:bg-[var(--brand-blue)]/10"
          >
            <PlayCircle className="h-4 w-4" />
            Try Free Demo
          </a>
        </div>

        <ul className="animate-rise mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500" style={{ animationDelay: "240ms" }}>
          {TRUST.map((t) => (
            <li key={t} className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[var(--brand-green)]" />
              {t}
            </li>
          ))}
        </ul>
      </div>

      {/* Floating dashboard preview (light) */}
      <div className="animate-rise mx-auto mt-16 max-w-5xl" style={{ animationDelay: "300ms" }}>
        <div className="animate-floaty card rounded-3xl p-3 shadow-[0_40px_80px_-40px_rgba(16,24,40,0.4)] sm:p-4">
          <div className="rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-100 sm:p-7">
            <div className="mb-5 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
              <span className="ml-3 text-xs text-slate-500">RinSoft ERP · Dashboard</span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { k: "Revenue (MTD)", v: "₱2.4M", c: "from-blue-50 to-cyan-50" },
                { k: "Net Profit", v: "₱612K", c: "from-emerald-50 to-green-50" },
                { k: "Stock Value", v: "₱1.1M", c: "from-violet-50 to-fuchsia-50" },
                { k: "Open Orders", v: "37", c: "from-amber-50 to-yellow-50" },
              ].map((s) => (
                <div key={s.k} className={`rounded-2xl border border-slate-200 bg-gradient-to-br ${s.c} p-4`}>
                  <p className="text-[11px] uppercase tracking-wide text-slate-500">{s.k}</p>
                  <p className="mt-1 text-xl font-bold text-slate-900">{s.v}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 lg:col-span-2">
                <p className="mb-3 text-xs text-slate-500">Sales vs Purchases</p>
                <div className="flex h-28 items-end gap-2">
                  {[40, 65, 50, 80, 60, 90, 72, 96, 70, 88, 62, 100].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-[var(--brand-blue)] to-[var(--brand-cyan)]" style={{ height: `${h}%`, opacity: 0.55 + (h / 250) }} />
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="mb-3 text-xs text-slate-500">Branches</p>
                <ul className="space-y-2.5 text-sm">
                  {["Makati HQ", "Cebu", "Davao"].map((b, i) => (
                    <li key={b} className="flex items-center justify-between text-slate-700">
                      <span>{b}</span>
                      <span className="font-semibold text-[var(--brand-blue)]">{["₱980K", "₱740K", "₱680K"][i]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
