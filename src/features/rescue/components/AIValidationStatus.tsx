import React from 'react';
import { AlertTriangle, CheckCircle2, Loader2, ShieldAlert, ScanSearch } from 'lucide-react';
import type { AIValidationResult } from '../../../types/rescue.types';

export interface AIValidationStatusProps {
  result: AIValidationResult;
}

export const AIValidationStatus: React.FC<AIValidationStatusProps> = ({ result }) => {
  if (result.state === 'IDLE') return null;

  if (result.state === 'PROCESSING') {
    return (
      <div className="flex items-start gap-3.5 rounded-2xl border border-[#C5E6D6] bg-[#E9F5EF]/70 p-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#176B52] shadow-sm">
          <Loader2 className="h-5 w-5 animate-spin" />
        </span>
        <div>
          <h4 className="text-sm font-semibold text-[#176B52]">Checking Your Image</h4>
          <p className="mt-0.5 text-xs leading-relaxed text-[#495750]">
            Our system is checking whether the uploaded image contains an animal.
          </p>
        </div>
      </div>
    );
  }

  if (result.state === 'ANIMAL_DETECTED' || result.state === 'REVIEW_COMPLETED') {
    return (
      <div className="flex items-start gap-3.5 rounded-2xl border border-[#C5E6D6] bg-[#E9F5EF] p-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#238B68] text-white">
          <CheckCircle2 className="h-5 w-5" />
        </span>
        <div className="flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-semibold text-[#176B52]">
              {result.label || 'Animal Detected'}
            </h4>
            {typeof result.confidence === 'number' && (
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#176B52]">
                Confidence: {Math.round(result.confidence * 100)}%
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs leading-relaxed text-[#26352E]">{result.message}</p>
          <p className="mt-1.5 flex items-center gap-1 text-[11px] text-[#6B7770]">
            <ScanSearch className="h-3.5 w-3.5" />
            AI validation checks animal presence only (no veterinary diagnosis).
          </p>
        </div>
      </div>
    );
  }

  if (result.state === 'LOW_CONFIDENCE') {
    return (
      <div className="flex items-start gap-3.5 rounded-2xl border border-[#F3DFB4] bg-[#FDF5E6] p-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D99A27] text-white">
          <AlertTriangle className="h-5 w-5" />
        </span>
        <div className="flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-semibold text-[#9A6810]">Additional Review Required</h4>
            {typeof result.confidence === 'number' && (
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#9A6810]">
                Confidence: {Math.round(result.confidence * 100)}%
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs leading-relaxed text-[#7A530D]">{result.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      role="alert"
      className="flex items-start gap-3.5 rounded-2xl border border-[#F5CECE] bg-[#FCEEEE] p-4"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DC4545] text-white">
        <ShieldAlert className="h-5 w-5" />
      </span>
      <div>
        <h4 className="text-sm font-semibold text-[#B53131]">No Animal Detected</h4>
        <p className="mt-0.5 text-xs leading-relaxed text-[#8E2424]">{result.message}</p>
      </div>
    </div>
  );
};
