import React from "react";

type Props = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  className?: string;
};

export function Button({ children, href, onClick, variant = "secondary", size = "md", className }: Props) {
  const base =
    "inline-flex items-center justify-center rounded-[10px] border px-4 font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]";

  const sizes = size === "lg" ? "h-12 px-5 text-[0.975rem]" : "h-10 px-4 text-[0.95rem]";

  const styles =
    variant === "primary"
      ? "border-transparent bg-[var(--accent)] text-[#0f1115] hover:bg-[#d2b56a]"
      : "border-[var(--border)] bg-transparent text-[var(--text)] hover:bg-[#1b2028]";

  const cls = `${base} ${sizes} ${styles}${className ? ` ${className}` : ""}`;

  if (href) {
    return (
      <a className={cls} href={href} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button className={cls} onClick={onClick} type="button">
      {children}
    </button>
  );
}
