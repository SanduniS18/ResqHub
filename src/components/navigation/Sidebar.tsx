import React from 'react';
import { NavLink } from 'react-router-dom';
import { LogOut, X } from 'lucide-react';
import { Logo } from '../common/Logo';
import { ROUTES } from '../../routes/routePaths';

export interface SidebarItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

export interface SidebarProps {
  items: SidebarItem[];
  footerContent?: React.ReactNode;
  onLogout?: () => void;
  isOpen?: boolean;
  onClose?: () => void;
  portalLabel?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  items,
  footerContent,
  onLogout,
  isOpen = false,
  onClose,
  portalLabel,
}) => {
  const sidebarBody = (
    <div className="flex h-full w-[256px] flex-col border-r border-[#E2E9E4] bg-white">
      <div className="flex h-[72px] items-center justify-between border-b border-[#E2E9E4] px-5">
        <div className="flex flex-col">
          <Logo to={ROUTES.HOME} />
          {portalLabel && (
            <span className="mt-0.5 pl-[46px] text-[10px] font-semibold uppercase tracking-wider text-[#238B68]">
              {portalLabel}
            </span>
          )}
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#6B7770] hover:bg-[#E9F5EF] lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Sidebar navigation">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#E9F5EF] text-[#176B52]'
                    : 'text-[#495750] hover:bg-[#F7F9F7] hover:text-[#176B52]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`h-[18px] w-[18px] shrink-0 ${
                        isActive ? 'text-[#176B52]' : 'text-[#6B7770] group-hover:text-[#176B52]'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span className="ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#176B52] px-1.5 text-[10px] font-semibold text-white">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-[#E2E9E4] p-3 space-y-2">
        {footerContent}
        {onLogout && (
          <button
            type="button"
            onClick={onLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#DC4545] transition-colors hover:bg-[#FCEEEE]"
          >
            <LogOut className="h-[18px] w-[18px]" />
            <span>Logout</span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-20 lg:flex">
        {sidebarBody}
      </aside>

      {/* Mobile drawer sidebar */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 flex lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-[#10241C]/45 backdrop-blur-[1px]"
            onClick={onClose}
          />
          <div className="relative z-50 flex h-full">{sidebarBody}</div>
        </div>
      )}
    </>
  );
};
