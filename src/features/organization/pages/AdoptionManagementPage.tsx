import React, { useState } from 'react';
import { PageHeader } from '../../../components/common/PageHeader';
import { AnimalManagementCard } from '../components/AnimalManagementCard';
import { adoptionService } from '../../adoption/adoptionService';
import type { Animal } from '../../../types/animal.types';

export const AdoptionManagementPage: React.FC = () => {
  const [animals, setAnimals] = useState<Animal[]>(() => adoptionService.getAllAnimals());

  const toggleListing = (animal: Animal) => {
    const nextPublic = !animal.isPublicListing;
    adoptionService.updateAnimal(animal.id, {
      isPublicListing: nextPublic,
      careStatus: nextPublic ? 'Available for Adoption' : 'Recovering',
    });
    setAnimals(adoptionService.getAllAnimals());
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Adoption Listings"
        subtitle="Only animals marked Available for Adoption are shown publicly on the adoption portal."
      />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {animals.map((animal) => (
          <AnimalManagementCard
            key={animal.id}
            animal={animal}
            onToggleListing={toggleListing}
          />
        ))}
      </div>
    </div>
  );
};
