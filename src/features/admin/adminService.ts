import dogPuppyImg from '../../assets/images/dog-puppy.jpg';
import birdDoveImg from '../../assets/images/bird-dove.jpg';
import type { AIReviewItem } from '../../types/rescue.types';
import type { AdminUserRecord } from '../../types/user.types';

export interface FlaggedContentItem {
  id: string;
  targetTitle: string;
  targetType: 'Rescue Report' | 'Donation Appeal' | 'Adoption Listing';
  reason: string;
  reportedBy: string;
  reportedAt: string;
  status: 'Pending Review' | 'Under Review' | 'Resolved' | 'Dismissed';
  decisionNote?: string;
}

export interface ActivityLogEntry {
  id: string;
  action: string;
  actor: string;
  category: 'Verification' | 'Rescue' | 'AI Review' | 'Moderation' | 'User';
  timestamp: string;
  status: 'Completed' | 'Pending' | 'Flagged';
}

let aiReviewQueue: AIReviewItem[] = [
  {
    id: 'air-001',
    rescueCaseId: 'rq-2026-005',
    referenceCode: 'RQ-2026-005',
    imageUrl: '/images/animal-placeholder.png',
    animalType: 'Dog',
    district: 'Gampaha',
    reporterName: 'Kasun Silva',
    aiResult: 'Pending Manual Review',
    confidenceScore: 54,
    submittedAt: '2026-12-22T09:15:00Z',
    reviewStatus: 'Pending',
  },
  {
    id: 'air-002',
    rescueCaseId: 'rq-2026-006',
    referenceCode: 'RQ-2026-006',
    imageUrl: birdDoveImg,
    animalType: 'Bird',
    district: 'Kandy',
    reporterName: 'Nethmi Perera',
    aiResult: 'Pending Manual Review',
    confidenceScore: 48,
    submittedAt: '2026-12-21T16:40:00Z',
    reviewStatus: 'Pending',
  },
  {
    id: 'air-003',
    rescueCaseId: 'rq-2026-007',
    referenceCode: 'RQ-2026-007',
    imageUrl: dogPuppyImg,
    animalType: 'Dog',
    district: 'Colombo',
    reporterName: 'Ruwan Jayasinghe',
    aiResult: 'Animal Detected',
    confidenceScore: 93,
    submittedAt: '2026-12-20T11:25:00Z',
    reviewStatus: 'Approved',
    reviewNote: 'Clear image of a rescued dog confirmed.',
  },
];

let usersStore: AdminUserRecord[] = [
  {
    id: 'usr-001',
    fullName: 'Sanduni Sathsarani',
    email: 'sanduni@resqhub.lk',
    role: 'PUBLIC_USER',
    district: 'Gampaha',
    status: 'ACTIVE',
    registeredAt: '2026-08-14T09:15:00Z',
    reportsCount: 4,
  },
  {
    id: 'usr-org-001',
    fullName: 'Harshana Rathnayaka',
    email: 'contact@humansocietyuok.lk',
    role: 'ORGANIZATION',
    district: 'Gampaha',
    status: 'ACTIVE',
    registeredAt: '2026-07-08T10:00:00Z',
    reportsCount: 12,
  },
  {
    id: 'usr-002',
    fullName: 'Kavinda Perera',
    email: 'kavinda.p@example.lk',
    role: 'PUBLIC_USER',
    district: 'Kalutara',
    status: 'ACTIVE',
    registeredAt: '2026-10-03T12:30:00Z',
    reportsCount: 2,
  },
  {
    id: 'usr-003',
    fullName: 'Dilani Senanayake',
    email: 'dilani.s@example.lk',
    role: 'PUBLIC_USER',
    district: 'Colombo',
    status: 'SUSPENDED',
    registeredAt: '2026-11-11T15:00:00Z',
    reportsCount: 1,
  },
  {
    id: 'usr-org-003',
    fullName: 'Tharindu Bandara',
    email: 'info@kandypaws.lk',
    role: 'ORGANIZATION',
    district: 'Kandy',
    status: 'PENDING_VERIFICATION',
    registeredAt: '2026-12-17T08:30:00Z',
    reportsCount: 0,
  },
];

