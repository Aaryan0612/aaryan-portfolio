import { cva } from "class-variance-authority";
import { cn } from "../../lib/cn";

const badgeVariants = cva(
  "interactive-chip inline-flex items-center rounded-[var(--radius-sm)] px-2.5 py-1 font-mono text-xs font-medium",
  {
    variants: {
      variant: {
        default: "surface-2 text-ink-muted hairline",
        accent: "bg-accent-subtle text-accent hairline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export function Badge({ className, variant, ...props }) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
