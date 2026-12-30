import volunteerImg from '../../assets/images/volunteer-sanctuary.jpg';
import dogPuppyImg from '../../assets/images/dog-puppy.jpg';
import catTabbyImg from '../../assets/images/cat-tabby.jpg';
import type { DonationCampaign, DonationRecord, PaymentStatus } from '../../types/donation.types';

let campaignsStore: DonationCampaign[] = [
  {
    id: 'cmp-001',
    title: 'Emergency Rescue Medical Fund 2026',
    description:
      'Supports urgent veterinary care, X-rays, wound treatment, and temporary hospitalization for injured street dogs and cats reported across Gampaha and Colombo.',
    organizationId: 'org-001',
    organizationName: 'Human Society – UOK',
    organizationVerified: true,
    category: 'Medical Treatment',
    targetAmount: 250000,
    receivedAmount: 168500,
    donorCount: 64,
    status: 'Active',
    imageUrl: dogPuppyImg,
    createdAt: '2026-11-01T08:00:00Z',
    endDate: '2027-02-28',
  },
  {
    id: 'cmp-002',
    title: 'Annual Rabies Vaccination & Sterilization Drive',
    description:
      'Help fund safe vaccinations and humane sterilization programs in Kelaniya and surrounding communities to prevent suffering and promote healthy coexistence.',
    organizationId: 'org-001',
    organizationName: 'Human Society – UOK',
    organizationVerified: true,
    category: 'Vaccination & Sterilization',
    targetAmount: 180000,
    receivedAmount: 121000,
    donorCount: 41,
    status: 'Active',
    imageUrl: volunteerImg,
    createdAt: '2026-11-20T09:00:00Z',
    endDate: '2027-03-15',
  },
  {
    id: 'cmp-003',
    title: 'Sanctuary Food & Shelter Supplies',
    description:
      'Monthly food packs, clean bedding, tick prevention, and safe enrichment supplies for over 90 rescued animals housed at Baw Baw Sanctuary.',
    organizationId: 'org-002',
    organizationName: 'Baw Baw Sanctuary',
    organizationVerified: true,
    category: 'Shelter Food & Supplies',
    targetAmount: 150000,
    receivedAmount: 94500,
    donorCount: 38,
    status: 'Active',
    imageUrl: catTabbyImg,
    createdAt: '2026-12-01T07:30:00Z',
    endDate: '2027-01-31',
  },
];

let donationsStore: DonationRecord[] = [
  {
    id: 'don-001',
    receiptNumber: 'RCP-2026-0412',
    campaignId: 'cmp-001',
    campaignTitle: 'Emergency Rescue Medical Fund 2026',
    organizationName: 'Human Society – UOK',
    donorId: 'usr-001',
    donorName: 'Sanduni Sathsarani',
    donorEmail: 'sanduni@resqhub.lk',
    amount: 2500,
    currency: 'LKR',
    paymentGatewayRef: 'GW-PAY-8841201',
    paymentStatus: 'SUCCESS',
    isAnonymous: false,
    message: 'Wishing all the rescued pups a speedy recovery.',
    createdAt: '2026-12-12T10:20:00Z',
    verifiedAt: '2026-12-12T10:20:12Z',
  },
  {
    id: 'don-002',
    receiptNumber: 'RCP-2026-0439',
    campaignId: 'cmp-003',
    campaignTitle: 'Sanctuary Food & Shelter Supplies',
    organizationName: 'Baw Baw Sanctuary',
    donorId: 'usr-001',
    donorName: 'Sanduni Sathsarani',
    donorEmail: 'sanduni@resqhub.lk',
    amount: 2500,
    currency: 'LKR',
    paymentGatewayRef: 'GW-PAY-8849104',
    paymentStatus: 'SUCCESS',
    isAnonymous: false,
    createdAt: '2026-12-18T16:40:00Z',
    verifiedAt: '2026-12-18T16:40:09Z',
  },
  {
    id: 'don-003',
    campaignId: 'cmp-002',
    campaignTitle: 'Annual Rabies Vaccination & Sterilization Drive',
    organizationName: 'Human Society – UOK',
    donorId: 'usr-001',
    donorName: 'Sanduni Sathsarani',
    donorEmail: 'sanduni@resqhub.lk',
    amount: 1000,
    currency: 'LKR',
    paymentGatewayRef: 'GW-PAY-8852208',
    paymentStatus: 'PENDING',
    isAnonymous: false,
    createdAt: '2026-12-21T11:05:00Z',
  },
];

