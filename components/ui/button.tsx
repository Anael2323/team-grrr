import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  type?: "button" | "submit";
};

const variants = {
  primary: "bg-champagne text-ink shadow-premium hover:-translate-y-0.5 hover:bg-[#e5c483]",
  secondary: "border border-champagne/45 bg-sand-50/70 text-ink hover:border-roseNeon/50 hover:text-roseNeon",
  ghost: "bg-transparent text-ink/75 hover:bg-white/35 hover:text-ink",
};

export function Button({ children, href, variant = "primary", className = "", type = "button" }: ButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-bold transition duration-200 ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return <button className={classes} type={type}>{children}</button>;
}
