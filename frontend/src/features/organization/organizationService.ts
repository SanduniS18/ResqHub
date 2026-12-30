import type { Organization } from '../../types/organization.types';

let orgsStore: Organization[] = [
  {
    id: 'org-001',
    name: 'Human Society – UOK',
    registrationNumber: 'UOK-HS-2026',
    description:
      'Student-led animal welfare society at the University of Kelaniya coordinating campus rescues, vaccinations, adoptions, and awareness programs.',
    officialEmail: 'contact@humansocietyuok.lk',
    contactNumber: '+94 11 290 4412',
    address: 'Dalugama, Kelaniya',
    district: 'Gampaha',
    representativeName: 'R.M. Harshana Indrajith Rathnayaka',
    representativeEmail: 'harshana@humansocietyuok.lk',
    verificationStatus: 'VERIFIED',
    documents: [
      {
        id: 'doc-1',
        name: 'Society-Registration-Certificate.pdf',
        type: 'application/pdf',
        sizeLabel: '1.2 MB',
        url: '#',
        uploadedAt: '2026-07-08T09:00:00Z',
      },
    ],
    registeredAt: '2026-07-08T09:00:00Z',
    verifiedAt: '2026-07-10T11:20:00Z',
    activeRescues: 12,
    animalsUnderCare: 18,
    successfulAdoptions: 34,
  },
  {
    id: 'org-002',
    name: 'Baw Baw Sanctuary',
    registrationNumber: 'NGO-KUR-0184',
    description:
      'Registered animal sanctuary in Kurunegala providing long-term shelter, rehabilitation, sterilization, and adoption coordination for rescued dogs and cats.',
    officialEmail: 'hello@bawbawsanctuary.lk',
    contactNumber: '+94 37 222 8910',
    address: 'Yatikadura, Walaspitiya Watta, Kurunegala',
    district: 'Kurunegala',
    representativeName: 'Dilini Fernando',
    representativeEmail: 'dilini@bawbawsanctuary.lk',
    verificationStatus: 'VERIFIED',
    documents: [
      {
        id: 'doc-2',
        name: 'NGO-Approval-Letter.pdf',
        type: 'application/pdf',
        sizeLabel: '2.1 MB',
        url: '#',
        uploadedAt: '2026-08-01T10:00:00Z',
      },
    ],
    registeredAt: '2026-08-01T10:00:00Z',
    verifiedAt: '2026-08-04T15:10:00Z',
    activeRescues: 9,
    animalsUnderCare: 42,
    successfulAdoptions: 61,
  },
  {
    id: 'org-003',
    name: 'Kandy Paws Care Foundation',
    registrationNumber: 'REG-KDY-0492',
    description: 'Community rescue and vaccination network supporting stray animals in Kandy.',
    officialEmail: 'info@kandypaws.lk',
    contactNumber: '+94 81 223 4410',
    address: 'Peradeniya Road, Kandy',
    district: 'Kandy',
    representativeName: 'Tharindu Bandara',
    representativeEmail: 'tharindu@kandypaws.lk',
    verificationStatus: 'PENDING',
    documents: [
      {
        id: 'doc-3',
        name: 'Registration-Proof-2026.pdf',
        type: 'application/pdf',
        sizeLabel: '980 KB',
        url: '#',
        uploadedAt: '2026-12-17T08:30:00Z',
      },
    ],
    registeredAt: '2026-12-17T08:30:00Z',
    activeRescues: 0,
    animalsUnderCare: 0,
    successfulAdoptions: 0,
  },
  {
    id: 'org-004',
    name: 'Southern Safe Paws Galle',
    registrationNumber: 'REG-GAL-0211',
    description: 'Coastal animal rescue initiative operating in Galle and Matara districts.',
    officialEmail: 'team@southernsafepaws.lk',
    contactNumber: '+94 91 224 7781',
    address: 'Wakwella Road, Galle',
    district: 'Galle',
    representativeName: 'Ishara De Silva',
    representativeEmail: 'ishara@southernsafepaws.lk',
    verificationStatus: 'PENDING',
    documents: [
      {
        id: 'doc-4',
        name: 'Galle-Charity-Document.pdf',
        type: 'application/pdf',
        sizeLabel: '1.5 MB',
        url: '#',
        uploadedAt: '2026-12-19T14:20:00Z',
      },
    ],
    registeredAt: '2026-12-19T14:20:00Z',
    activeRescues: 0,
    animalsUnderCare: 0,
    successfulAdoptions: 0,
  },
];

export const organizationService = {
  getAllOrganizations(): Organization[] {
    return [...orgsStore];
  },
  getCurrentOrganization(): Organization {
    return orgsStore[0];
  },
  updateOrganizationProfile(id: string, updates: Partial<Organization>): Organization | undefined {
    orgsStore = orgsStore.map((o) => (o.id === id ? { ...o, ...updates } : o));
    return orgsStore.find((o) => o.id === id);
  },
  updateVerificationStatus(
    id: string,
    status: Organization['verificationStatus'],
    note?: string,
  ): Organization | undefined {
    orgsStore = orgsStore.map((o) =>
      o.id === id
        ? {
            ...o,
            verificationStatus: status,
            verificationNote: note,
            verifiedAt: status === 'VERIFIED' ? new Date().toISOString() : o.verifiedAt,
          }
        : o,
    );
    return orgsStore.find((o) => o.id === id);
  },
};
