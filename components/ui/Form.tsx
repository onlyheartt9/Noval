import * as React from 'react';
import { cn } from '@/lib/utils';

export interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  fullWidth?: boolean;
  spacing?: 'sm' | 'md' | 'lg';
}

const Form = React.forwardRef<HTMLFormElement, FormProps>(
  ({ className, fullWidth = false, spacing = 'md', children, ...props }, ref) => {
    const spacingClasses = {
      sm: 'space-y-3',
      md: 'space-y-4',
      lg: 'space-y-6',
    };

    return (
      <form
        ref={ref}
        className={cn(
          spacingClasses[spacing],
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {children}
      </form>
    );
  }
);

Form.displayName = 'Form';

export interface FormGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  fullWidth?: boolean;
  inline?: boolean;
}

const FormGroup = React.forwardRef<HTMLDivElement, FormGroupProps>(
  ({ className, fullWidth = false, inline = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          inline ? 'flex items-center gap-4' : 'space-y-2',
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

FormGroup.displayName = 'FormGroup';

export interface FormLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  error?: boolean;
}

const FormLabel = React.forwardRef<HTMLLabelElement, FormLabelProps>(
  ({ className, required = false, error = false, children, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={cn(
          'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
          error ? 'text-red-600 dark:text-red-400' : 'text-foreground',
          className
        )}
        {...props}
      >
        {children}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
    );
  }
);

FormLabel.displayName = 'FormLabel';

export interface FormErrorProps extends React.HTMLAttributes<HTMLParagraphElement> {}

const FormError = React.forwardRef<HTMLParagraphElement, FormErrorProps>(
  ({ className, children, ...props }, ref) => {
    if (!children) return null;

    return (
      <p
        ref={ref}
        className={cn(
          'text-sm text-red-600 dark:text-red-400 flex items-center gap-1',
          className
        )}
        {...props}
      >
        <svg
          className="h-4 w-4"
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
        {children}
      </p>
    );
  }
);

FormError.displayName = 'FormError';

export interface FormHelperTextProps extends React.HTMLAttributes<HTMLParagraphElement> {}

const FormHelperText = React.forwardRef<HTMLParagraphElement, FormHelperTextProps>(
  ({ className, children, ...props }, ref) => {
    if (!children) return null;

    return (
      <p
        ref={ref}
        className={cn('text-sm text-muted-foreground', className)}
        {...props}
      >
        {children}
      </p>
    );
  }
);

FormHelperText.displayName = 'FormHelperText';

export interface FormSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
}

const FormSection = React.forwardRef<HTMLDivElement, FormSectionProps>(
  ({ className, title, description, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn('space-y-6', className)}
        {...props}
      >
        {(title || description) && (
          <div className="space-y-2 border-b border-gray-200 dark:border-gray-800 pb-4">
            {title && (
              <h3 className="text-xl font-bold text-foreground">{title}</h3>
            )}
            {description && (
              <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
            )}
          </div>
        )}
        <div className="space-y-5">{children}</div>
      </div>
    );
  }
);

FormSection.displayName = 'FormSection';

// 导出所有子组件
export { FormGroup, FormLabel, FormError, FormHelperText, FormSection };

export default Form;

