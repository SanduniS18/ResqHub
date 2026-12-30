export const ROUTES = {
  // Public
  HOME: '/',
  ABOUT: '/about',
  CONTACT: '/contact',

  // Auth
  LOGIN: '/login',
  REGISTER: '/register',
  ORGANIZATION_REGISTER: '/register/organization',
  FORGOT_PASSWORD: '/forgot-password',
  VERIFY_EMAIL: '/verify-email',

  // Public User Dashboard & Features
  DASHBOARD: '/dashboard',
  REPORT_ANIMAL: '/rescue/report',
  MY_REPORTS: '/rescue/my-reports',
  RESCUE_DETAILS: '/rescue/:id',
  ADOPTION_LIST: '/adoption',
  ANIMAL_DETAILS: '/adoption/:id',
  ADOPTION_APPLY: '/adoption/:id/apply',
  MY_APPLICATIONS: '/adoption/my-applications',
  VOLUNTEER_EVENTS: '/volunteer',
  EVENT_DETAILS: '/volunteer/:id',
  MY_VOLUNTEER_ACTIVITIES: '/volunteer/my-activities',
  DONATION_CAMPAIGNS: '/donations',
  CAMPAIGN_DETAILS: '/donations/:id',
  MY_DONATIONS: '/donations/my-donations',
  NOTIFICATIONS: '/notifications',
  PROFILE: '/profile',
  SETTINGS: '/settings',

  // Organization Portal
  ORG_DASHBOARD: '/organization/dashboard',
  ORG_RESCUE_CASES: '/organization/rescue-cases',
  ORG_ANIMALS: '/organization/animals',
  ORG_ADOPTION_LISTINGS: '/organization/adoption-listings',
  ORG_ADOPTION_APPLICATIONS: '/organization/adoption-applications',
  ORG_VOLUNTEERS: '/organization/volunteers',
  ORG_VOLUNTEER_REGISTRATIONS: '/organization/volunteer-registrations',
  ORG_CAMPAIGNS: '/organization/donation-campaigns',
  ORG_DONATION_RECORDS: '/organization/donation-records',
  ORG_PROFILE: '/organization/profile',

  // Admin Portal
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_VERIFICATION: '/admin/organization-verification',
  ADMIN_RESCUES: '/admin/rescue-monitoring',
  ADMIN_AI_REVIEW: '/admin/ai-review',
  ADMIN_USERS: '/admin/users',
  ADMIN_MODERATION: '/admin/content-moderation',
  ADMIN_ACTIVITY_LOGS: '/admin/activity-logs',
  ADMIN_SETTINGS: '/admin/settings',
} as const;

export const getRescueDetailsPath = (id: string) => `/rescue/${id}`;
export const getAnimalDetailsPath = (id: string) => `/adoption/${id}`;
export const getAdoptionApplyPath = (id: string) => `/adoption/${id}/apply`;
export const getEventDetailsPath = (id: string) => `/volunteer/${id}`;
export const getCampaignDetailsPath = (id: string) => `/donations/${id}`;
