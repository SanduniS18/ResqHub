import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { PublicLayout } from '../layouts/PublicLayout';
import { UserDashboardLayout } from '../layouts/UserDashboardLayout';
import { OrganizationLayout } from '../layouts/OrganizationLayout';
import { AdminLayout } from '../layouts/AdminLayout';
import { ROUTES } from './routePaths';

// Public pages
import { HomePage } from '../features/public/pages/HomePage';
import { AboutPage } from '../features/public/pages/AboutPage';
import { ContactPage } from '../features/public/pages/ContactPage';
import { NotFoundPage } from '../features/public/pages/NotFoundPage';

// Auth pages
import { LoginPage } from '../features/auth/pages/LoginPage';
import { RegisterPage } from '../features/auth/pages/RegisterPage';
import { OrganizationRegisterPage } from '../features/auth/pages/OrganizationRegisterPage';
import { ForgotPasswordPage } from '../features/auth/pages/ForgotPasswordPage';
import { VerifyEmailPage } from '../features/auth/pages/VerifyEmailPage';

// User dashboard & core features
import { UserDashboardPage } from '../features/dashboard/pages/UserDashboardPage';
import { ReportAnimalPage } from '../features/rescue/pages/ReportAnimalPage';
import { MyReportsPage } from '../features/rescue/pages/MyReportsPage';
import { RescueDetailsPage } from '../features/rescue/pages/RescueDetailsPage';
import { AdoptionListPage } from '../features/adoption/pages/AdoptionListPage';
import { AnimalDetailsPage } from '../features/adoption/pages/AnimalDetailsPage';
import { AdoptionApplicationPage } from '../features/adoption/pages/AdoptionApplicationPage';
import { MyApplicationsPage } from '../features/adoption/pages/MyApplicationsPage';
import { VolunteerEventsPage } from '../features/volunteer/pages/VolunteerEventsPage';
import { EventDetailsPage } from '../features/volunteer/pages/EventDetailsPage';
import { MyVolunteerActivitiesPage } from '../features/volunteer/pages/MyVolunteerActivitiesPage';
import { DonationCampaignsPage } from '../features/donations/pages/DonationCampaignsPage';
import { CampaignDetailsPage } from '../features/donations/pages/CampaignDetailsPage';
import { MyDonationsPage } from '../features/donations/pages/MyDonationsPage';
import { NotificationsPage } from '../features/notifications/pages/NotificationsPage';
import { ProfilePage } from '../features/profile/pages/ProfilePage';
import { SettingsPage } from '../features/profile/pages/SettingsPage';

// Organization pages
import { OrganizationDashboardPage } from '../features/organization/pages/OrganizationDashboardPage';
import { OrganizationRescueCasesPage } from '../features/organization/pages/OrganizationRescueCasesPage';
import { AnimalManagementPage } from '../features/organization/pages/AnimalManagementPage';
import { AdoptionManagementPage } from '../features/organization/pages/AdoptionManagementPage';
import { AdoptionApplicationsPage } from '../features/organization/pages/AdoptionApplicationsPage';
import { VolunteerManagementPage } from '../features/organization/pages/VolunteerManagementPage';
import { DonationCampaignManagementPage } from '../features/organization/pages/DonationCampaignManagementPage';
import { DonationRecordsPage } from '../features/organization/pages/DonationRecordsPage';
import { OrganizationProfilePage } from '../features/organization/pages/OrganizationProfilePage';

