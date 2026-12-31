import type { ComponentProps } from "react";

export function Tag({ className = "", ...props }: ComponentProps<"span">) {
  return (
    <span {...props} className={`inline-block rounded-full bg-raised px-2.5 py-1 font-mono text-xs text-accent ${className}`} />
  );
}
