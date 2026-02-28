import React from "react";

type Props = {
  name: string;
  price: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  highlight?: boolean;
};

export function PricingCard({ name, price, description, bullets, ctaLabel, ctaHref, highlight }: Props) {
  return (
    <div
      className={
        "surface shadow-soft p-6" +
        (highlight ? " outline outline-1 outline-[rgba(198,167,94,0.35)]" : "")
      }
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-[1.125rem] font-semibold tracking-[-0.01em]">{name}</div>
          <div className="mt-2 text-[0.95rem] text-[var(--text-2)] leading-[1.6]">{description}</div>
        </div>
        <div className="text-right">
          <div className="text-[1.25rem] font-semibold tracking-[-0.02em]">{price}</div>
        </div>
      </div>

      <ul className="mt-5 space-y-2 text-[0.95rem] text-[var(--text-2)]">
        {bullets.map((b) => (
          <li key={b} className="flex gap-2">
            <span aria-hidden className="mt-[0.35rem] inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)] opacity-70" />
            <span className="leading-[1.55]">{b}</span>
          </li>
        ))}
      </ul>

      <a
        className={
          "mt-6 inline-flex h-10 w-full items-center justify-center rounded-[10px] border px-4 text-[0.95rem] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] " +
          (highlight
            ? "border-transparent bg-[var(--accent)] text-[#0f1115] hover:bg-[#d2b56a]"
            : "border-[var(--border)] bg-transparent text-[var(--text)] hover:bg-[#1b2028]")
        }
        href={ctaHref}
      >
        {ctaLabel}
      </a>
    </div>
  );
}
