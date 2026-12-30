import React from 'react';
import { Check } from 'lucide-react';
import { RESCUE_STATUS_FLOW } from '../../../utils/constants';
import type { RescueStatus, RescueStatusEntry } from '../../../types/rescue.types';
import { formatDateTime } from '../../../utils/formatDate';

export interface RescueStatusTimelineProps {
  currentStatus: RescueStatus;
  history: RescueStatusEntry[];
}

export const RescueStatusTimeline: React.FC<RescueStatusTimelineProps> = ({
  currentStatus,
  history,
}) => {
  const currentIndex = RESCUE_STATUS_FLOW.indexOf(currentStatus);

  return (
    <div className="space-y-6">
      {/* Horizontal/Stepper Progress */}
      <div className="overflow-x-auto pb-2">
        <ol className="flex min-w-[600px] items-start justify-between gap-2">
          {RESCUE_STATUS_FLOW.map((step, index) => {
            const isCompleted = index < currentIndex;
            const isCurrent = index === currentIndex;
            return (
              <li key={step} className="relative flex flex-1 flex-col items-center text-center">
                {index !== 0 && (
                  <span
                    className={`absolute right-1/2 top-4 h-0.5 w-full -translate-y-1/2 ${
                      index <= currentIndex ? 'bg-[#176B52]' : 'bg-[#E2E9E4]'
                    }`}
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors ${
                    isCompleted
                      ? 'border-[#176B52] bg-[#176B52] text-white'
                      : isCurrent
                        ? 'border-[#176B52] bg-[#E9F5EF] text-[#176B52] ring-4 ring-[#176B52]/15'
                        : 'border-[#DCE4DF] bg-white text-[#8E9B94]'
                  }`}
                >
                  {isCompleted ? <Check className="h-4 w-4" /> : index + 1}
                </span>
                <span
                  className={`mt-2 max-w-[96px] text-[11px] font-medium leading-tight ${
                    isCompleted || isCurrent ? 'text-[#26352E]' : 'text-[#8E9B94]'
                  }`}
                >
                  {step}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Appended Immutable History Log (BR-11) */}
      <div className="rounded-2xl border border-[#E2E9E4] bg-[#F7F9F7] p-4 sm:p-5">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6B7770]">
          Status Update History
        </h4>
        <ol className="mt-4 space-y-4">
          {history.map((entry, idx) => (
            <li key={entry.id} className="relative flex gap-3.5">
              {idx !== history.length - 1 && (
                <span
                  className="absolute left-[7px] top-5 h-full w-px bg-[#CFE0D6]"
                  aria-hidden="true"
                />
              )}
              <span className="mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[#176B52] bg-white" />
              <div className="min-w-0 flex-1 pb-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#26352E]">{entry.status}</p>
                  <span className="text-[11px] text-[#738078]">
                    {formatDateTime(entry.updatedAt)}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#495750]">{entry.note}</p>
                <p className="mt-0.5 text-[11px] text-[#738078]">Updated by: {entry.updatedBy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};
