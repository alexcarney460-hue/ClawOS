export const typography = {
  h1: "text-[clamp(2.25rem,5vw,4rem)] font-semibold tracking-[-0.02em] leading-[1.05]",
  h2: "text-[clamp(1.5rem,2.4vw,2.25rem)] font-semibold tracking-[-0.02em] leading-[1.15]",
  h3: "text-[1.125rem] sm:text-[1.25rem] font-semibold tracking-[-0.015em] leading-[1.2]",
  lead: "text-[1.05rem] sm:text-[1.125rem] text-[var(--text-2)] leading-[1.6]",
  body: "text-[0.975rem] sm:text-[1rem] text-[var(--text-2)] leading-[1.6]",
  small: "text-[0.875rem] text-[var(--text-2)] leading-[1.5]",
} as const;