export const donationService = {
  // BR-06 & BR-20: Only verified organization campaigns are shown publicly
  getVerifiedCampaigns(): DonationCampaign[] {
    return campaignsStore.filter((c) => c.organizationVerified);
  },

  getCampaignById(id: string): DonationCampaign | undefined {
    return campaignsStore.find((c) => c.id === id);
  },

  createCampaign(
    input: Omit<DonationCampaign, 'id' | 'receivedAmount' | 'donorCount' | 'createdAt'>,
  ): DonationCampaign {
    const next: DonationCampaign = {
      ...input,
      id: `cmp-${Date.now()}`,
      receivedAmount: 0,
      donorCount: 0,
      createdAt: new Date().toISOString(),
    };
    campaignsStore = [next, ...campaignsStore];
    return next;
  },

  getMyDonations(): DonationRecord[] {
    return [...donationsStore];
  },

  getAllDonations(): DonationRecord[] {
    return [...donationsStore];
  },

  /**
   * BR-21: Creates a PENDING donation record before external payment gateway redirect.
   * ResQHub never accepts or stores raw card numbers or CVV values (BR-26).
   */
  initiatePendingDonation(input: {
    campaignId: string;
    donorId: string;
    donorName: string;
    donorEmail: string;
    amount: number;
    isAnonymous: boolean;
    message?: string;
  }): DonationRecord {
    const campaign = campaignsStore.find((c) => c.id === input.campaignId);
    const pending: DonationRecord = {
      id: `don-${Date.now()}`,
      campaignId: input.campaignId,
      campaignTitle: campaign?.title || 'Verified Campaign',
      organizationName: campaign?.organizationName || 'Verified Organization',
      donorId: input.donorId,
      donorName: input.donorName,
      donorEmail: input.donorEmail,
      amount: input.amount,
      currency: 'LKR',
      paymentGatewayRef: `GW-SES-${Math.floor(100000 + Math.random() * 899999)}`,
      paymentStatus: 'PENDING',
      isAnonymous: input.isAnonymous,
      message: input.message,
      createdAt: new Date().toISOString(),
    };
    donationsStore = [pending, ...donationsStore];
    return pending;
  },

  /**
   * BR-22, BR-23, BR-24, BR-25: Simulates authenticated server-side gateway verification webhook.
   * Campaign totals increase ONLY when server-side verification returns SUCCESS.
   */
  verifyGatewayPayment(donationId: string, outcome: PaymentStatus): DonationRecord | undefined {
    const existing = donationsStore.find((d) => d.id === donationId);
    if (!existing || existing.paymentStatus === 'SUCCESS') return existing;

    const updated: DonationRecord = {
      ...existing,
      paymentStatus: outcome,
      ...(outcome === 'SUCCESS'
        ? {
            receiptNumber: `RCP-2026-${Math.floor(1000 + Math.random() * 8999)}`,
            verifiedAt: new Date().toISOString(),
          }
        : {}),
    };

    donationsStore = donationsStore.map((d) => (d.id === donationId ? updated : d));

    if (outcome === 'SUCCESS') {
      campaignsStore = campaignsStore.map((c) =>
        c.id === existing.campaignId
          ? {
              ...c,
              receivedAmount: c.receivedAmount + existing.amount,
              donorCount: c.donorCount + 1,
            }
          : c,
      );
    }

    return updated;
  },
};
