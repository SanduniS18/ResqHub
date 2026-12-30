import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  PawPrint,
  ClipboardList,
  Heart,
  FileHeart,
  Users,
  CalendarCheck,
  HandHeart,
  Receipt,
  User,
  Settings,
  HelpCircle,
  Menu,
  Search,
  ChevronDown,
  Building2,
  Shield,
} from 'lucide-react';
import { Sidebar, type SidebarItem } from '../components/navigation/Sidebar';
import { MobileNavigation } from '../components/navigation/MobileNavigation';
import { NotificationMenu } from '../components/navigation/NotificationMenu';
import { useAuth } from '../hooks/useAuth';
import { ROUTES } from '../routes/routePaths';

const userSidebarItems: SidebarItem[] = [
  { label: 'Dashboard', to: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { label: 'Report an Animal', to: ROUTES.REPORT_ANIMAL, icon: PawPrint },
  { label: 'My Rescue Reports', to: ROUTES.MY_REPORTS, icon: ClipboardList },
  { label: 'Adopt an Animal', to: ROUTES.ADOPTION_LIST, icon: Heart },
  { label: 'My Adoption Applications', to: ROUTES.MY_APPLICATIONS, icon: FileHeart },
  { label: 'Volunteer Events', to: ROUTES.VOLUNTEER_EVENTS, icon: Users },
  { label: 'My Volunteer Activities', to: ROUTES.MY_VOLUNTEER_ACTIVITIES, icon: CalendarCheck },
  { label: 'Donations', to: ROUTES.DONATION_CAMPAIGNS, icon: HandHeart },
  { label: 'My Donation History', to: ROUTES.MY_DONATIONS, icon: Receipt },
  { label: 'My Profile', to: ROUTES.PROFILE, icon: User },
  { label: 'Settings', to: ROUTES.SETTINGS, icon: Settings },
];

const mobileItems = [
  { label: 'Home', to: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { label: 'Report', to: ROUTES.REPORT_ANIMAL, icon: PawPrint },
  { label: 'Adopt', to: ROUTES.ADOPTION_LIST, icon: Heart },
];

function getPageTitle(pathname: string): string {
  if (pathname.startsWith('/rescue/report')) return 'Report an Animal';
  if (pathname.startsWith('/rescue/my-reports')) return 'My Rescue Reports';
  if (pathname.startsWith('/rescue/')) return 'Rescue Case Details';
  if (pathname.startsWith('/adoption/my-applications')) return 'My Adoption Applications';
  if (pathname.startsWith('/adoption')) return 'Animal Adoption';
  if (pathname.startsWith('/volunteer/my-activities')) return 'My Volunteer Activities';
  if (pathname.startsWith('/volunteer')) return 'Volunteer Events';
  if (pathname.startsWith('/donations/my-donations')) return 'My Donation History';
  if (pathname.startsWith('/donations')) return 'Donation Campaigns';
  if (pathname.startsWith('/notifications')) return 'Notifications';
  if (pathname.startsWith('/profile')) return 'My Profile';
  if (pathname.startsWith('/settings')) return 'Settings';
  return 'Dashboard';
}

export const UserDashboardLayout: React.FC = () => {
  const { user, logout, switchDemoRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const displayName = user?.fullName || 'Sanduni Sathsarani';
  const initials = displayName
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="min-h-screen bg-[#F7F9F7]">
      <Sidebar
        items={userSidebarItems}
        portalLabel="Public Portal"
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={() => {
          logout();
          navigate(ROUTES.HOME);
        }}
        footerContent={
          <Link
            to={ROUTES.CONTACT}
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#495750] hover:bg-[#F7F9F7] hover:text-[#176B52]"
          >
            <HelpCircle className="h-[18px] w-[18px] text-[#6B7770]" />
            <span>Help and Support</span>
          </Link>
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
              {getPageTitle(location.pathname)}
            </h2>
          </div>

          <div className="hidden max-w-md flex-1 md:block">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7770]" />
              <input
                type="search"
                placeholder="Search ResQHub"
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
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#176B52] text-xs font-semibold text-white">
                  {initials}
                </span>
                <span className="hidden text-sm font-medium text-[#26352E] sm:inline">
                  {displayName.split(' ')[0]}
                </span>
                <ChevronDown className="h-4 w-4 text-[#6B7770]" />
              </button>

              {menuOpen && (
                <div className="animate-fade-in absolute right-0 mt-2 w-60 rounded-2xl border border-[#E2E9E4] bg-white p-1.5 shadow-xl z-40">
                  <div className="border-b border-[#E2E9E4] px-3 py-2">
                    <p className="truncate text-sm font-semibold text-[#26352E]">{displayName}</p>
                    <p className="truncate text-xs text-[#6B7770]">{user?.email || 'sanduni@resqhub.lk'}</p>
                  </div>
                  <Link
                    to={ROUTES.PROFILE}
                    onClick={() => setMenuOpen(false)}
                    className="mt-1 flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#26352E] hover:bg-[#E9F5EF] hover:text-[#176B52]"
                  >
                    <User className="h-4 w-4" /> My Profile
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      switchDemoRole('ORGANIZATION');
                      setMenuOpen(false);
                      navigate(ROUTES.ORG_DASHBOARD);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#26352E] hover:bg-[#E9F5EF] hover:text-[#176B52]"
                  >
                    <Building2 className="h-4 w-4" /> Switch to Org Demo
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

      <MobileNavigation items={mobileItems} onOpenMore={() => setSidebarOpen(true)} />
    </div>
  );
};
