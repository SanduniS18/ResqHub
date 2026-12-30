import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  ClipboardList,
  PawPrint,
  Heart,
  FileCheck2,
  Users,
  CalendarCheck,
  HandHeart,
  Receipt,
  Building2,
  Settings,
  Menu,
  Search,
  BadgeCheck,
  ChevronDown,
  User,
  Shield,
} from 'lucide-react';
import { Sidebar, type SidebarItem } from '../components/navigation/Sidebar';
import { MobileNavigation } from '../components/navigation/MobileNavigation';
import { NotificationMenu } from '../components/navigation/NotificationMenu';
import { useAuth } from '../hooks/useAuth';
import { ROUTES } from '../routes/routePaths';

const orgSidebarItems: SidebarItem[] = [
  { label: 'Organization Overview', to: ROUTES.ORG_DASHBOARD, icon: LayoutDashboard },
  { label: 'Rescue Cases', to: ROUTES.ORG_RESCUE_CASES, icon: ClipboardList, badge: 4 },
  { label: 'Animal Management', to: ROUTES.ORG_ANIMALS, icon: PawPrint },
  { label: 'Adoption Listings', to: ROUTES.ORG_ADOPTION_LISTINGS, icon: Heart },
  { label: 'Adoption Applications', to: ROUTES.ORG_ADOPTION_APPLICATIONS, icon: FileCheck2, badge: 3 },
  { label: 'Volunteer Events', to: ROUTES.ORG_VOLUNTEERS, icon: Users },
  { label: 'Volunteer Registrations', to: ROUTES.ORG_VOLUNTEER_REGISTRATIONS, icon: CalendarCheck },
  { label: 'Donation Campaigns', to: ROUTES.ORG_CAMPAIGNS, icon: HandHeart },
  { label: 'Donation Records', to: ROUTES.ORG_DONATION_RECORDS, icon: Receipt },
  { label: 'Organization Profile', to: ROUTES.ORG_PROFILE, icon: Building2 },
  { label: 'Settings', to: ROUTES.SETTINGS, icon: Settings },
];

const orgMobileItems = [
  { label: 'Overview', to: ROUTES.ORG_DASHBOARD, icon: LayoutDashboard },
  { label: 'Rescue Cases', to: ROUTES.ORG_RESCUE_CASES, icon: ClipboardList },
  { label: 'Animals', to: ROUTES.ORG_ANIMALS, icon: PawPrint },
];

function getOrgPageTitle(pathname: string): string {
  if (pathname.includes('rescue-cases')) return 'Rescue Cases';
  if (pathname.includes('animals')) return 'Animal Management';
  if (pathname.includes('adoption-listings')) return 'Adoption Listings';
  if (pathname.includes('adoption-applications')) return 'Adoption Applications';
  if (pathname.includes('volunteer-registrations')) return 'Volunteer Registrations';
  if (pathname.includes('volunteers')) return 'Volunteer Events';
  if (pathname.includes('donation-campaigns')) return 'Donation Campaigns';
  if (pathname.includes('donation-records')) return 'Donation Records';
  if (pathname.includes('profile')) return 'Organization Profile';
  return 'Organization Overview';
}

export const OrganizationLayout: React.FC = () => {
  const { user, logout, switchDemoRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const orgName = user?.organizationName || 'Human Society – UOK';
  const isVerified = user?.organizationVerified !== false;

  return (
    <div className="min-h-screen bg-[#F7F9F7]">
      <Sidebar
        items={orgSidebarItems}
        portalLabel="Organization Portal"
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={() => {
          logout();
          navigate(ROUTES.HOME);
        }}
        footerContent={
          <div className="flex items-center gap-3 rounded-xl border border-[#E2E9E4] bg-[#F7F9F7] px-3 py-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#176B52] text-xs font-bold text-white">
              HS
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-[#26352E]">{orgName}</p>
              <span
                className={`mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium ${
                  isVerified ? 'text-[#238B68]' : 'text-[#D99A27]'
                }`}
              >
                <BadgeCheck className="h-3.5 w-3.5" />
                {isVerified ? 'Verified Organization' : 'Pending Verification'}
              </span>
            </div>
          </div>
        }
      />

      <div className="flex min-h-screen flex-col lg:pl-[256px]">
        <header className="sticky top-0 z-10 flex h-[72px] items-center justify-between gap-4 border-b border-[#E2E9E4] bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E9E4] text-[#26352E] hover:bg-[#E9F5EF] lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h2 className="truncate text-lg font-semibold text-[#26352E]">
              {getOrgPageTitle(location.pathname)}
            </h2>
          </div>

          <div className="hidden max-w-md flex-1 md:block">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7770]" />
              <input
                type="search"
                placeholder="Search cases, animals..."
                className="h-10 w-full rounded-xl border border-[#E2E9E4] bg-[#F7F9F7] pl-10 pr-4 text-sm text-[#26352E] placeholder:text-[#8E9B94] focus:border-[#176B52] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#176B52]/10"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <NotificationMenu />
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((p) => !p)}
                className="flex items-center gap-2.5 rounded-xl border border-[#E2E9E4] bg-white py-1.5 pl-1.5 pr-3 hover:border-[#176B52]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E9F5EF] text-xs font-bold text-[#176B52]">
                  HS
                </span>
                <span className="hidden max-w-[140px] truncate text-sm font-medium text-[#26352E] sm:inline">
                  {orgName}
                </span>
                <ChevronDown className="h-4 w-4 text-[#6B7770]" />
              </button>
              {menuOpen && (
                <div className="animate-fade-in absolute right-0 mt-2 w-60 rounded-2xl border border-[#E2E9E4] bg-white p-1.5 shadow-xl z-40">
                  <Link
                    to={ROUTES.ORG_PROFILE}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#26352E] hover:bg-[#E9F5EF] hover:text-[#176B52]"
                  >
                    <Building2 className="h-4 w-4" /> Organization Profile
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      switchDemoRole('PUBLIC_USER');
                      setMenuOpen(false);
                      navigate(ROUTES.DASHBOARD);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#26352E] hover:bg-[#E9F5EF] hover:text-[#176B52]"
                  >
                    <User className="h-4 w-4" /> Switch to Public Demo
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      switchDemoRole('ADMIN');
                      setMenuOpen(false);
                      navigate(ROUTES.ADMIN_DASHBOARD);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#26352E] hover:bg-[#E9F5EF] hover:text-[#176B52]"
                  >
                    <Shield className="h-4 w-4" /> Switch to Admin Demo
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 pb-24 pt-6 sm:px-6 lg:px-8 lg:pb-10">
          <Outlet />
        </main>
      </div>

      <MobileNavigation items={orgMobileItems} onOpenMore={() => setSidebarOpen(true)} />
    </div>
  );
};
