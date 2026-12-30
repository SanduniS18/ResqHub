import React from 'react';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
  showCount?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = '', hasError, showCount, maxLength, value, ...props }, ref) => {
    const borderClass = hasError
      ? 'border-[#DC4545] focus:border-[#DC4545] focus:ring-[#DC4545]/15'
      : 'border-[#E2E9E4] focus:border-[#176B52] focus:ring-[#176B52]/15';

    const currentLength = typeof value === 'string' ? value.length : 0;

    return (
      <div className="w-full">
        <textarea
          ref={ref}
          value={value}
          maxLength={maxLength}
          className={`min-h-[112px] w-full rounded-xl border bg-white px-3.5 py-3 text-sm text-[#26352E] placeholder:text-[#8E9B94] transition-all duration-150 focus:outline-none focus:ring-4 disabled:bg-[#F3F6F4] disabled:text-[#6B7770] ${borderClass} ${className}`}
          aria-invalid={hasError || undefined}
          {...props}
        />
        {showCount && maxLength && (
          <div className="mt-1 flex justify-end text-xs text-[#6B7770]">
            {currentLength} / {maxLength}
          </div>
        )}
      </div>
    );
  },
);

Textarea.displayName = 'Textarea';
