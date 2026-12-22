import type { ReactNode } from 'react';

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}

export function Field({ id, label, error, hint, required, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-[0.875rem] font-medium text-espresso"
      >
        {label}
        {required && <span className="text-caramel ml-0.5" aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-[12px] text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-[12.5px] font-medium text-[#9B3B2E]">
          {error}
        </p>
      )}
    </div>
  );
}

export const INPUT_CLASSES =
  'w-full min-h-[48px] rounded-xl bg-white border border-latte px-4 py-3 text-[0.95rem] text-espresso placeholder:text-muted/65 transition-colors duration-150 focus:border-caramel focus-visible:outline-2 focus-visible:outline-caramel focus-visible:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed';
