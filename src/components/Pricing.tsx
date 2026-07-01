"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, X, Sparkles, Users, Building2, ArrowRight, Calculator } from "lucide-react";
import { TIERS, ENTERPRISE, PESO, SITE, type Tier } from "@/lib/site";

function computeFor(tier: Tier, users: number, branches: number) {
  const extraUsers = Math.max(0, users - tier.includedUsers);
  const extraBranches = Math.max(0, branches - tier.includedBranches);
  const monthly = tier.basePrice + extraUsers * tier.perUser + extraBranches * tier.perBranch;
  return { extraUsers, extraBranches, monthly };
}

const USERS_MAX = 80;
const BRANCHES_MAX = 20;

export default function Pricing() {
  const [users, setUsers] = useState(15);
  const [branches, setBranches] = useState(2);
  const [quoteOpen, setQuoteOpen] = useState(false);

  // Auto-recommend the cheapest plan that fits the chosen users + branches.
  // If users exceed every plan's ceiling, recommend Enterprise (custom).
  const { recommended, calc } = useMemo(() => {
    const eligible = TIERS.filter((t) => users <= t.maxUsers);
    if (eligible.length === 0) return { recommended: null as Tier | null, calc: null };
    const best = eligible.reduce((b, t) =>
      computeFor(t, users, branches).monthly < computeFor(b, users, branches).monthly ? t : b
    );
    return { recommended: best as Tier | null, calc: computeFor(best, users, branches) };
  }, [users, branches]);

  const perks = recommended
    ? {
        included: recommended.features.filter((f) => f === "Audit trail" || f === "AI assistant"),
        excluded: recommended.excludedFeatures ?? [],
      }
    : { included: ["Audit trail", "AI assistant"], excluded: [] as string[] };

  function setToPlan(t: Tier) {
    setUsers(t.includedUsers);
    setBranches(t.includedBranches);
    document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  // Open the quote modal when the URL hash is #quote (navbar / hero links).
  useEffect(() => {
    const check = () => {
      if (window.location.hash === "#quote") setQuoteOpen(true);
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);

  return (
    <section id="pricing" className="relative px-4 py-20 sm:py-28">
      <span id="quote" className="absolute -top-24" aria-hidden />
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--brand-yellow)]/40 bg-[var(--brand-yellow)]/10 px-3 py-1 text-xs font-semibold text-amber-700">
            <Sparkles className="h-3.5 w-3.5" /> Simple, scalable pricing
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Pricing that grows with you
          </h2>
          <p className="mt-4 text-slate-600">
            Tell us how many users and branches you need — we&apos;ll recommend the
            best-value plan and estimate your exact monthly cost. Additional users and
            branches are added to the monthly base price.
          </p>
        </div>

        {/* Tier cards */}
        <div className="mx-auto mt-16 grid max-w-5xl items-start gap-6 lg:grid-cols-3">
          {TIERS.map((t) => {
            const active = recommended?.id === t.id;
            return (
              <div
                key={t.id}
                className={`card relative flex flex-col overflow-hidden rounded-3xl transition duration-300 ${
                  t.highlight ? "ring-2 ring-[var(--brand-blue)] lg:-mt-4" : "hover:-translate-y-1"
                } ${active ? "ring-2 ring-[var(--brand-blue)] shadow-[0_24px_60px_-24px_rgba(47,107,255,0.45)]" : ""}`}
              >
                {t.highlight && (
                  <div className="bg-gradient-to-r from-[var(--brand-blue)] to-[var(--brand-purple)] py-2 text-center text-xs font-bold uppercase tracking-wide text-white">
                    Most Popular
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{t.name}</h3>
                      <p className="mt-1 text-sm text-slate-500">{t.blurb}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[var(--brand-blue)]/10 px-2.5 py-1 text-[11px] font-semibold text-[var(--brand-blue)]">
                      Up to {t.includedUsers} users
                    </span>
                  </div>

                  <div className="mt-6 flex items-end gap-1.5">
                    <span className="text-4xl font-extrabold text-slate-900">{PESO.format(t.basePrice)}</span>
                    <span className="mb-1.5 text-sm text-slate-500">/mo base</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {t.includedBranches} branch{t.includedBranches > 1 ? "es" : ""} included · scale anytime
                  </p>

                  <button
                    type="button"
                    onClick={() => setToPlan(t)}
                    className={`mt-6 inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-bold transition ${
                      t.highlight || active
                        ? "bg-[var(--brand-blue)] text-white hover:brightness-110"
                        : "border border-slate-300 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {active ? "✓ Recommended for you" : "Choose plan"}
                  </button>

                  <p className="mt-7 text-xs font-semibold uppercase tracking-wide text-slate-500">What you get</p>
                  <ul className="mt-3 space-y-2.5 text-sm">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-slate-600">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-green)]" />
                        {f}
                      </li>
                    ))}
                    {t.excludedFeatures?.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-slate-500">
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                        <span className="line-through">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Enterprise strip */}
        <div className="card mt-5 flex flex-col items-start justify-between gap-4 rounded-3xl p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-slate-900">{ENTERPRISE.name} — Custom Pricing</h3>
            <p className="mt-1 text-sm text-slate-500">{ENTERPRISE.blurb}</p>
          </div>
          <button
            type="button"
            onClick={() => setQuoteOpen(true)}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Talk to sales <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Interactive calculator */}
        <div id="calculator" className="card mt-8 grid gap-6 rounded-3xl p-6 sm:p-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-blue)]">
              <Calculator className="h-4 w-4" /> Estimate your monthly cost
            </div>

            {/* Users slider */}
            <div className="mb-7">
              <div className="mb-2 flex items-center justify-between">
                <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700">
                  <Users className="h-4 w-4 text-slate-500" /> System users
                </label>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-sm font-bold text-slate-900">{users}</span>
              </div>
              <input
                type="range"
                aria-label="Number of system users"
                className="brand-range w-full"
                min={1}
                max={USERS_MAX}
                value={users}
                onChange={(e) => setUsers(Number(e.target.value))}
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-500">
                <span>1</span>
                <span>{USERS_MAX}+</span>
              </div>
            </div>

            {/* Branches slider */}
            <div className="mb-7">
              <div className="mb-2 flex items-center justify-between">
                <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700">
                  <Building2 className="h-4 w-4 text-slate-500" /> Branches
                </label>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-sm font-bold text-slate-900">{branches}</span>
              </div>
              <input
                type="range"
                aria-label="Number of branches"
                className="brand-range w-full"
                min={1}
                max={BRANCHES_MAX}
                value={branches}
                onChange={(e) => setBranches(Number(e.target.value))}
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-500">
                <span>1</span>
                <span>{BRANCHES_MAX}</span>
              </div>
            </div>

            {/* Plan perks */}
            <div className="flex flex-wrap gap-2">
              {perks.included.map((f) => (
                <span key={f} className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--brand-green)]/30 bg-[var(--brand-green)]/10 px-3 py-2 text-xs font-semibold text-[var(--brand-green)]">
                  <Check className="h-3.5 w-3.5" /> {f}
                </span>
              ))}
              {perks.excluded.map((f) => (
                <span key={f} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-500">
                  <X className="h-3.5 w-3.5" /> {f}
                </span>
              ))}
            </div>
          </div>

          {/* Live estimate */}
          <div className="lg:col-span-2">
            <div className="flex h-full flex-col rounded-2xl bg-gradient-to-br from-[var(--brand-blue)]/10 to-[var(--brand-purple)]/8 p-6 ring-1 ring-[var(--brand-blue)]/15">
              {recommended && calc ? (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs uppercase tracking-wide text-slate-500">Estimated total</p>
                    <span className="rounded-full bg-[var(--brand-yellow)] px-2.5 py-0.5 text-[11px] font-bold text-slate-900">
                      Best value: {recommended.name}
                    </span>
                  </div>
                  <div className="mt-1 flex items-end gap-1">
                    <span className="text-4xl font-extrabold text-slate-900">{PESO.format(calc.monthly)}</span>
                    <span className="mb-1.5 text-sm text-slate-500">/month</span>
                  </div>

                  <dl className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm">
                    <Row label={`${recommended.name} base`} value={PESO.format(recommended.basePrice)} />
                    <Row
                      label={`Extra users (${calc.extraUsers} × ${PESO.format(recommended.perUser)})`}
                      value={PESO.format(calc.extraUsers * recommended.perUser)}
                      muted={calc.extraUsers === 0}
                    />
                    <Row
                      label={`Extra branches (${calc.extraBranches} × ${PESO.format(recommended.perBranch)})`}
                      value={PESO.format(calc.extraBranches * recommended.perBranch)}
                      muted={calc.extraBranches === 0}
                    />
                  </dl>

                  <button
                    type="button"
                    onClick={() => setQuoteOpen(true)}
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--brand-yellow)] px-5 py-3.5 text-sm font-bold text-slate-900 shadow-[0_10px_28px_-16px_rgba(250,204,21,0.45)] transition hover:brightness-105"
                  >
                    Get this Quotation <ArrowRight className="h-4 w-4" />
                  </button>
                  <p className="mt-2 text-center text-[11px] text-slate-500">
                    No credit card. We&apos;ll reply within 1 business day.
                  </p>
                </>
              ) : (
                <>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Recommended</p>
                  <p className="mt-1 text-4xl font-extrabold text-slate-900">Enterprise</p>
                  <p className="mt-3 text-sm text-slate-600">
                    {users}+ users calls for a custom Enterprise plan — tailored users,
                    branches, modules, and reports with dedicated support.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuoteOpen(true)}
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--brand-yellow)] px-5 py-3.5 text-sm font-bold text-slate-900 shadow-[0_10px_28px_-16px_rgba(250,204,21,0.45)] transition hover:brightness-105"
                  >
                    Talk to sales <ArrowRight className="h-4 w-4" />
                  </button>
                  <p className="mt-2 text-center text-[11px] text-slate-500">
                    We&apos;ll reply within 1 business day.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {quoteOpen && (
        <QuoteModal
          onClose={() => setQuoteOpen(false)}
          summary={{
            tier: recommended?.name ?? "Enterprise",
            users,
            branches,
            monthly: calc ? PESO.format(calc.monthly) : "Custom",
          }}
        />
      )}
    </section>
  );
}

function Row({ label, value, muted }: { label: string; value: string; muted?: boolean }) {
  return (
    <div className={`flex items-center justify-between ${muted ? "text-slate-500" : "text-slate-700"}`}>
      <dt>{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  );
}

type Summary = {
  tier: string;
  users: number;
  branches: number;
  monthly: string;
};

function QuoteModal({ summary, onClose }: { summary: Summary; onClose: () => void }) {
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", message: "" });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const subject = `RinSoft ERP Quotation Request — ${summary.tier} plan`;
    const body = [
      `Hi RinSoft team,`,
      ``,
      `I'd like a quotation for RinSoft ERP with the following:`,
      `• Plan: ${summary.tier}`,
      `• System users: ${summary.users}`,
      `• Branches: ${summary.branches}`,
      `• Estimated monthly: ${summary.monthly}`,
      ``,
      `My details:`,
      `• Name: ${form.name}`,
      `• Company: ${form.company}`,
      `• Email: ${form.email}`,
      `• Phone: ${form.phone}`,
      ``,
      `Message: ${form.message || "—"}`,
    ].join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 px-4 backdrop-blur-sm" onClick={onClose}>
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-slate-900">Get your quotation</h3>
            <p className="mt-1 text-sm text-slate-500">We&apos;ll tailor it to your needs and reply fast.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-900">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-5 grid grid-cols-2 gap-2 rounded-2xl bg-slate-50 p-4 text-sm">
          <SummaryItem label="Plan" value={summary.tier} />
          <SummaryItem label="Monthly" value={summary.monthly} />
          <SummaryItem label="Users" value={String(summary.users)} />
          <SummaryItem label="Branches" value={String(summary.branches)} />
        </div>

        <form onSubmit={submit} className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Full name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
            <Field label="Company" value={form.company} onChange={(v) => setForm({ ...form, company: v })} required />
            <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
            <Field label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Message</label>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={3}
              placeholder="Tell us about your business…"
              className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-[var(--brand-blue)] focus:ring-2 focus:ring-[var(--brand-blue)]/30"
            />
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--brand-yellow)] px-5 py-3.5 text-sm font-bold text-slate-900 transition hover:brightness-105"
          >
            Send quotation request <ArrowRight className="h-4 w-4" />
          </button>
          <p className="text-center text-[11px] text-slate-500">
            Opens your email app with the details pre-filled. Prefer to call? {SITE.phone}
          </p>
        </form>
      </div>
    </div>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-wide text-slate-500">{label}</p>
      <p className="font-semibold text-slate-900">{value}</p>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label} {required && <span className="text-[var(--brand-blue)]">*</span>}
      </label>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-[var(--brand-blue)] focus:ring-2 focus:ring-[var(--brand-blue)]/30"
      />
    </div>
  );
}
