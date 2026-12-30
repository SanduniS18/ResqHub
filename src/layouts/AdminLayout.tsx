import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BadgeCheck,
  ClipboardList,
  ScanSearch,
  Users,
  Flag,
  BarChart3,
  Activity,
  User,
  Settings,
  Menu,
  Search,
  ShieldCheck,
  ChevronDown,
  Building2,
} from 'lucide-react';
import { Sidebar, type SidebarItem } from '../components/navigation/Sidebar';
import { MobileNavigation } from '../components/navigation/MobileNavigation';
import { NotificationMenu } from '../components/navigation/NotificationMenu';
import { useAuth } from '../hooks/useAuth';
import { ROUTES } from '../routes/routePaths';

const adminSidebarItems: SidebarItem[] = [
  { label: 'Administrator Overview', to: ROUTES.ADMIN_DASHBOARD, icon: LayoutDashboard },
  { label: 'Organization Verification', to: ROUTES.ADMIN_VERIFICATION, icon: BadgeCheck, badge: 3 },
  { label: 'Rescue Case Monitoring', to: ROUTES.ADMIN_RESCUES, icon: ClipboardList },
  { label: 'AI Validation Review', to: ROUTES.ADMIN_AI_REVIEW, icon: ScanSearch, badge: 3 },
  { label: 'User Management', to: ROUTES.ADMIN_USERS, icon: Users },
  { label: 'Content Moderation', to: ROUTES.ADMIN_MODERATION, icon: Flag, badge: 2 },
  { label: 'Platform Reports', to: ROUTES.ADMIN_DASHBOARD, icon: BarChart3 },
  { label: 'System Activity', to: ROUTES.ADMIN_ACTIVITY_LOGS, icon: Activity },
  { label: 'Administrator Profile', to: ROUTES.PROFILE, icon: User },
  { label: 'Settings', to: ROUTES.ADMIN_SETTINGS, icon: Settings },
];

const adminMobileItems = [
  { label: 'Overview', to: ROUTES.ADMIN_DASHBOARD, icon: LayoutDashboard },
  { label: 'Verify', to: ROUTES.ADMIN_VERIFICATION, icon: BadgeCheck },
  { label: 'AI Review', to: ROUTES.ADMIN_AI_REVIEW, icon: ScanSearch },
];

function getAdminPageTitle(pathname: string): string {
  if (pathname.includes('organization-verification')) return 'Organization Verification';
  if (pathname.includes('rescue-monitoring')) return 'Rescue Case Monitoring';
  if (pathname.includes('ai-review')) return 'AI Validation Review';
  if (pathname.includes('users')) return 'User Management';
  if (pathname.includes('content-moderation')) return 'Content Moderation';
  if (pathname.includes('activity-logs')) return 'System Activity';
  if (pathname.includes('settings')) return 'Administrator Settings';
  return 'Administrator Overview';
}

export const AdminLayout: React.FC = () => {
  const { logout, switchDemoRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F9F7]">
      <Sidebar
        items={adminSidebarItems}
        portalLabel="Admin Governance"
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={() => {
          logout();
          navigate(ROUTES.HOME);
        }}
        footerContent={
          <div className="flex items-center gap-3 rounded-xl border border-[#E2E9E4] bg-[#F7F9F7] px-3 py-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#176B52] text-white">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-[#26352E]">System Admin</p>
              <p className="truncate text-[11px] text-[#6B7770]">admin@resqhub.lk</p>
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
              {getAdminPageTitle(location.pathname)}
            </h2>
          </div>

          <div className="hidden max-w-md flex-1 md:block">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7770]" />
              <input
                type="search"
                placeholder="Search users, organizations, or cases..."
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
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#176B52] text-xs font-bold text-white">
                  AD
                </span>
                <span className="hidden text-sm font-medium text-[#26352E] sm:inline">
                  Administrator
                </span>
                <ChevronDown className="h-4 w-4 text-[#6B7770]" />
              </button>
              {menuOpen && (
                <div className="animate-fade-in absolute right-0 mt-2 w-60 rounded-2xl border border-[#E2E9E4] bg-white p-1.5 shadow-xl z-40">
                  <Link
                    to={ROUTES.ADMIN_SETTINGS}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#26352E] hover:bg-[#E9F5EF] hover:text-[#176B52]"
                  >
                    <Settings className="h-4 w-4" /> Settings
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
                      switchDemoRole('ORGANIZATION');
                      setMenuOpen(false);
                      navigate(ROUTES.ORG_DASHBOARD);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#26352E] hover:bg-[#E9F5EF] hover:text-[#176B52]"
                  >
                    <Building2 className="h-4 w-4" /> Switch to Org Demo
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1320px] flex-1 px-4 pb-24 pt-6 sm:px-6 lg:px-8 lg:pb-10">
          <Outlet />
        </main>
      </div>

      <MobileNavigation items={adminMobileItems} onOpenMore={() => setSidebarOpen(true)} />
    </div>
  );
};
