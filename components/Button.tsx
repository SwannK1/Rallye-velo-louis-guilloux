import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "accent" | "outline";

export default function Button({
  href,
  children,
  variant = "primary",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
}) {
  const filled = variant !== "outline";
  const className =
    "inline-flex min-h-11 items-center justify-center rounded-lg border px-5 py-2.5 font-sans text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
  const style = filled
    ? { background: "var(--accent)", borderColor: "var(--accent)", color: "var(--paper)" }
    : { background: "transparent", borderColor: "var(--accent)", color: "var(--accent)" };

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} style={style}>
        {children}<span className="sr-only"> (s&apos;ouvre dans un nouvel onglet)</span>
      </a>
    );
  }

  return <Link href={href} className={className} style={style}>{children}</Link>;
}
