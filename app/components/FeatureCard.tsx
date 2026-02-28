import React from "react";

type Props = {
  title: string;
  description: string;
  eyebrow?: string;
  className?: string;
};

export function FeatureCard({ title, description, eyebrow, className }: Props) {
  return (
    <div className={`rounded-xl border border-border bg-surface p-6 shadow-soft${className ? ` ${className}` : ""}`}>
      {eyebrow ? <div className="text-xs font-semibold tracking-[0.16em] uppercase text-muted">{eyebrow}</div> : null}
      <div className="mt-3 text-[1.05rem] font-semibold tracking-[-0.01em]">{title}</div>
      <div className="mt-2 text-[0.95rem] text-muted p-relaxed">{description}</div>
    </div>
  );
}
