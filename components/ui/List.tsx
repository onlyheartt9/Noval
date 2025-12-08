import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ListItemProps extends React.LiHTMLAttributes<HTMLLIElement> {
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  active?: boolean;
  clickable?: boolean;
}

const ListItem = React.forwardRef<HTMLLIElement, ListItemProps>(
  ({ className, leftIcon, rightIcon, active = false, clickable = false, children, ...props }, ref) => {
    return (
      <li
        ref={ref}
        className={cn(
          'flex items-center gap-3 px-4 py-3.5 text-sm transition-all duration-200 rounded-lg',
          {
            'bg-gradient-to-r from-primary/10 to-primary/5 text-primary dark:from-primary/20 dark:to-primary/10 font-medium shadow-sm': active,
            'cursor-pointer hover:bg-gradient-to-r hover:from-gray-100 hover:to-gray-50 hover:text-foreground dark:hover:from-gray-800 dark:hover:to-gray-700 active:scale-[0.98]': clickable && !active,
            'cursor-default': !clickable,
          },
          className
        )}
        {...props}
      >
        {leftIcon && <span className="flex-shrink-0 text-muted-foreground/70 flex items-center justify-center w-5 h-5">{leftIcon}</span>}
        <span className="flex-1 font-medium">{children}</span>
        {rightIcon && <span className="flex-shrink-0 text-muted-foreground/70 flex items-center justify-center w-5 h-5 transition-transform group-hover:translate-x-1">{rightIcon}</span>}
      </li>
    );
  }
);

ListItem.displayName = 'ListItem';

export interface ListProps extends React.HTMLAttributes<HTMLUListElement> {
  variant?: 'default' | 'bordered' | 'divided';
  size?: 'sm' | 'md' | 'lg';
}

const List = React.forwardRef<HTMLUListElement, ListProps>(
  ({ className, variant = 'default', size = 'md', children, ...props }, ref) => {
    const variants = {
      default: 'space-y-1',
      bordered: 'border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm bg-card/50 backdrop-blur-sm',
      divided: 'divide-y divide-gray-200 dark:divide-gray-800',
    };

    const sizes = {
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-lg',
    };

    return (
      <ul
        ref={ref}
        className={cn(
          'list-none',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </ul>
    );
  }
);

List.displayName = 'List';

// 导出组合组件
export { ListItem };

export default List;

