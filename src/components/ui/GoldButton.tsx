import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "gold" | "outline" | "ghost";
type Size = "md" | "lg";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  external?: boolean;
  className?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">;

/**
 * Primary link-styled button. Internal hrefs use next/link; external ones
 * render a plain anchor with rel/target set.
 */
export function GoldButton({
  href,
  children,
  variant = "gold",
  size = "md",
  external,
  className,
  ...rest
}: Props) {
  const classes = ["btn", `btn--${variant}`, size === "lg" ? "btn--lg" : "", className]
    .filter(Boolean)
    .join(" ");

  const isExternal = external ?? /^https?:\/\//.test(href);

  if (isExternal) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
