import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "accent";
  className?: string;
  arrow?: boolean;
  openInNewTab?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  arrow = false,
  openInNewTab = false
}: ButtonLinkProps) {
  const classes = cn(
    "button-base",
    variant === "primary" && "button-primary",
    variant === "secondary" && "button-secondary",
    variant === "accent" && "button-accent",
    className
  );

  if (href.startsWith("http")) {
    return (
      <a
        href={href}
        className={classes}
        target={openInNewTab ? "_blank" : undefined}
        rel={openInNewTab ? "noreferrer" : undefined}
      >
        {children}
        {arrow ? <ArrowRight className="h-4 w-4" /> : null}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {arrow ? <ArrowRight className="h-4 w-4" /> : null}
    </Link>
  );
}
