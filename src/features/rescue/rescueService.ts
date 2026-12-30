import dogPuppyImg from '../../assets/images/dog-puppy.jpg';
import catTabbyImg from '../../assets/images/cat-tabby.jpg';
import birdDoveImg from '../../assets/images/bird-dove.jpg';
import type { AIValidationResult, RescueCase, RescueStatus } from '../../types/rescue.types';

const INITIAL_RESCUE_CASES: RescueCase[] = [
  {
    id: 'rq-2026-001',
    referenceCode: 'RQ-2026-001',
    reporterId: 'usr-001',
    reporterName: 'Sanduni Sathsarani',
    animalType: 'Dog',
    animalCount: 1,
    observedCondition: 'Injured',
    description:
      'Found a medium-sized brown dog limping near the Colombo Fort railway pedestrian crossing. Appears to have difficulty placing weight on the front left leg. Alert and responsive when offered water.',
    imageUrl: '/images/animal-placeholder.png',
    location: {
      district: 'Colombo',
      town: 'Colombo 01',
      street: 'Olcott Mawatha, near Fort Railway Station',
      additionalDetails: 'Resting under the shaded bus shelter.',
      markerSelected: true,
    },
    status: 'Assigned',
    aiValidation: {
      state: 'ANIMAL_DETECTED',
      confidence: 0.96,
      label: 'Animal Detected',
      message: 'The uploaded image passed the animal-presence validation.',
      checkedAt: '2026-12-18T08:12:00Z',
    },
    assignedOrganizationId: 'org-001',
    assignedOrganizationName: 'Human Society – UOK',
    submittedAt: '2026-12-18T08:10:00Z',
    updatedAt: '2026-12-18T11:30:00Z',
    statusHistory: [
      {
        id: 'hist-1',
        status: 'Reported',
        note: 'Rescue report submitted and passed AI animal-presence validation.',
        updatedBy: 'Sanduni Sathsarani',
        updatedAt: '2026-12-18T08:10:00Z',
      },
      {
        id: 'hist-2',
        status: 'Assigned',
        note: 'Case accepted by Human Society – UOK rescue team.',
        updatedBy: 'Human Society – UOK',
        updatedAt: '2026-12-18T11:30:00Z',
      },
    ],
  },
  {
    id: 'rq-2026-002',
    referenceCode: 'RQ-2026-002',
    reporterId: 'usr-001',
    reporterName: 'Sanduni Sathsarani',
    animalType: 'Cat',
    animalCount: 1,
    observedCondition: 'Abandoned',
    description:
      'Small ginger tabby cat found inside a cardboard box beside the Dalugama junction bus stop. Appears calm but scared. Needs safe shelter and assessment by a verified organization.',
    imageUrl: catTabbyImg,
    location: {
      district: 'Gampaha',
      town: 'Kelaniya',
      street: 'Kandy Road, Dalugama Junction',
      additionalDetails: 'Near the flower stall across from the university entrance.',
      markerSelected: true,
    },
    status: 'Reported',
    aiValidation: {
      state: 'ANIMAL_DETECTED',
      confidence: 0.94,
      label: 'Animal Detected',
      message: 'The uploaded image passed the animal-presence validation.',
      checkedAt: '2026-12-16T14:22:00Z',
    },
    submittedAt: '2026-12-16T14:20:00Z',
    updatedAt: '2026-12-16T14:22:00Z',
    statusHistory: [
      {
        id: 'hist-3',
        status: 'Reported',
        note: 'Rescue report submitted and made visible to verified organizations.',
        updatedBy: 'Sanduni Sathsarani',
        updatedAt: '2026-12-16T14:20:00Z',
      },
    ],
  },
  {
    id: 'rq-2026-003',
    referenceCode: 'RQ-2026-003',
    reporterId: 'usr-001',
    reporterName: 'Sanduni Sathsarani',
    animalType: 'Bird',
    animalCount: 1,
    observedCondition: 'Trapped',
    description:
      'Spotted dove found unable to fly properly in a quiet garden lane in Peradeniya. Safely placed in a ventilated box temporarily while awaiting organization support.',
    imageUrl: birdDoveImg,
    location: {
      district: 'Kandy',
      town: 'Peradeniya',
      street: 'Galaha Road, near Botanic Gardens gate',
      markerSelected: false,
    },
    status: 'Under Treatment',
    aiValidation: {
      state: 'ANIMAL_DETECTED',
      confidence: 0.89,
      label: 'Animal Detected',
      message: 'The uploaded image passed the animal-presence validation.',
      checkedAt: '2026-12-14T09:42:00Z',
    },
    assignedOrganizationId: 'org-002',
    assignedOrganizationName: 'Baw Baw Sanctuary',
    submittedAt: '2026-12-14T09:40:00Z',
    updatedAt: '2026-12-15T16:00:00Z',
    statusHistory: [
      {
        id: 'hist-4',
        status: 'Reported',
        note: 'Rescue report submitted.',
        updatedBy: 'Sanduni Sathsarani',
        updatedAt: '2026-12-14T09:40:00Z',
      },
      {
        id: 'hist-5',
        status: 'Assigned',
        note: 'Accepted by Baw Baw Sanctuary wildlife unit.',
        updatedBy: 'Baw Baw Sanctuary',
        updatedAt: '2026-12-14T12:15:00Z',
      },
      {
        id: 'hist-6',
        status: 'Under Treatment',
        note: 'Placed in quiet rehabilitation enclosure for recovery monitoring.',
        updatedBy: 'Baw Baw Sanctuary',
        updatedAt: '2026-12-15T16:00:00Z',
      },
    ],
  },
  {
    id: 'rq-2026-004',
    referenceCode: 'RQ-2026-004',
    reporterId: 'usr-002',
    reporterName: 'Kavinda Perera',
    animalType: 'Dog',
    animalCount: 1,
    observedCondition: 'Stray',
    description:
      'Friendly ginger-and-white puppy wandering near Panadura coastal park. No collar visible and seeking food near stalls.',
    imageUrl: dogPuppyImg,
    location: {
      district: 'Kalutara',
      town: 'Panadura',
      street: 'Beach Road, near coastal park',
      markerSelected: true,
    },
    status: 'Recovered',
    aiValidation: {
      state: 'ANIMAL_DETECTED',
      confidence: 0.98,
      label: 'Animal Detected',
      message: 'The uploaded image passed the animal-presence validation.',
      checkedAt: '2026-12-10T10:05:00Z',
    },
    assignedOrganizationId: 'org-001',
    assignedOrganizationName: 'Human Society – UOK',
    submittedAt: '2026-12-10T10:02:00Z',
    updatedAt: '2026-12-19T15:20:00Z',
    statusHistory: [
      {
        id: 'hist-7',
        status: 'Reported',
        note: 'Rescue report created and validated.',
        updatedBy: 'Kavinda Perera',
        updatedAt: '2026-12-10T10:02:00Z',
      },
      {
        id: 'hist-8',
        status: 'Assigned',
        note: 'Assigned to Human Society – UOK.',
        updatedBy: 'Human Society – UOK',
        updatedAt: '2026-12-10T13:15:00Z',
      },
      {
        id: 'hist-9',
        status: 'Under Treatment',
        note: 'Initial shelter intake and veterinary check completed.',
        updatedBy: 'Human Society – UOK',
        updatedAt: '2026-12-12T09:00:00Z',
      },
      {
        id: 'hist-10',
        status: 'Recovered',
        note: 'Vaccinated, healthy, and ready to be prepared for adoption listing.',
        updatedBy: 'Human Society – UOK',
        updatedAt: '2026-12-19T15:20:00Z',
      },
    ],
  },
];

