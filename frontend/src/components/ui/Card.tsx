import type { ComponentProps } from "react";

// Padding and layout come from the caller, through className.
export function Card({ className = "", ...props }: ComponentProps<"div">) {
  return <div {...props} className={`rounded-2xl border border-line bg-surface ${className}`} />;
}
