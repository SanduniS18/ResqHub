export type CampaignStatus = 'Active' | 'Completed' | 'Closed';

export type PaymentStatus = 'PENDING' | 'SUCCESS' | 'FAILED' | 'CANCELLED';

export interface DonationCampaign {
  id: string;
  title: string;
  description: string;
  organizationId: string;
  organizationName: string;
  organizationVerified: boolean;
  category: 'Medical Treatment' | 'Vaccination & Sterilization' | 'Shelter Food & Supplies' | 'Emergency Rescue';
  targetAmount: number;
  receivedAmount: number;
  donorCount: number;
  status: CampaignStatus;
  imageUrl: string;
  createdAt: string;
  endDate?: string;
}

export interface DonationRecord {
  id: string;
  receiptNumber?: string;
  campaignId: string;
  campaignTitle: string;
  organizationName: string;
  donorId: string;
  donorName: string;
  donorEmail: string;
  amount: number;
  currency: 'LKR';
  paymentGatewayRef?: string;
  paymentStatus: PaymentStatus;
  isAnonymous: boolean;
  message?: string;
  createdAt: string;
  verifiedAt?: string;
}
