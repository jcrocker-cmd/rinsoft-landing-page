import { Zap, ShieldCheck, Building2, Cloud } from "lucide-react";

const ITEMS = [
  {
    icon: Zap,
    title: "Fast & real-time",
    desc: "Every sale, stock move, and journal entry updates instantly across the whole system.",
  },
  {
    icon: ShieldCheck,
    title: "BIR compliant",
    desc: "Generate BIR-ready books of accounts with VAT and withholding tax handled correctly.",
  },
  {
    icon: Building2,
    title: "Multi-branch ready",
    desc: "Run unlimited branches with consolidated reports and per-branch visibility.",
  },
  {
    icon: Cloud,
    title: "Cloud-based",
    desc: "Access your business from anywhere — no servers to maintain, automatic backups.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            One ERP. <span className="text-gradient-brand">Every part of your business.</span>
          </h2>
          <p className="mt-4 text-slate-600">
            Stop stitching together spreadsheets and disconnected apps. RinSoft ERP
            gives you a single source of truth your whole team can trust.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((it) => (
            <div
              key={it.title}
              className="card group rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-24px_rgba(16,24,40,0.4)]"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--brand-blue)]/12 to-[var(--brand-cyan)]/12 ring-1 ring-[var(--brand-blue)]/15">
                <it.icon className="h-6 w-6 text-[var(--brand-blue)]" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
