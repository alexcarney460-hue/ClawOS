import React from "react";

type Props = {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  right?: React.ReactNode;
  className?: string;
};

export function Section({ eyebrow, title, children, right, className }: Props) {
  return (
    <section className={`section-pad${className ? ` ${className}` : ""}`}>
      <div className="container-x">
        {right ? (
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              {eyebrow ? (
                <div className="text-[0.875rem] tracking-[0.14em] uppercase text-[var(--text-2)]">{eyebrow}</div>
              ) : null}
              <h2 className="mt-4 h-tight text-[clamp(1.5rem,2.4vw,2.25rem)] font-semibold">{title}</h2>
              <div className="mt-6">{children}</div>
            </div>
            <div>{right}</div>
          </div>
        ) : (
          <div>
            <div className="max-w-[72ch]">
              {eyebrow ? (
                <div className="text-[0.875rem] tracking-[0.14em] uppercase text-[var(--text-2)]">{eyebrow}</div>
              ) : null}
              <h2 className="mt-4 h-tight text-[clamp(1.5rem,2.4vw,2.25rem)] font-semibold">{title}</h2>
            </div>
            <div className="mt-6">{children}</div>
          </div>
        )}
      </div>
    </section>
  );
}
