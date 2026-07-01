import { Boxes, Calculator, ShoppingCart, Users, Truck, BarChart3, Contact, ShieldCheck, Bot, Handshake, FolderKanban, type LucideIcon } from "lucide-react";
import { MODULES } from "@/lib/site";

const ICONS: Record<string, LucideIcon> = {
  boxes: Boxes,
  calculator: Calculator,
  "shopping-cart": ShoppingCart,
  users: Users,
  truck: Truck,
  "bar-chart": BarChart3,
  contact: Contact,
  handshake: Handshake,
  kanban: FolderKanban,
  shield: ShieldCheck,
  bot: Bot,
};

export default function Modules() {
  return (
    <section id="modules" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[var(--brand-blue)]/20 bg-[var(--brand-blue)]/8 px-3 py-1 text-xs font-semibold text-[var(--brand-blue)]">
            Modules
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need, fully integrated
          </h2>
          <p className="mt-4 text-slate-600">
            Each module talks to the others — sell an item and inventory, accounting,
            and reports update together, automatically.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((m) => {
            const Icon = ICONS[m.icon] ?? Boxes;
            return (
              <div
                key={m.title}
                className="card relative overflow-hidden rounded-3xl p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-24px_rgba(16,24,40,0.4)]"
              >
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[var(--brand-blue)]/5 blur-2xl" aria-hidden />
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--brand-blue)]/12 to-[var(--brand-purple)]/12 ring-1 ring-[var(--brand-blue)]/15">
                  <Icon className="h-6 w-6 text-[var(--brand-blue)]" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{m.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
