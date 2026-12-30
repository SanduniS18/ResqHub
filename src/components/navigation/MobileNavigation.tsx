import React from 'react';
import { NavLink } from 'react-router-dom';
import { Menu } from 'lucide-react';

export interface MobileNavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface MobileNavigationProps {
  items: MobileNavItem[];
  onOpenMore?: () => void;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({ items, onOpenMore }) => {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 flex h-16 items-center justify-around border-t border-[#E2E9E4] bg-white px-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_10px_rgba(23,107,82,0.05)] lg:hidden"
      aria-label="Mobile bottom navigation"
    >
      {items.slice(0, onOpenMore ? 3 : 4).map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium transition-colors ${
                isActive ? 'text-[#176B52]' : 'text-[#6B7770]'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            <span className="truncate">{item.label}</span>
          </NavLink>
        );
      })}
      {onOpenMore && (
        <button
          type="button"
          onClick={onOpenMore}
          className="flex flex-1 flex-col items-center justify-center gap-1 py-1 text-[11px] font-medium text-[#6B7770] hover:text-[#176B52]"
        >
          <Menu className="h-5 w-5" />
          <span>More</span>
        </button>
      )}
    </nav>
  );
};
