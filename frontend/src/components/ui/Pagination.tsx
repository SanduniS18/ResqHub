import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems?: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  totalItems,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-[#E2E9E4] px-4 py-3 sm:flex-row">
      <p className="text-xs text-[#6B7770]">
        Page <span className="font-semibold text-[#26352E]">{currentPage}</span> of{' '}
        <span className="font-semibold text-[#26352E]">{totalPages}</span>
        {typeof totalItems === 'number' ? ` (${totalItems} items)` : ''}
      </p>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E9E4] bg-white text-[#26352E] transition-colors hover:bg-[#E9F5EF] hover:text-[#176B52] disabled:opacity-40"
          aria-label="Previous page"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        {pages.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            className={`inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-xs font-medium transition-colors ${
              page === currentPage
                ? 'bg-[#176B52] text-white'
                : 'border border-[#E2E9E4] bg-white text-[#26352E] hover:bg-[#E9F5EF] hover:text-[#176B52]'
            }`}
          >
            {page}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E9E4] bg-white text-[#26352E] transition-colors hover:bg-[#E9F5EF] hover:text-[#176B52] disabled:opacity-40"
          aria-label="Next page"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
