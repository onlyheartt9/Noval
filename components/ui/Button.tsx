import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'default',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed active:scale-[0.98]';
    
    const variants = {
      default:
        'bg-gradient-to-br from-gray-900 to-gray-800 text-white shadow-md hover:shadow-lg hover:from-gray-800 hover:to-gray-700 dark:from-gray-100 dark:to-gray-50 dark:text-gray-900 dark:hover:from-gray-200 dark:hover:to-gray-100 focus:ring-gray-500/50',
      primary:
        'bg-gradient-to-br from-indigo-600 to-indigo-700 text-white shadow-md shadow-indigo-500/30 hover:shadow-lg hover:shadow-indigo-500/40 hover:from-indigo-700 hover:to-indigo-800 dark:from-indigo-500 dark:to-indigo-600 dark:hover:from-indigo-600 dark:hover:to-indigo-700 focus:ring-indigo-500/50',
      secondary:
        'bg-gradient-to-br from-gray-50 to-white text-gray-900 shadow-sm hover:shadow-md border border-gray-200 hover:border-gray-300 dark:from-gray-800 dark:to-gray-700 dark:text-gray-100 dark:border-gray-700 dark:hover:border-gray-600 dark:hover:from-gray-700 dark:hover:to-gray-800 focus:ring-gray-500/50',
      outline:
        'border-2 border-gray-300 bg-transparent text-gray-700 hover:bg-gradient-to-br hover:from-gray-50 hover:to-white hover:border-gray-400 hover:shadow-sm dark:border-gray-600 dark:text-gray-300 dark:hover:from-gray-800 dark:hover:to-gray-700 dark:hover:border-gray-500 focus:ring-gray-500/50',
      ghost:
        'bg-transparent text-gray-700 hover:bg-gradient-to-br hover:from-gray-100 hover:to-gray-50 dark:text-gray-300 dark:hover:from-gray-800 dark:hover:to-gray-700 focus:ring-gray-500/50',
      danger:
        'bg-gradient-to-br from-red-600 to-red-700 text-white shadow-md shadow-red-500/30 hover:shadow-lg hover:shadow-red-500/40 hover:from-red-700 hover:to-red-800 dark:from-red-500 dark:to-red-600 dark:hover:from-red-600 dark:hover:to-red-700 focus:ring-red-500/50',
      success:
        'bg-gradient-to-br from-green-600 to-green-700 text-white shadow-md shadow-green-500/30 hover:shadow-lg hover:shadow-green-500/40 hover:from-green-700 hover:to-green-800 dark:from-green-500 dark:to-green-600 dark:hover:from-green-600 dark:hover:to-green-700 focus:ring-green-500/50',
    };

    const sizes = {
      sm: 'px-4 py-2 text-sm rounded-lg gap-1.5 font-medium',
      md: 'px-5 py-2.5 text-base rounded-xl gap-2 font-semibold',
      lg: 'px-7 py-3.5 text-lg rounded-xl gap-2.5 font-semibold',
      icon: 'p-2.5 rounded-xl',
    };

    return (
      <button
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        ref={ref}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            {size !== 'icon' && '加载中...'}
          </>
        ) : (
          <>
            {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;

