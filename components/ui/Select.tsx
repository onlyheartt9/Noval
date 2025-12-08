'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  label?: string;
  error?: string;
  helperText?: string;
  options: SelectOption[];
  placeholder?: string;
  fullWidth?: boolean;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      className,
      label,
      error,
      helperText,
      options,
      placeholder = '请选择...',
      fullWidth = false,
      id,
      ...props
    },
    ref
  ) => {
    const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;
    const hasError = !!error;

    const selectClasses = cn(
      'flex h-11 w-full rounded-xl border bg-background/50 backdrop-blur-sm px-4 py-2.5 text-sm transition-all duration-200',
      'focus-visible:outline-none',
      'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-muted/50',
      'hover:border-gray-400 dark:hover:border-gray-600 cursor-pointer',
      'appearance-none bg-[url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23999\' stroke-width=\'2.5\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'%3e%3c/polyline%3e%3c/svg%3e")] bg-[length:1.2em_1.2em] bg-[right_1rem_center] bg-no-repeat dark:bg-[url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23aaa\' stroke-width=\'2.5\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'%3e%3c/polyline%3e%3c/svg%3e")]',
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
            htmlFor={selectId}
            className={cn(
              'text-sm font-semibold leading-tight peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-1.5 block',
              hasError ? 'text-red-600 dark:text-red-400' : 'text-foreground'
            )}
          >
            {label}
            {props.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}

        <select
          id={selectId}
          className={selectClasses}
          ref={ref}
          {...props}
        >
          {placeholder && (
            <option value="" disabled hidden>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>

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

Select.displayName = 'Select';

export default Select;

