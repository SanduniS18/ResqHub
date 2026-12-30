import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
  isValid?: boolean;
  leftIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', hasError, isValid, leftIcon, rightElement, ...props }, ref) => {
    const borderClass = hasError
      ? 'border-[#DC4545] focus:border-[#DC4545] focus:ring-[#DC4545]/15'
      : isValid
        ? 'border-[#238B68] focus:border-[#176B52] focus:ring-[#238B68]/15'
        : 'border-[#E2E9E4] focus:border-[#176B52] focus:ring-[#176B52]/15';

    return (
      <div className="relative w-full">
        {leftIcon && (
          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#6B7770]">
            {leftIcon}
          </span>
        )}
        <input
          ref={ref}
          className={`h-11 w-full rounded-xl border bg-white text-sm text-[#26352E] placeholder:text-[#8E9B94] transition-all duration-150 focus:outline-none focus:ring-4 disabled:bg-[#F3F6F4] disabled:text-[#6B7770] ${borderClass} ${leftIcon ? 'pl-10' : 'pl-3.5'} ${rightElement ? 'pr-11' : 'pr-3.5'} ${className}`}
          aria-invalid={hasError || undefined}
          {...props}
        />
        {rightElement && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3">{rightElement}</div>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';
