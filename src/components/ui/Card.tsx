import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
}

const paddingMap = {
  none: '',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
};

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  padding = 'md',
  hover = false,
  ...props
}) => {
  return (
    <div
      className={`rounded-2xl border border-[#E2E9E4] bg-white shadow-[0_1px_3px_rgba(23,107,82,0.04)] ${hover ? 'transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5DCD0] hover:shadow-[0_8px_24px_rgba(23,107,82,0.08)]' : ''} ${paddingMap[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
