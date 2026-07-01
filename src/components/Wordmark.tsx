import Image from "next/image";

export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src="/rinsoft-emblem.png"
        alt="RinSoft ERP logo"
        width={36}
        height={36}
        className="h-9 w-9 object-contain"
        priority
      />
      <span className="text-lg font-extrabold tracking-tight">
        <span className="text-slate-900">RinSoft</span>{" "}
        <span className="text-[var(--brand-blue)]">ERP</span>
      </span>
    </span>
  );
}
