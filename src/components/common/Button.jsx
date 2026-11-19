import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import { focusRing } from '../../utils/styles';
import { Spinner } from './Spinner';

const VARIANTS = {
  primary:
    'bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 active:bg-indigo-800 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:text-slate-950',
  secondary:
    'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800',
  ghost: 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
  danger:
    'bg-red-600 text-white shadow-sm hover:bg-red-700 active:bg-red-800 dark:bg-red-500 dark:hover:bg-red-400 dark:text-slate-950',
};

const SIZES = {
  sm: 'h-8 gap-1.5 px-3 text-sm',
  md: 'h-10 gap-2 px-4 text-sm',
  lg: 'h-12 gap-2 px-6 text-base',
  icon: 'h-10 w-10',
};

const buttonClasses = ({ variant = 'primary', size = 'md', className } = {}) =>
  cn(
    'inline-flex items-center justify-center rounded-xl font-medium transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50',
    focusRing,
    VARIANTS[variant],
    SIZES[size],
    className,
  );

/**
 * Polymorphic button: pass `as={Link}` (plus `to`) to render a router link with button styling.
 */
export const Button = forwardRef(
  (
    {
      as: Component = 'button',
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      className,
      children,
      disabled,
      type,
      ...rest
    },
    ref,
  ) => {
    const isButton = Component === 'button';
    return (
      <Component
        ref={ref}
        className={buttonClasses({ variant, size, className })}
        {...(isButton ? { type: type ?? 'button', disabled: disabled || isLoading } : {})}
        aria-busy={isLoading || undefined}
        {...rest}
      >
        {isLoading ? (
          <Spinner size="sm" />
        ) : (
          LeftIcon && <LeftIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
        {children}
        {RightIcon && !isLoading && <RightIcon className="h-4 w-4 shrink-0" aria-hidden="true" />}
      </Component>
    );
  },
);

Button.displayName = 'Button';