let rescueStore: RescueCase[] = [...INITIAL_RESCUE_CASES];

export const rescueService = {
  getAllCases(): RescueCase[] {
    return [...rescueStore];
  },

  // BR-05 / Access Control: Return strictly the authenticated user's own reports
  getMyCases(userId?: string): RescueCase[] {
    if (!userId) return [];
    return rescueStore.filter((c) => c.reporterId === userId);
  },

  getCaseById(id: string): RescueCase | undefined {
    return rescueStore.find(
      (c) => c.id.toLowerCase() === id.toLowerCase() || c.referenceCode.toLowerCase() === id.toLowerCase(),
    );
  },

  /**
   * Mock AI image validation strictly limited to animal-presence checking (BR-07, BR-08).
   * Never performs veterinary diagnosis or disease detection.
   */
  async validateImage(file: File, simulateMode?: 'success' | 'low' | 'invalid'): Promise<AIValidationResult> {
    await new Promise((resolve) => setTimeout(resolve, 900));

    const name = file.name.toLowerCase();
    const mode =
      simulateMode ??
      (name.includes('blur') || name.includes('dark') || name.includes('unclear')
        ? 'low'
        : name.includes('car') || name.includes('invalid') || name.includes('logo')
          ? 'invalid'
          : 'success');

    if (mode === 'low') {
      return {
        state: 'LOW_CONFIDENCE',
        confidence: 0.54,
        label: 'Additional Review Required',
        message:
          'Our system could not confidently validate the image. An administrator may review this submission.',
        checkedAt: new Date().toISOString(),
      };
    }

    if (mode === 'invalid') {
      return {
        state: 'NO_ANIMAL_DETECTED',
        confidence: 0.12,
        label: 'No Animal Detected',
        message: 'An animal could not be detected in this image. Please upload another photograph.',
        checkedAt: new Date().toISOString(),
      };
    }

    return {
      state: 'ANIMAL_DETECTED',
      confidence: 0.94,
      label: 'Animal Detected',
      message: 'The uploaded image passed the animal-presence validation.',
      checkedAt: new Date().toISOString(),
    };
  },

  createCase(input: Omit<RescueCase, 'id' | 'referenceCode' | 'submittedAt' | 'updatedAt' | 'statusHistory'>): RescueCase {
    const nextNum = String(rescueStore.length + 1).padStart(3, '0');
    const referenceCode = `RQ-2026-${nextNum}`;
    const now = new Date().toISOString();
    const created: RescueCase = {
      ...input,
      id: referenceCode.toLowerCase(),
      referenceCode,
      submittedAt: now,
      updatedAt: now,
      statusHistory: [
        {
          id: `hist-${Date.now()}`,
          status: 'Reported',
          note:
            input.aiValidation.state === 'LOW_CONFIDENCE'
              ? 'Submitted and routed to administrator manual AI validation queue.'
              : 'Rescue report submitted and passed AI animal-presence validation.',
          updatedBy: input.reporterName,
          updatedAt: now,
        },
      ],
    };
    rescueStore = [created, ...rescueStore];
    return created;
  },

  updateCaseStatus(id: string, status: RescueStatus, note: string, updatedBy: string): RescueCase | undefined {
    const now = new Date().toISOString();
    rescueStore = rescueStore.map((c) => {
      if (c.id !== id) return c;
      // Append status history without overwriting previous entries (BR-11)
      return {
        ...c,
        status,
        updatedAt: now,
        assignedOrganizationName: c.assignedOrganizationName || updatedBy,
        statusHistory: [
          ...c.statusHistory,
          {
            id: `hist-${Date.now()}`,
            status,
            note,
            updatedBy,
            updatedAt: now,
          },
        ],
      };
    });
    return this.getCaseById(id);
  },
};
