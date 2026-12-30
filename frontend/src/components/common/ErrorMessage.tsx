import React from 'react';
import { AlertCircle } from 'lucide-react';
import { Button } from '../ui/Button';

export interface ErrorMessageProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  compact?: boolean;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  title = 'Unable to load content',
  message,
  onRetry,
  compact = false,
}) => {
  if (compact) {
    return (
      <div
        role="alert"
        className="flex items-start gap-2.5 rounded-xl border border-[#F5CECE] bg-[#FCEEEE] px-3.5 py-2.5 text-sm text-[#B53131]"
      >
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{message}</span>
      </div>
    );
  }

  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-2xl border border-[#F5CECE] bg-[#FCEEEE]/60 px-6 py-10 text-center"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FCEEEE] text-[#DC4545]">
        <AlertCircle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-[#26352E]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-[#6B7770]">{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} className="mt-5">
          Try Again
        </Button>
      )}
    </div>
  );
};