// Admin pages
import { AdminDashboardPage } from '../features/admin/pages/AdminDashboardPage';
import { OrganizationVerificationPage } from '../features/admin/pages/OrganizationVerificationPage';
import { RescueMonitoringPage } from '../features/admin/pages/RescueMonitoringPage';
import { AIReviewPage } from '../features/admin/pages/AIReviewPage';
import { UserManagementPage } from '../features/admin/pages/UserManagementPage';
import { ContentModerationPage } from '../features/admin/pages/ContentModerationPage';
import { ActivityLogsPage } from '../features/admin/pages/ActivityLogsPage';
import { AdminSettingsPage } from '../features/admin/pages/AdminSettingsPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Auth routes (split-screen layout) */}
      <Route path={ROUTES.LOGIN} element={<LoginPage />} />
      <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
      <Route path={ROUTES.ORGANIZATION_REGISTER} element={<OrganizationRegisterPage />} />
      <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
      <Route path={ROUTES.VERIFY_EMAIL} element={<VerifyEmailPage />} />

      {/* Public pages */}
      <Route element={<PublicLayout />}>
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.ABOUT} element={<AboutPage />} />
        <Route path={ROUTES.CONTACT} element={<ContactPage />} />
      </Route>

      {/* Public User Dashboard & Core Workflow Pages */}
      <Route element={<UserDashboardLayout />}>
        <Route path={ROUTES.DASHBOARD} element={<UserDashboardPage />} />
        <Route path={ROUTES.REPORT_ANIMAL} element={<ReportAnimalPage />} />
        <Route path={ROUTES.MY_REPORTS} element={<MyReportsPage />} />
        <Route path={ROUTES.RESCUE_DETAILS} element={<RescueDetailsPage />} />
        <Route path={ROUTES.ADOPTION_LIST} element={<AdoptionListPage />} />
        <Route path={ROUTES.ANIMAL_DETAILS} element={<AnimalDetailsPage />} />
        <Route path={ROUTES.ADOPTION_APPLY} element={<AdoptionApplicationPage />} />
        <Route path={ROUTES.MY_APPLICATIONS} element={<MyApplicationsPage />} />
        <Route path={ROUTES.VOLUNTEER_EVENTS} element={<VolunteerEventsPage />} />
        <Route path={ROUTES.EVENT_DETAILS} element={<EventDetailsPage />} />
        <Route path={ROUTES.MY_VOLUNTEER_ACTIVITIES} element={<MyVolunteerActivitiesPage />} />
        <Route path={ROUTES.DONATION_CAMPAIGNS} element={<DonationCampaignsPage />} />
        <Route path={ROUTES.CAMPAIGN_DETAILS} element={<CampaignDetailsPage />} />
        <Route path={ROUTES.MY_DONATIONS} element={<MyDonationsPage />} />
        <Route path={ROUTES.NOTIFICATIONS} element={<NotificationsPage />} />
        <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
        <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
      </Route>

      {/* Organization Portal */}
      <Route element={<OrganizationLayout />}>
        <Route path={ROUTES.ORG_DASHBOARD} element={<OrganizationDashboardPage />} />
        <Route path={ROUTES.ORG_RESCUE_CASES} element={<OrganizationRescueCasesPage />} />
        <Route path={ROUTES.ORG_ANIMALS} element={<AnimalManagementPage />} />
        <Route path={ROUTES.ORG_ADOPTION_LISTINGS} element={<AdoptionManagementPage />} />
        <Route path={ROUTES.ORG_ADOPTION_APPLICATIONS} element={<AdoptionApplicationsPage />} />
        <Route path={ROUTES.ORG_VOLUNTEERS} element={<VolunteerManagementPage />} />
        <Route path={ROUTES.ORG_VOLUNTEER_REGISTRATIONS} element={<VolunteerManagementPage />} />
        <Route path={ROUTES.ORG_CAMPAIGNS} element={<DonationCampaignManagementPage />} />
        <Route path={ROUTES.ORG_DONATION_RECORDS} element={<DonationRecordsPage />} />
        <Route path={ROUTES.ORG_PROFILE} element={<OrganizationProfilePage />} />
      </Route>

      {/* Administrator Portal */}
      <Route element={<AdminLayout />}>
        <Route path={ROUTES.ADMIN_DASHBOARD} element={<AdminDashboardPage />} />
        <Route path={ROUTES.ADMIN_VERIFICATION} element={<OrganizationVerificationPage />} />
        <Route path={ROUTES.ADMIN_RESCUES} element={<RescueMonitoringPage />} />
        <Route path={ROUTES.ADMIN_AI_REVIEW} element={<AIReviewPage />} />
        <Route path={ROUTES.ADMIN_USERS} element={<UserManagementPage />} />
        <Route path={ROUTES.ADMIN_MODERATION} element={<ContentModerationPage />} />
        <Route path={ROUTES.ADMIN_ACTIVITY_LOGS} element={<ActivityLogsPage />} />
        <Route path={ROUTES.ADMIN_SETTINGS} element={<AdminSettingsPage />} />
      </Route>

      {/* 404 Fallback */}
      <Route element={<PublicLayout />}>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};
