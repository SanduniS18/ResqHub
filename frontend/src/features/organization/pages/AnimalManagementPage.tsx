import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Button } from '../../../components/ui/Button';
import { Modal } from '../../../components/ui/Modal';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import { Textarea } from '../../../components/ui/Textarea';
import { FormField } from '../../../components/forms/FormField';
import { AnimalManagementCard } from '../components/AnimalManagementCard';
import { adoptionService } from '../../adoption/adoptionService';
import { ANIMAL_SPECIES_OPTIONS, SRI_LANKA_DISTRICTS } from '../../../utils/constants';
import type { Animal, AnimalCareStatus, AnimalSpecies } from '../../../types/animal.types';

export const AnimalManagementPage: React.FC = () => {
  const [animals, setAnimals] = useState<Animal[]>(() => adoptionService.getAllAnimals());
  const [addOpen, setAddOpen] = useState(false);

  const [name, setName] = useState('');
  const [species, setSpecies] = useState<AnimalSpecies>('Dog');
  const [age, setAge] = useState('');
  const [district, setDistrict] = useState('Gampaha');
  const [careStatus, setCareStatus] = useState<AnimalCareStatus>('Recovering');
  const [description, setDescription] = useState('');

  const handleAdd = () => {
    if (!name.trim() || !description.trim()) return;
    adoptionService.addAnimal({
      name: name.trim(),
      species,
      age: age.trim() || 'Unknown',
      gender: 'Unknown',
      size: 'Medium',
      district,
      description: description.trim(),
      temperament: ['Gentle', 'Rescued'],
      careStatus,
      isPublicListing: careStatus === 'Available for Adoption',
      vaccinated: true,
      sterilized: false,
      imageUrl: '/images/animal-placeholder.png',
      organizationId: 'org-001',
      organizationName: 'Human Society – UOK',
      organizationVerified: true,
    });
    setAnimals(adoptionService.getAllAnimals());
    setAddOpen(false);
    setName('');
    setAge('');
    setDescription('');
  };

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
        title="Animal Management"
        subtitle="Manage animals under your organization's care and control public adoption visibility (BR-12)."
        actions={
          <Button leftIcon={<Plus className="h-4 w-4" />} onClick={() => setAddOpen(true)}>
            Add Animal
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {animals.map((a) => (
          <AnimalManagementCard key={a.id} animal={a} onToggleListing={toggleListing} />
        ))}
      </div>

      <Modal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add Animal Record"
        footer={
          <>
            <Button variant="outline" onClick={() => setAddOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAdd}>Save Animal</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Animal Name" required>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Toby" />
            </FormField>
            <FormField label="Species" required>
              <Select
                value={species}
                onChange={(e) => setSpecies(e.target.value as AnimalSpecies)}
                options={ANIMAL_SPECIES_OPTIONS.map((s) => ({ label: s, value: s }))}
              />
            </FormField>
            <FormField label="Estimated Age">
              <Input value={age} onChange={(e) => setAge(e.target.value)} placeholder="e.g., 1 year" />
            </FormField>
            <FormField label="District">
              <Select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                options={SRI_LANKA_DISTRICTS.map((d) => ({ label: d, value: d }))}
              />
            </FormField>
          </div>
          <FormField label="Current Care Status">
            <Select
              value={careStatus}
              onChange={(e) => setCareStatus(e.target.value as AnimalCareStatus)}
              options={[
                { label: 'Under Treatment', value: 'Under Treatment' },
                { label: 'Recovering', value: 'Recovering' },
                { label: 'Available for Adoption', value: 'Available for Adoption' },
              ]}
            />
          </FormField>
          <FormField label="Profile Description" required>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Temperament, rescue story, care needs..."
            />
          </FormField>
        </div>
      </Modal>
    </div>
  );
};
