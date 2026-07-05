import type { ReactNode } from "react";
import { PortableText } from "@portabletext/react";

import { cn } from "@/lib/utils";
import type { PortableTextValue } from "@/lib/content";

type RichTextProps = {
  value?: PortableTextValue;
  className?: string;
  variant?: "body" | "hero" | "compact" | "dark";
};

export function RichText({
  value,
  className,
  variant = "body"
}: RichTextProps) {
  if (!value?.length) {
    return null;
  }

  const bodyColor =
    variant === "dark"
      ? "text-slate-300"
      : variant === "hero"
        ? "text-slate-300"
        : "text-slate-600";

  const components = {
    block: {
      normal: ({ children }: { children?: ReactNode }) => (
        <p className={cn("leading-7", bodyColor, variant === "hero" ? "text-lg leading-8" : "text-base", variant === "compact" && "text-sm leading-6")}>
          {children}
        </p>
      ),
      h2: ({ children }: { children?: ReactNode }) => (
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">{children}</h2>
      ),
      h3: ({ children }: { children?: ReactNode }) => (
        <h3 className="text-xl font-semibold tracking-tight text-slate-950">{children}</h3>
      ),
      blockquote: ({ children }: { children?: ReactNode }) => (
        <blockquote className={cn("border-l-4 pl-4 italic", variant === "dark" ? "border-white/20 text-slate-200" : "border-accent text-slate-700")}>
          {children}
        </blockquote>
      )
    },
    list: {
      bullet: ({ children }: { children?: ReactNode }) => (
        <ul className={cn("ml-5 list-disc space-y-2", bodyColor, variant === "compact" ? "text-sm" : "text-base")}>
          {children}
        </ul>
      ),
      number: ({ children }: { children?: ReactNode }) => (
        <ol className={cn("ml-5 list-decimal space-y-2", bodyColor, variant === "compact" ? "text-sm" : "text-base")}>
          {children}
        </ol>
      )
    },
    marks: {
      link: ({
        children,
        value: mark
      }: {
        children?: ReactNode;
        value?: { href?: string };
      }) => (
        <a
          href={mark?.href}
          className="decoration-accent font-medium text-accent underline underline-offset-4"
          target={mark?.href?.startsWith("http") ? "_blank" : undefined}
          rel={mark?.href?.startsWith("http") ? "noreferrer" : undefined}
        >
          {children}
        </a>
      )
    }
  };

  return (
    <div className={cn("space-y-4", className)}>
      <PortableText value={value} components={components} />
    </div>
  );
}
