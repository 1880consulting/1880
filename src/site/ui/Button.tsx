import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { label } from "./text";
import styles from "./Button.module.css";

type Variant = "solid" | "ghost";

function classes(variant: Variant, arrow: boolean, extra?: string) {
  return [styles.button, variant === "ghost" && styles.ghost, arrow && styles.arrow, extra]
    .filter(Boolean)
    .join(" ");
}

/** CTAs take the arrow and no terminal period (Design Guide, section III): plain-text labels go through label(). */
function text(children: ReactNode): ReactNode {
  return typeof children === "string" ? label(children) : children;
}

/** A link styled as a 1880 button: square, ink-filled, with a drawn arrow. */
export function ButtonLink({
  variant = "solid",
  arrow = true,
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; arrow?: boolean }) {
  return (
    <Link {...props} className={classes(variant, arrow, className)}>
      {text(children)}
    </Link>
  );
}

export function Button({
  variant = "solid",
  arrow = false,
  className,
  children,
  ...props
}: ComponentProps<"button"> & { variant?: Variant; arrow?: boolean }) {
  return (
    <button {...props} className={classes(variant, arrow, className)}>
      {text(children)}
    </button>
  );
}
