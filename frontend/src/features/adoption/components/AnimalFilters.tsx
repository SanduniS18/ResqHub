import React from 'react';
import { Search } from 'lucide-react';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import { ANIMAL_SPECIES_OPTIONS, SRI_LANKA_DISTRICTS } from '../../../utils/constants';

export interface AnimalFiltersProps {
  search: string;
  species: string;
  district: string;
  onSearchChange: (val: string) => void;
  onSpeciesChange: (val: string) => void;
  onDistrictChange: (val: string) => void;
}

export const AnimalFilters: React.FC<AnimalFiltersProps> = ({
  search,
  species,
  district,
  onSearchChange,
  onSpeciesChange,
  onDistrictChange,
}) => {
  return (
    <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[#E2E9E4] bg-white p-4 sm:grid-cols-12">
      <div className="sm:col-span-6">
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name, breed, or organization..."
          leftIcon={<Search className="h-4 w-4" />}
        />
      </div>
      <div className="sm:col-span-3">
        <Select
          value={species}
          onChange={(e) => onSpeciesChange(e.target.value)}
          options={[
            { label: 'All Species', value: 'ALL' },
            ...ANIMAL_SPECIES_OPTIONS.map((s) => ({ label: s, value: s })),
          ]}
        />
      </div>
      <div className="sm:col-span-3">
        <Select
          value={district}
          onChange={(e) => onDistrictChange(e.target.value)}
          options={[
            { label: 'All Districts', value: 'ALL' },
            ...SRI_LANKA_DISTRICTS.map((d) => ({ label: d, value: d })),
          ]}
        />
      </div>
    </div>
  );
};
