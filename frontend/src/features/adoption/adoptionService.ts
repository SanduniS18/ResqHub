import dogPuppyImg from '../../assets/images/dog-puppy.jpg';
import catTabbyImg from '../../assets/images/cat-tabby.jpg';
import birdDoveImg from '../../assets/images/bird-dove.jpg';
import type { Animal } from '../../types/animal.types';
import type { AdoptionApplication, AdoptionApplicationStatus } from '../../types/adoption.types';

let animalsStore: Animal[] = [
  {
    id: 'anm-001',
    name: 'Milo',
    species: 'Dog',
    breed: 'Sri Lankan Mixed Breed',
    age: '8 months',
    gender: 'Male',
    size: 'Medium',
    district: 'Gampaha',
    description:
      'Milo is a cheerful, gentle puppy rescued near Kelaniya. He loves short walks, gets along well with children, and is fully vaccinated and ready for a caring home.',
    temperament: ['Friendly', 'Playful', 'Good with kids'],
    careStatus: 'Available for Adoption',
    isPublicListing: true,
    vaccinated: true,
    sterilized: false,
    imageUrl: dogPuppyImg,
    organizationId: 'org-001',
    organizationName: 'Human Society – UOK',
    organizationVerified: true,
    rescueCaseRef: 'RQ-2026-004',
    admittedAt: '2026-11-12T09:00:00Z',
  },
  {
    id: 'anm-002',
    name: 'Nala',
    species: 'Cat',
    breed: 'Domestic Tabby',
    age: '1.5 years',
    gender: 'Female',
    size: 'Small',
    district: 'Kurunegala',
    description:
      'Nala is a calm, affectionate orange tabby who enjoys quiet sunlit corners and gentle companionship. Rescued as a stray, she is sterilized, vaccinated, and litter trained.',
    temperament: ['Calm', 'Affectionate', 'Indoor friendly'],
    careStatus: 'Available for Adoption',
    isPublicListing: true,
    vaccinated: true,
    sterilized: true,
    imageUrl: catTabbyImg,
    organizationId: 'org-002',
    organizationName: 'Baw Baw Sanctuary',
    organizationVerified: true,
    admittedAt: '2026-10-28T11:30:00Z',
  },
  {
    id: 'anm-003',
    name: 'Brownie',
    species: 'Dog',
    breed: 'Sri Lankan Hound Mix',
    age: '2 years',
    gender: 'Male',
    size: 'Medium',
    district: 'Colombo',
    description:
      'Brownie is a loyal, observant rescued dog who adapts quickly to routines. He enjoys calm environments and would make a wonderful companion for a family with a fenced garden.',
    temperament: ['Loyal', 'Calm', 'House trained'],
    careStatus: 'Available for Adoption',
    isPublicListing: true,
    vaccinated: true,
    sterilized: true,
    imageUrl: '/images/animal-placeholder.png',
    organizationId: 'org-002',
    organizationName: 'Baw Baw Sanctuary',
    organizationVerified: true,
    admittedAt: '2026-09-20T08:15:00Z',
  },
  {
    id: 'anm-004',
    name: 'Kiki',
    species: 'Bird',
    breed: 'Spotted Dove',
    age: 'Unknown',
    gender: 'Unknown',
    size: 'Small',
    district: 'Kandy',
    description:
      'Currently undergoing rehabilitation after rescue. Not publicly listed until recovery monitoring is completed.',
    temperament: ['Gentle', 'Recovering'],
    careStatus: 'Under Treatment',
    isPublicListing: false,
    vaccinated: false,
    sterilized: false,
    imageUrl: birdDoveImg,
    organizationId: 'org-002',
    organizationName: 'Baw Baw Sanctuary',
    organizationVerified: true,
    rescueCaseRef: 'RQ-2026-003',
    admittedAt: '2026-12-14T12:15:00Z',
  },
  {
    id: 'anm-005',
    name: 'Sunny',
    species: 'Dog',
    breed: 'Mixed Breed',
    age: '1 year',
    gender: 'Female',
    size: 'Small',
    district: 'Colombo',
    description:
      'Sunny is energetic, affectionate, and eager to learn. Vaccinated and ready to meet her forever family.',
    temperament: ['Energetic', 'Smart', 'Social'],
    careStatus: 'Available for Adoption',
    isPublicListing: true,
    vaccinated: true,
    sterilized: true,
    imageUrl: '/images/resqhub-hero.png',
    organizationId: 'org-001',
    organizationName: 'Human Society – UOK',
    organizationVerified: true,
    admittedAt: '2026-11-01T10:00:00Z',
  },
];

