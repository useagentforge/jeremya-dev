import { Loader2 } from "lucide-react";
import { type VariantProps, cva } from "class-variance-authority";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// ─── Variant definition ──────────────────────────────────────────────────────
//
// Extends the Shadcn button with a `brand` variant (nineten brand colours)
// and a `loading` state that blocks interaction and shows a spinner.
// All base variants from the Shadcn primitive are still available via `variant`.

const appButtonVariants = cva("", {
  variants: {
    variant: {
      // Re-declared here so callers get full autocomplete without importing
      // from the ui primitive directly.
      default: "",
      secondary: "",
      destructive: "",
      outline: "",
      ghost: "",
      link: "",
      // Project-level addition — uses brand tokens from globals.css @theme
      brand:
        "bg-brand-600 text-white shadow hover:bg-brand-700 active:scale-[0.98] focus-visible:ring-brand-500",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

// ─── Types ───────────────────────────────────────────────────────────────────

export type AppButtonVariant = NonNullable<
  VariantProps<typeof appButtonVariants>["variant"]
>;

export interface AppButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. Includes all Shadcn variants plus `brand`. */
  variant?: AppButtonVariant;
  /** Matches Shadcn size tokens: sm | default | lg | xl | icon */
  size?: "sm" | "default" | "lg" | "xl" | "icon";
  /** Shows a spinner and disables the button. Preserves button width. */
  loading?: boolean;
  /** Icon rendered before the label. Hidden while loading. */
  leftIcon?: React.ReactNode;
  /** Icon rendered after the label. Hidden while loading. */
  rightIcon?: React.ReactNode;
  /** Pass `true` to render as a child slot (Radix `asChild` pattern). */
  asChild?: boolean;
}

// ─── Component ───────────────────────────────────────────────────────────────

export const AppButton = ({
  variant = "default",
  size = "default",
  loading = false,
  leftIcon,
  rightIcon,
  asChild = false,
  disabled,
  className,
  children,
  ...props
}: AppButtonProps) => {
  // Treat loading as implicitly disabled so forms can't double-submit
  const isDisabled = disabled || loading;

  // The `brand` variant needs its own className since it's not in the Shadcn
  // primitive. For all other variants we pass through to the primitive as-is.
  const brandClass =
    variant === "brand" ? appButtonVariants({ variant: "brand" }) : undefined;

  // Map `brand` → `default` for the Shadcn primitive (default gives us the
  // correct base structure; brandClass overrides the colour tokens on top).
  const primitiveVariant =
    variant === "brand"
      ? "default"
      : (variant as Exclude<AppButtonVariant, "brand">);

  return (
    <Button
      variant={primitiveVariant}
      size={size}
      asChild={asChild}
      disabled={isDisabled}
      aria-busy={loading}
      className={cn(brandClass, className)}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="animate-spin" aria-hidden="true" />
          <span>{children}</span>
        </>
      ) : (
        <>
          {leftIcon && (
            <span className="shrink-0" aria-hidden="true">
              {leftIcon}
            </span>
          )}
          <span>{children}</span>
          {rightIcon && (
            <span className="shrink-0" aria-hidden="true">
              {rightIcon}
            </span>
          )}
        </>
      )}
    </Button>
  );
};

AppButton.displayName = "AppButton";
