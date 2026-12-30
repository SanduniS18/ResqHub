export type AdoptionApplicationStatus =
  | 'Pending Review'
  | 'Under Review'
  | 'Approved'
  | 'Rejected';

export interface AdoptionApplication {
  id: string;
  animalId: string;
  animalName: string;
  animalSpecies: string;
  animalImageUrl: string;
  organizationId: string;
  organizationName: string;
  applicantId: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  district: string;
  housingType: 'House with Yard' | 'House without Yard' | 'Apartment' | 'Other';
  hasOtherPets: boolean;
  experienceSummary: string;
  reasonForAdoption: string;
  status: AdoptionApplicationStatus;
  submittedAt: string;
  reviewedAt?: string;
  reviewNote?: string;
}