let applicationsStore: AdoptionApplication[] = [
  {
    id: 'app-001',
    animalId: 'anm-003',
    animalName: 'Brownie',
    animalSpecies: 'Dog',
    animalImageUrl: '/images/animal-placeholder.png',
    organizationId: 'org-002',
    organizationName: 'Baw Baw Sanctuary',
    applicantId: 'usr-001',
    applicantName: 'Sanduni Sathsarani',
    applicantEmail: 'sanduni@resqhub.lk',
    applicantPhone: '+94 77 412 8890',
    district: 'Gampaha',
    housingType: 'House with Yard',
    hasOtherPets: false,
    experienceSummary: 'Previously cared for two family dogs for 8 years.',
    reasonForAdoption: 'Ready to give a rescued dog a safe and permanent loving home.',
    status: 'Pending Review',
    submittedAt: '2026-12-19T10:15:00Z',
  },
  {
    id: 'app-002',
    animalId: 'anm-002',
    animalName: 'Nala',
    animalSpecies: 'Cat',
    animalImageUrl: catTabbyImg,
    organizationId: 'org-002',
    organizationName: 'Baw Baw Sanctuary',
    applicantId: 'usr-001',
    applicantName: 'Sanduni Sathsarani',
    applicantEmail: 'sanduni@resqhub.lk',
    applicantPhone: '+94 77 412 8890',
    district: 'Gampaha',
    housingType: 'House with Yard',
    hasOtherPets: false,
    experienceSummary: 'Experienced caring for indoor cats and familiar with regular vet checkups.',
    reasonForAdoption: 'Looking for a calm indoor companion.',
    status: 'Approved',
    submittedAt: '2026-12-11T15:30:00Z',
    reviewedAt: '2026-12-15T09:00:00Z',
    reviewNote: 'Great home setup. Please contact the sanctuary to schedule pickup.',
  },
  {
    id: 'app-003',
    animalId: 'anm-001',
    animalName: 'Milo',
    animalSpecies: 'Dog',
    animalImageUrl: dogPuppyImg,
    organizationId: 'org-001',
    organizationName: 'Human Society – UOK',
    applicantId: 'usr-003',
    applicantName: 'Nimal Jayawardena',
    applicantEmail: 'nimal.j@example.lk',
    applicantPhone: '+94 71 234 5567',
    district: 'Colombo',
    housingType: 'Apartment',
    hasOtherPets: true,
    experienceSummary: 'Currently have one calm adult dog.',
    reasonForAdoption: 'Want a friendly companion for our family.',
    status: 'Under Review',
    submittedAt: '2026-12-20T08:45:00Z',
  },
];

export const adoptionService = {
  // BR-12: Only animals marked Available for Adoption may be publicly listed
  getPublicAnimals(): Animal[] {
    return animalsStore.filter((a) => a.careStatus === 'Available for Adoption' && a.isPublicListing);
  },

  getAllAnimals(): Animal[] {
    return [...animalsStore];
  },

  getAnimalById(id: string): Animal | undefined {
    return animalsStore.find((a) => a.id === id);
  },

  addAnimal(animal: Omit<Animal, 'id' | 'admittedAt'>): Animal {
    const next: Animal = {
      ...animal,
      id: `anm-${Date.now()}`,
      admittedAt: new Date().toISOString(),
    };
    animalsStore = [next, ...animalsStore];
    return next;
  },

  updateAnimal(id: string, updates: Partial<Animal>): Animal | undefined {
    animalsStore = animalsStore.map((a) => (a.id === id ? { ...a, ...updates } : a));
    return this.getAnimalById(id);
  },

  // Strictly return only the authenticated public user's own adoption applications
  getMyApplications(userId?: string): AdoptionApplication[] {
    if (!userId) return [];
    return applicationsStore.filter((app) => app.applicantId === userId);
  },

  getAllApplications(): AdoptionApplication[] {
    return [...applicationsStore];
  },

  submitApplication(
    payload: Omit<AdoptionApplication, 'id' | 'status' | 'submittedAt'>,
  ): AdoptionApplication {
    const next: AdoptionApplication = {
      ...payload,
      id: `app-${Date.now()}`,
      status: 'Pending Review',
      submittedAt: new Date().toISOString(),
    };
    applicationsStore = [next, ...applicationsStore];
    return next;
  },

  // BR-13 & BR-14: Approving an application moves the animal to 'Adoption Pending' (hidden from new applications),
  // NOT automatically 'Adopted'. Physical handover must be confirmed separately.
  reviewApplication(
    applicationId: string,
    decision: AdoptionApplicationStatus,
    reviewNote?: string,
  ): AdoptionApplication | undefined {
    let targetAnimalId: string | null = null;
    applicationsStore = applicationsStore.map((app) => {
      if (app.id !== applicationId) return app;
      targetAnimalId = app.animalId;
      return {
        ...app,
        status: decision,
        reviewedAt: new Date().toISOString(),
        reviewNote,
      };
    });

    if (decision === 'Approved' && targetAnimalId) {
      animalsStore = animalsStore.map((a) =>
        a.id === targetAnimalId
          ? { ...a, careStatus: 'Adoption Pending', isPublicListing: false }
          : a,
      );
    }

    return applicationsStore.find((a) => a.id === applicationId);
  },

  markAnimalAdopted(animalId: string): Animal | undefined {
    animalsStore = animalsStore.map((a) =>
      a.id === animalId
        ? { ...a, careStatus: 'Adopted', isPublicListing: false }
        : a,
    );
    return this.getAnimalById(animalId);
  },
};
