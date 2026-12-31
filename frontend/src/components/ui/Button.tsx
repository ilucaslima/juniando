import type { ComponentProps } from "react";

const VARIANTS = {
  primary: "bg-primary text-white hover:brightness-110",
  secondary: "bg-raised text-ink hover:brightness-125",
  ghost: "text-muted hover:text-ink",
};

const SIZES = {
  md: "h-10 px-5 text-[13px]",
  lg: "h-12 px-7 text-sm",
};

type Style = { variant?: keyof typeof VARIANTS; size?: keyof typeof SIZES };

// Use it on links that should look like a button.
export function buttonClass({ variant = "primary", size = "md" }: Style = {}) {
  return `inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-display font-semibold transition disabled:pointer-events-none disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]}`;
}

type ButtonProps = ComponentProps<"button"> & Style & { loading?: boolean };

export function Button({ variant, size, loading, disabled, className = "", children, type = "button", ...props }: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`${buttonClass({ variant, size })} ${className}`}
    >
      {loading && (
        <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent" />
      )}
      {children}
    </button>
  );
}
