import React from 'react';

export type BadgeVariant = 'neutral' | 'green' | 'blue' | 'amber' | 'red';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  dot?: boolean;
  className?: string;
}

const badgeStyles: Record<BadgeVariant, { container: string; dot: string }> = {
  neutral: {
    container: 'bg-[#EEF2F0] text-[#4E5C55] border-[#DCE4DF]',
    dot: 'bg-[#6B7770]',
  },
  green: {
    container: 'bg-[#E9F5EF] text-[#176B52] border-[#C5E6D6]',
    dot: 'bg-[#238B68]',
  },
  blue: {
    container: 'bg-[#EAF2FB] text-[#1F5F99] border-[#CBE0F6]',
    dot: 'bg-[#2B78BF]',
  },
  amber: {
    container: 'bg-[#FDF5E6] text-[#9A6810] border-[#F3DFB4]',
    dot: 'bg-[#D99A27]',
  },
  red: {
    container: 'bg-[#FCEEEE] text-[#B53131] border-[#F5CECE]',
    dot: 'bg-[#DC4545]',
  },
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  dot = false,
  className = '',
}) => {
  const style = badgeStyles[variant];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${style.container} ${className}`}
    >
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />}
      {children}
    </span>
  );
};

export function getRescueStatusBadgeVariant(status: string): BadgeVariant {
  switch (status) {
    case 'Assigned':
      return 'blue';
    case 'Under Treatment':
      return 'amber';
    case 'Recovered':
    case 'Available for Adoption':
      return 'green';
    case 'Reported':
    case 'Adopted / Closed':
    default:
      return 'neutral';
  }
}

export function getApplicationStatusBadgeVariant(status: string): BadgeVariant {
  switch (status) {
    case 'Approved':
      return 'green';
    case 'Rejected':
      return 'red';
    case 'Under Review':
      return 'blue';
    case 'Pending Review':
    default:
      return 'amber';
  }
}

export function getPaymentStatusBadgeVariant(status: string): BadgeVariant {
  switch (status) {
    case 'SUCCESS':
      return 'green';
    case 'PENDING':
      return 'amber';
    case 'FAILED':
    case 'CANCELLED':
      return 'red';
    default:
      return 'neutral';
  }
}
