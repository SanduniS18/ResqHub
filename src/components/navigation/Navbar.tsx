import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ChevronDown, LogOut, Menu, Shield, User, X, Building2, LayoutDashboard } from 'lucide-react';
import { Logo } from '../common/Logo';
import { Button } from '../ui/Button';
import { NotificationMenu } from './NotificationMenu';
import { useAuth } from '../../hooks/useAuth';
import { ROUTES } from '../../routes/routePaths';

const navLinks = [
  { label: 'Home', to: ROUTES.HOME },
  { label: 'Report an Animal', to: ROUTES.REPORT_ANIMAL },
  { label: 'Rescue Cases', to: ROUTES.MY_REPORTS },
  { label: 'Adopt an Animal', to: ROUTES.ADOPTION_LIST },
  { label: 'Volunteer', to: ROUTES.VOLUNTEER_EVENTS },
  { label: 'Donations', to: ROUTES.DONATION_CAMPAIGNS },
];

export const Navbar: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const dashboardRoute =
    user?.role === 'ADMIN'
      ? ROUTES.ADMIN_DASHBOARD
      : user?.role === 'ORGANIZATION'
        ? ROUTES.ORG_DASHBOARD
        : ROUTES.DASHBOARD;

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    setMobileOpen(false);
    navigate(ROUTES.HOME);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E9E4] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <Logo to={ROUTES.HOME} />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === ROUTES.HOME}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#E9F5EF] text-[#176B52]'
                    : 'text-[#26352E] hover:bg-[#F7F9F7] hover:text-[#176B52]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          {isAuthenticated && user ? (
            <>
              <NotificationMenu />
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  className="flex items-center gap-2.5 rounded-xl border border-[#E2E9E4] bg-white py-1.5 pl-1.5 pr-3 transition-colors hover:border-[#176B52]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#176B52] text-xs font-semibold text-white">
                    {user.fullName
                      .split(' ')
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('')
                      .toUpperCase()}
                  </span>
                  <span className="max-w-[130px] truncate text-sm font-medium text-[#26352E]">
                    {user.fullName.split(' ')[0]}
                  </span>
                  <ChevronDown className="h-4 w-4 text-[#6B7770]" />
                </button>

                {profileOpen && (
                  <div className="animate-fade-in absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-[#E2E9E4] bg-white p-1.5 shadow-xl">
                    <div className="border-b border-[#E2E9E4] px-3 py-2.5">
                      <p className="truncate text-sm font-semibold text-[#26352E]">{user.fullName}</p>
                      <p className="truncate text-xs text-[#6B7770]">{user.email}</p>
                    </div>
                    <div className="py-1">
                      <Link
                        to={dashboardRoute}
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#26352E] hover:bg-[#E9F5EF] hover:text-[#176B52]"
                      >
                        <LayoutDashboard className="h-4 w-4" />
                        Dashboard
                      </Link>
                      <Link
                        to={ROUTES.PROFILE}
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#26352E] hover:bg-[#E9F5EF] hover:text-[#176B52]"
                      >
                        <User className="h-4 w-4" />
                        My Profile
                      </Link>
                      <Link
                        to={ROUTES.ORG_DASHBOARD}
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#26352E] hover:bg-[#E9F5EF] hover:text-[#176B52]"
                      >
                        <Building2 className="h-4 w-4" />
                        Organization Portal
                      </Link>
                      <Link
                        to={ROUTES.ADMIN_DASHBOARD}
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#26352E] hover:bg-[#E9F5EF] hover:text-[#176B52]"
                      >
                        <Shield className="h-4 w-4" />
                        Admin Portal
                      </Link>
                    </div>
                    <div className="border-t border-[#E2E9E4] pt-1">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-[#DC4545] hover:bg-[#FCEEEE]"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate(ROUTES.LOGIN)}>
                Login
              </Button>
              <Button size="sm" onClick={() => navigate(ROUTES.REGISTER)}>
                Register
              </Button>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          {isAuthenticated && <NotificationMenu />}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E9E4] text-[#26352E] hover:bg-[#E9F5EF]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="animate-fade-in border-t border-[#E2E9E4] bg-white px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === ROUTES.HOME}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-[#E9F5EF] text-[#176B52]'
                      : 'text-[#26352E] hover:bg-[#F7F9F7]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 border-t border-[#E2E9E4] pt-4">
            {isAuthenticated && user ? (
              <div className="flex flex-col gap-2">
                <Button
                  variant="secondary"
                  fullWidth
                  onClick={() => {
                    setMobileOpen(false);
                    navigate(dashboardRoute);
                  }}
                >
                  Open Dashboard
                </Button>
                <Button variant="outline" fullWidth onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => {
                    setMobileOpen(false);
                    navigate(ROUTES.LOGIN);
                  }}
                >
                  Login
                </Button>
                <Button
                  fullWidth
                  onClick={() => {
                    setMobileOpen(false);
                    navigate(ROUTES.REGISTER);
                  }}
                >
                  Register
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
