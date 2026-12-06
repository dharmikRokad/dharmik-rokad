import Link from "next/link";
import type { ReactNode } from "react";

type BaseProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "band";
  className?: string;
};

type ButtonAsButton = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<NonNullable<BaseProps["variant"]>, string> = {
  primary:
    "bg-ink text-bg border border-ink hover:bg-accent hover:text-[#1B2A4A] hover:border-ink",
  secondary:
    "bg-transparent text-ink border border-ink hover:bg-accent hover:text-[#1B2A4A]",
  band:
    "bg-accent text-[#1B2A4A] border border-accent hover:bg-band-ink hover:text-band-bg hover:border-band-ink",
};

export function Button({
  children,
  variant = "primary",
  className = "",
  ...rest
}: ButtonProps) {
  const base =
    "inline-flex h-12 items-center justify-center gap-2 px-6 font-label transition-colors duration-200 ease-out cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed";

  const classes = `${base} ${VARIANT_CLASSES[variant]} ${className}`.trim();

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...linkProps } = rest;
    const isExternal = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
    if (isExternal) {
      return (
        <a href={href} className={classes} {...linkProps}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
