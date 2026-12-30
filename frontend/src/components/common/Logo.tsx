import React from 'react';
import { Link } from 'react-router-dom';

export interface LogoProps {
  variant?: 'default' | 'light' | 'compact';
  to?: string;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'default', to = '/', className = '' }) => {
  const isLight = variant === 'light';
  const showText = variant !== 'compact';

  const content = (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-sm ${
          isLight ? 'bg-white text-[#176B52]' : 'bg-[#176B52] text-white'
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M12 13c-2.6 0-4.7 1.6-4.7 3.6 0 1.3 1 2.3 2.4 2.3.8 0 1.6-.4 2.3-.4s1.5.4 2.3.4c1.4 0 2.4-1 2.4-2.3 0-2-2.1-3.6-4.7-3.6Z" />
          <circle cx="7.4" cy="9.5" r="1.6" />
          <circle cx="10.4" cy="6.6" r="1.6" />
          <circle cx="13.6" cy="6.6" r="1.6" />
          <circle cx="16.6" cy="9.5" r="1.6" />
        </svg>
      </span>
      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={`text-lg font-bold tracking-tight ${
              isLight ? 'text-white' : 'text-[#176B52]'
            }`}
          >
            ResQ<span className={isLight ? 'text-[#E9F5EF]' : 'text-[#26352E]'}>Hub</span>
          </span>
          <span
            className={`mt-0.5 text-[10px] font-medium tracking-wider uppercase ${
              isLight ? 'text-[#CBE8DA]' : 'text-[#6B7770]'
            }`}
          >
            Animal Welfare
          </span>
        </span>
      )}
    </span>
  );

  if (!to) return content;
  return (
    <Link to={to} className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#176B52] rounded-xl">
      {content}
    </Link>
  );
};
