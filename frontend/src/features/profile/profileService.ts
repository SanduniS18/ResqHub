import type { UserProfile } from '../../types/user.types';

let currentProfile: UserProfile = {
  id: 'usr-001',
  fullName: 'Sanduni Sathsarani',
  email: 'sanduni@resqhub.lk',
  phoneNumber: '+94 77 412 8890',
  district: 'Gampaha',
  role: 'PUBLIC_USER',
  status: 'ACTIVE',
  bio: 'Passionate about animal welfare and supporting community rescue coordination in Sri Lanka.',
  createdAt: '2026-08-14T09:15:00Z',
  notificationPreferences: {
    rescueUpdates: true,
    adoptionUpdates: true,
    volunteerEvents: true,
    donationReceipts: true,
    emailDigest: false,
  },
  privacySettings: {
    showNameOnDonations: true,
    shareDistrictWithOrgs: true,
  },
};

export const profileService = {
  getProfile(): UserProfile {
    return { ...currentProfile };
  },
  updateProfile(updates: Partial<UserProfile>): UserProfile {
    currentProfile = { ...currentProfile, ...updates };
    return { ...currentProfile };
  },
};