let flaggedStore: FlaggedContentItem[] = [
  {
    id: 'flg-001',
    targetTitle: 'Unverified personal bank appeal in comment',
    targetType: 'Donation Appeal',
    reason: 'Suspected unauthorized external fundraising request',
    reportedBy: 'Sanduni Sathsarani',
    reportedAt: '2026-12-21T13:10:00Z',
    status: 'Pending Review',
  },
  {
    id: 'flg-002',
    targetTitle: 'Duplicate rescue report RQ-2026-009',
    targetType: 'Rescue Report',
    reason: 'Same photograph submitted twice in the same district',
    reportedBy: 'Human Society – UOK',
    reportedAt: '2026-12-20T17:45:00Z',
    status: 'Under Review',
  },
  {
    id: 'flg-003',
    targetTitle: 'Misleading pet sale inquiry on listing',
    targetType: 'Adoption Listing',
    reason: 'Not a genuine adoption request',
    reportedBy: 'Baw Baw Sanctuary',
    reportedAt: '2026-12-14T10:00:00Z',
    status: 'Resolved',
    decisionNote: 'Listing inquiry removed and warning issued to account.',
  },
];

let activityLogs: ActivityLogEntry[] = [
  {
    id: 'log-1',
    action: 'Kandy Paws Care Foundation submitted a verification request.',
    actor: 'Tharindu Bandara',
    category: 'Verification',
    timestamp: '2026-12-22T10:12:00Z',
    status: 'Pending',
  },
  {
    id: 'log-2',
    action: 'Human Society – UOK accepted rescue case RQ-2026-001.',
    actor: 'Human Society – UOK',
    category: 'Rescue',
    timestamp: '2026-12-22T09:40:00Z',
    status: 'Completed',
  },
  {
    id: 'log-3',
    action: 'AI validation case RQ-2026-005 routed to manual review (54% confidence).',
    actor: 'AI Validation Service',
    category: 'AI Review',
    timestamp: '2026-12-22T09:15:00Z',
    status: 'Pending',
  },
  {
    id: 'log-4',
    action: 'Baw Baw Sanctuary organization verification approved.',
    actor: 'Administrator',
    category: 'Verification',
    timestamp: '2026-12-21T16:20:00Z',
    status: 'Completed',
  },
  {
    id: 'log-5',
    action: 'Flagged adoption listing inquiry resolved and removed.',
    actor: 'Administrator',
    category: 'Moderation',
    timestamp: '2026-12-21T11:05:00Z',
    status: 'Completed',
  },
];

export const adminService = {
  logActivity(
    action: string,
    category: ActivityLogEntry['category'],
    status: ActivityLogEntry['status'] = 'Completed',
    actor = 'Administrator',
  ) {
    activityLogs = [
      {
        id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        action,
        actor,
        category,
        timestamp: new Date().toISOString(),
        status,
      },
      ...activityLogs,
    ];
  },

  getAIReviewQueue: () => [...aiReviewQueue],
  decideAIReview(id: string, decision: 'Approved' | 'Rejected', note: string) {
    const target = aiReviewQueue.find((item) => item.id === id);
    aiReviewQueue = aiReviewQueue.map((item) =>
      item.id === id
        ? {
            ...item,
            reviewStatus: decision,
            aiResult: 'Review Completed',
            reviewNote: note,
          }
        : item,
    );
    this.logActivity(
      `AI review ${target?.referenceCode || id} ${decision.toLowerCase()} by administrator.`,
      'AI Review',
      'Completed',
    );
    return [...aiReviewQueue];
  },

  getUsers: () => [...usersStore],
  toggleUserStatus(id: string) {
    const target = usersStore.find((u) => u.id === id);
    if (!target) return [...usersStore];

    const nextStatus: AdminUserRecord['status'] =
      target.status === 'SUSPENDED' ? 'ACTIVE' : 'SUSPENDED';

    usersStore = usersStore.map((u) =>
      u.id === id ? { ...u, status: nextStatus } : u,
    );

    this.logActivity(
      `User account ${target.email} ${nextStatus === 'SUSPENDED' ? 'suspended' : 'reinstated'}.`,
      'User',
      nextStatus === 'SUSPENDED' ? 'Flagged' : 'Completed',
    );
    return [...usersStore];
  },

  getFlaggedContent: () => [...flaggedStore],
  resolveFlag(id: string, status: FlaggedContentItem['status'], note: string) {
    const target = flaggedStore.find((f) => f.id === id);
    flaggedStore = flaggedStore.map((f) =>
      f.id === id ? { ...f, status, decisionNote: note } : f,
    );
    if (target) {
      this.logActivity(
        `Moderation flag "${target.targetTitle}" marked as ${status}.`,
        'Moderation',
        status === 'Dismissed' ? 'Completed' : 'Flagged',
      );
    }
    return [...flaggedStore];
  },

  getActivityLogs: () => [...activityLogs],
};
