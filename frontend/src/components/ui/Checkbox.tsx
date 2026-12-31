import { useId, type ComponentProps, type ReactNode } from "react";

type CheckboxProps = Omit<ComponentProps<"input">, "type"> & {
  children: ReactNode;
  error?: string;
};

export function Checkbox({ children, error, id, className = "", ...props }: CheckboxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className={className}>
      <div className="flex items-start gap-2.5">
        <input
          {...props}
          id={inputId}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="peer mt-0.5 size-4 shrink-0 cursor-pointer accent-accent aria-invalid:outline-1 aria-invalid:outline-danger disabled:cursor-not-allowed disabled:opacity-50"
        />
        <label htmlFor={inputId} className="text-sm text-muted peer-disabled:opacity-50">
          {children}
        </label>
      </div>
      {error && (
        <p id={errorId} className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
