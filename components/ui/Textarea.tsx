import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      error,
      helperText,
      fullWidth = false,
      id,
      rows = 4,
      ...props
    },
    ref
  ) => {
    const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;
    const hasError = !!error;

    const textareaClasses = cn(
      'flex min-h-[100px] w-full rounded-xl border bg-background/50 backdrop-blur-sm px-4 py-3 text-sm transition-all duration-200',
      'placeholder:text-muted-foreground/60 placeholder:font-normal',
      'focus-visible:outline-none',
      'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-muted/50',
      'hover:border-gray-400 dark:hover:border-gray-600 resize-y',
      {
        'border-red-500 focus-visible:border-red-500 focus-visible:shadow-[0_0_0_3px_rgba(239,68,68,0.2)] dark:border-red-500 dark:focus-visible:border-red-400 dark:focus-visible:shadow-[0_0_0_3px_rgba(239,68,68,0.3)]': hasError,
        'border-gray-300 dark:border-gray-700 focus-visible:border-indigo-500 focus-visible:shadow-[0_0_0_3px_rgba(99,102,241,0.2)] dark:focus-visible:border-indigo-400 dark:focus-visible:shadow-[0_0_0_3px_rgba(99,102,241,0.3)]': !hasError,
        'w-full': fullWidth,
      },
      className
    );

    return (
      <div className={cn('space-y-1.5', fullWidth && 'w-full')}>
        {label && (
          <label
            htmlFor={textareaId}
            className={cn(
              'text-sm font-semibold leading-tight peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-1.5 block',
              hasError ? 'text-red-600 dark:text-red-400' : 'text-foreground'
            )}
          >
            {label}
            {props.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}

        <textarea
          id={textareaId}
          rows={rows}
          className={textareaClasses}
          ref={ref}
          {...props}
        />

        {error && (
          <p className="text-sm text-red-600 dark:text-red-400 flex items-center gap-1.5 mt-1.5 font-medium animate-in fade-in-0 slide-in-from-top-1">
            <svg
              className="h-4 w-4 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{error}</span>
          </p>
        )}

        {!error && helperText && (
          <p className="text-sm text-muted-foreground/80 mt-1.5 leading-relaxed">{helperText}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export default Textarea;

