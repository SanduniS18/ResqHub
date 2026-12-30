export type RescueAnimalType = 'Dog' | 'Cat' | 'Bird' | 'Other' | 'Unknown';

export type ObservedCondition =
  | 'Injured'
  | 'Appears unwell'
  | 'Abandoned'
  | 'Stray'
  | 'Trapped'
  | 'Other / Not sure';

export type RescueStatus =
  | 'Reported'
  | 'Assigned'
  | 'Under Treatment'
  | 'Recovered'
  | 'Available for Adoption'
  | 'Adopted / Closed';

export type AIValidationState =
  | 'IDLE'
  | 'PROCESSING'
  | 'ANIMAL_DETECTED'
  | 'LOW_CONFIDENCE'
  | 'NO_ANIMAL_DETECTED'
  | 'REVIEW_COMPLETED';

export interface AIValidationResult {
  state: AIValidationState;
  confidence?: number;
  label?: string;
  message: string;
  checkedAt?: string;
  adminOverrideNote?: string;
}

export interface RescueStatusEntry {
  id: string;
  status: RescueStatus;
  note: string;
  updatedBy: string;
  updatedAt: string;
}

export interface RescueLocation {
  district: string;
  town: string;
  street: string;
  additionalDetails?: string;
  markerSelected?: boolean;
  lat?: number;
  lng?: number;
}

export interface RescueCase {
  id: string;
  referenceCode: string;
  reporterId: string;
  reporterName: string;
  animalType: RescueAnimalType;
  animalCount: number;
  observedCondition: ObservedCondition;
  description: string;
  imageUrl: string;
  location: RescueLocation;
  status: RescueStatus;
  aiValidation: AIValidationResult;
  assignedOrganizationId?: string;
  assignedOrganizationName?: string;
  submittedAt: string;
  updatedAt: string;
  additionalNotes?: string;
  statusHistory: RescueStatusEntry[];
}

export interface AIReviewItem {
  id: string;
  rescueCaseId: string;
  referenceCode: string;
  imageUrl: string;
  animalType: RescueAnimalType;
  district: string;
  reporterName: string;
  aiResult: 'Pending Manual Review' | 'Animal Detected' | 'No Animal Detected' | 'Review Completed';
  confidenceScore: number;
  submittedAt: string;
  reviewStatus: 'Pending' | 'Approved' | 'Rejected';
  reviewNote?: string;
}
