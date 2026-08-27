import React from "react";

const fieldBase =
  "w-full h-12 px-3 rounded-sm bg-surface border border-border text-t1 text-body placeholder:text-t3 outline-none transition-colors focus:border-primary";

type FormFieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  className?: string;
} & (
  | ({ textarea?: false } & React.InputHTMLAttributes<HTMLInputElement>)
  | ({ textarea: true } & React.TextareaHTMLAttributes<HTMLTextAreaElement>)
);

export default function FormField({
  id,
  label,
  error,
  hint,
  textarea = false,
  className = "",
  ...rest
}: FormFieldProps) {
  const fieldId = id;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div className={`space-y-2 ${className}`}>
      <label htmlFor={fieldId} className="block text-small font-medium text-t2">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={fieldId}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className={`${fieldBase} h-auto min-h-24 py-3`}
          {...(rest as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={fieldId}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className={fieldBase}
          {...(rest as React.InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      {error ? (
        <p id={errorId} role="alert" className="text-small text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-small text-t3">
          {hint}
        </p>
      ) : null}
    </div>
  );
}