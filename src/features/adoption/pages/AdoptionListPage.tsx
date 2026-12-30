import React, { useMemo, useState } from 'react';
import { PageHeader } from '../../../components/common/PageHeader';
import { EmptyState } from '../../../components/common/EmptyState';
import { Badge } from '../../../components/ui/Badge';
import { AnimalCard } from '../components/AnimalCard';
import { AnimalFilters } from '../components/AnimalFilters';
import { adoptionService } from '../adoptionService';

export const AdoptionListPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [species, setSpecies] = useState('ALL');
  const [district, setDistrict] = useState('ALL');

  // BR-12: Strictly lists only animals marked Available for Adoption
  const animals = adoptionService.getPublicAnimals();

  const filtered = useMemo(() => {
    return animals.filter((a) => {
      const q = search.toLowerCase().trim();
      const matchQuery =
        !q ||
        a.name.toLowerCase().includes(q) ||
        (a.breed || '').toLowerCase().includes(q) ||
        a.organizationName.toLowerCase().includes(q);
      const matchSpecies = species === 'ALL' || a.species === species;
      const matchDistrict = district === 'ALL' || a.district === district;
      return matchQuery && matchSpecies && matchDistrict;
    });
  }, [animals, search, species, district]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Adopt an Animal"
        subtitle="Browse healthy, rescued animals currently marked Available for Adoption by verified organizations."
        badge={<Badge variant="green">{animals.length} Available</Badge>}
      />

      <AnimalFilters
        search={search}
        species={species}
        district={district}
        onSearchChange={setSearch}
        onSpeciesChange={setSpecies}
        onDistrictChange={setDistrict}
      />

      {filtered.length === 0 ? (
        <EmptyState
          title="No animals match your filters"
          description="Try selecting a different species or district to discover available companions."
          actionLabel="Clear Filters"
          onAction={() => {
            setSearch('');
            setSpecies('ALL');
            setDistrict('ALL');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </div>
      )}
    </div>
  );
};
