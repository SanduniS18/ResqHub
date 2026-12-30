import React from 'react';
import { MapPin, ShieldCheck, Trash2 } from 'lucide-react';
import { Button } from '../ui/Button';

export interface LocationPickerProps {
  district: string;
  town: string;
  markerSelected: boolean;
  onSelectLocation: () => void;
  onClearLocation: () => void;
}

export const LocationPicker: React.FC<LocationPickerProps> = ({
  district,
  town,
  markerSelected,
  onSelectLocation,
  onClearLocation,
}) => {
  const areaLabel = [town, district].filter(Boolean).join(', ') || 'Sri Lanka';

  return (
    <div className="space-y-2.5">
      <div className="relative overflow-hidden rounded-2xl border border-[#E2E9E4] bg-[#ECF3EE]">
        {/* Clean stylized regional map preview — intentionally avoids claiming real-time GPS turn-by-turn navigation */}
        <svg
          viewBox="0 0 640 210"
          className="h-44 w-full object-cover"
          aria-label="Interactive location preview map"
        >
          <rect width="640" height="210" fill="#EBF3EE" />
          <path d="M0 45 Q180 60 320 38 T640 55" stroke="#D5E4DA" strokeWidth="14" fill="none" />
          <path d="M0 140 Q210 115 410 155 T640 130" stroke="#D5E4DA" strokeWidth="10" fill="none" />
          <path d="M120 0 Q145 100 105 210" stroke="#FFFFFF" strokeWidth="8" fill="none" />
          <path d="M310 0 Q290 95 350 210" stroke="#FFFFFF" strokeWidth="10" fill="none" />
          <path d="M510 0 Q495 110 545 210" stroke="#FFFFFF" strokeWidth="7" fill="none" />
          <path d="M0 95 Q240 82 420 105 T640 92" stroke="#FFFFFF" strokeWidth="9" fill="none" />
          <circle cx="210" cy="68" r="22" fill="#D2E8DB" opacity="0.7" />
          <circle cx="430" cy="148" r="28" fill="#D2E8DB" opacity="0.65" />
          <circle cx="560" cy="52" r="18" fill="#D2E8DB" opacity="0.6" />
          <text x="16" y="196" fill="#6B7770" fontSize="11" fontFamily="Inter, sans-serif">
            Approximate rescue area preview (GPS coordinates optional)
          </text>
        </svg>

        <div
          className={`pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center transition-transform duration-200 ${
            markerSelected ? 'scale-105' : 'opacity-70'
          }`}
        >
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-full shadow-md ${
              markerSelected ? 'bg-[#176B52] text-white' : 'bg-white text-[#176B52] border border-[#176B52]/30'
            }`}
          >
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="mt-1.5 rounded-full bg-white/95 px-3 py-0.5 text-xs font-medium text-[#26352E] shadow-sm border border-[#E2E9E4]">
            {markerSelected ? `Pin set: ${areaLabel}` : 'Optional map marker'}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant={markerSelected ? 'secondary' : 'outline'}
            size="sm"
            leftIcon={<MapPin className="h-3.5 w-3.5" />}
            onClick={onSelectLocation}
          >
            {markerSelected ? 'Location Marker Set' : 'Select Location'}
          </Button>
          {markerSelected && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              leftIcon={<Trash2 className="h-3.5 w-3.5" />}
              onClick={onClearLocation}
              className="text-[#6B7770]"
            >
              Clear Location
            </Button>
          )}
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs text-[#6B7770]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#238B68]" aria-hidden="true" />
          Used strictly to coordinate animal rescue
        </span>
      </div>
    </div>
  );
};
