import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = 'text',
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      fullWidth = false,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const hasError = !!error;

    const inputClasses = cn(
      'flex h-11 w-full rounded-xl border bg-background/50 backdrop-blur-sm px-4 py-2.5 text-sm transition-all duration-200',
      'file:border-0 file:bg-transparent file:text-sm file:font-medium',
      'placeholder:text-muted-foreground/60 placeholder:font-normal',
      'focus-visible:outline-none',
      'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-muted/50',
      'hover:border-gray-400 dark:hover:border-gray-600',
      {
        'pl-11': leftIcon,
        'pr-11': rightIcon,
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
            htmlFor={inputId}
            className={cn(
              'text-sm font-semibold leading-tight peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-1.5 block',
              hasError ? 'text-red-600 dark:text-red-400' : 'text-foreground'
            )}
          >
            {label}
            {props.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/70 pointer-events-none">
              <div className="flex items-center justify-center w-5 h-5">
                {leftIcon}
              </div>
            </div>
          )}
          
          <input
            type={type}
            id={inputId}
            className={inputClasses}
            ref={ref}
            {...props}
          />
          
          {rightIcon && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground/70 pointer-events-none">
              <div className="flex items-center justify-center w-5 h-5">
                {rightIcon}
              </div>
            </div>
          )}
        </div>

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

Input.displayName = 'Input';

export default Input;

