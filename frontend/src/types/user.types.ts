import type { AccountStatus, UserRole } from './auth.types';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  district: string;
  role: UserRole;
  status: AccountStatus;
  avatarUrl?: string;
  bio?: string;
  createdAt: string;
  notificationPreferences: {
    rescueUpdates: boolean;
    adoptionUpdates: boolean;
    volunteerEvents: boolean;
    donationReceipts: boolean;
    emailDigest: boolean;
  };
  privacySettings: {
    showNameOnDonations: boolean;
    shareDistrictWithOrgs: boolean;
  };
}

export interface AdminUserRecord {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  district: string;
  status: AccountStatus;
  registeredAt: string;
  reportsCount: number;
}
