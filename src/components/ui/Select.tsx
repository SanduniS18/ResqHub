import React from 'react';
import { ChevronDown } from 'lucide-react';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options?: SelectOption[];
  placeholder?: string;
  hasError?: boolean;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className = '', options, placeholder, hasError, children, ...props }, ref) => {
    const borderClass = hasError
      ? 'border-[#DC4545] focus:border-[#DC4545] focus:ring-[#DC4545]/15'
      : 'border-[#E2E9E4] focus:border-[#176B52] focus:ring-[#176B52]/15';

    return (
      <div className="relative w-full">
        <select
          ref={ref}
          className={`h-11 w-full appearance-none rounded-xl border bg-white pl-3.5 pr-10 text-sm text-[#26352E] transition-all duration-150 focus:outline-none focus:ring-4 disabled:bg-[#F3F6F4] disabled:text-[#6B7770] ${borderClass} ${className}`}
          aria-invalid={hasError || undefined}
          {...props}
        >
          {placeholder && (
            <option value="" disabled={props.required}>
              {placeholder}
            </option>
          )}
          {options
            ? options.map((opt) => (
                <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                  {opt.label}
                </option>
              ))
            : children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7770]"
          aria-hidden="true"
        />
      </div>
    );
  },
);

Select.displayName = 'Select';
