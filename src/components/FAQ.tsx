import { Plus } from "lucide-react";
import { FAQS } from "@/lib/site";

export default function FAQ() {
  return (
    <section id="faq" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Frequently asked questions</h2>
          <p className="mt-4 text-slate-600">Everything you need to know about RinSoft ERP.</p>
        </div>

        <div className="mt-12 space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="group card rounded-2xl px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-left text-base font-semibold text-slate-900">
                {f.q}
                <Plus className="h-5 w-5 shrink-0 text-[var(--brand-blue)] transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
