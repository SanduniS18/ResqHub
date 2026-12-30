export type AnimalSpecies = 'Dog' | 'Cat' | 'Bird' | 'Rabbit' | 'Other';

export type AnimalCareStatus =
  | 'Under Treatment'
  | 'Recovering'
  | 'Ready for Adoption'
  | 'Available for Adoption'
  | 'Adoption Pending'
  | 'Adopted';

export interface Animal {
  id: string;
  name: string;
  species: AnimalSpecies;
  breed?: string;
  age?: string;
  gender: 'Male' | 'Female' | 'Unknown';
  size: 'Small' | 'Medium' | 'Large';
  district: string;
  description: string;
  temperament: string[];
  careStatus: AnimalCareStatus;
  isPublicListing: boolean;
  vaccinated: boolean;
  sterilized: boolean;
  imageUrl: string;
  organizationId: string;
  organizationName: string;
  organizationVerified: boolean;
  rescueCaseRef?: string;
  admittedAt: string;
}
