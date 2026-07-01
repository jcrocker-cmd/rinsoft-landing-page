"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Wordmark from "./Wordmark";

const LINKS = [
  { href: "/#features", label: "Features" },
  { href: "/modules", label: "Modules" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/#faq", label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "py-2" : "py-4"}`}
    >
      <nav
        className={`glass-light mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6 ${
          scrolled ? "shadow-[0_10px_30px_-18px_rgba(16,24,40,0.5)]" : ""
        }`}
      >
        <Link href="/" aria-label="RinSoft ERP home">
          <Wordmark />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/contact"
            className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 transition hover:text-slate-900"
          >
            Contact
          </Link>
          <Link
            href="/pricing#quote"
            className="rounded-xl bg-[var(--brand-yellow)] px-4 py-2 text-sm font-bold text-slate-900 shadow-[0_10px_24px_-10px_rgba(245,166,35,0.7)] transition hover:brightness-105"
          >
            Get Quotation
          </Link>
        </div>

        <button
          type="button"
          className="rounded-xl p-2 text-slate-700 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl px-4 md:hidden">
          <div className="glass-light flex flex-col gap-1 rounded-2xl p-3 shadow-lg">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Contact
            </Link>
            <Link
              href="/pricing#quote"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-xl bg-[var(--brand-yellow)] px-4 py-3 text-center text-sm font-bold text-slate-900"
            >
              Get Quotation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
