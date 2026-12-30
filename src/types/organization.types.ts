export type VerificationStatus = 'PENDING' | 'VERIFIED' | 'REJECTED' | 'CORRECTION_REQUIRED';

export interface OrganizationDocument {
  id: string;
  name: string;
  type: string;
  sizeLabel: string;
  url: string;
  uploadedAt: string;
}

export interface Organization {
  id: string;
  name: string;
  registrationNumber?: string;
  description: string;
  officialEmail: string;
  contactNumber: string;
  address: string;
  district: string;
  representativeName: string;
  representativeEmail: string;
  logoUrl?: string;
  verificationStatus: VerificationStatus;
  verificationNote?: string;
  documents: OrganizationDocument[];
  registeredAt: string;
  verifiedAt?: string;
  activeRescues: number;
  animalsUnderCare: number;
  successfulAdoptions: number;
}
