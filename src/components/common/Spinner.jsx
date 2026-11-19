import { cn } from '../../utils/cn';

const SIZES = { sm: 'h-4 w-4 border-2', md: 'h-6 w-6 border-2', lg: 'h-10 w-10 border-[3px]' };

export const Spinner = ({ size = 'md', label, className }) => (
  <span role={label ? 'status' : undefined} className="inline-flex items-center gap-2">
    <span
      aria-hidden="true"
      className={cn(
        'inline-block animate-spin rounded-full border-current border-r-transparent',
        SIZES[size],
        className,
      )}
    />
    {label && <span className="sr-only">{label}</span>}
  </span>
);
