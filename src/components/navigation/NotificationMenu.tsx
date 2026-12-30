import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, CheckCheck, Heart, PawPrint, Users, ShieldCheck } from 'lucide-react';
import { useNotifications, type NotificationItem } from '../../context/NotificationContext';
import { formatRelativeTime } from '../../utils/formatDate';
import { ROUTES } from '../../routes/routePaths';

function getNotificationIcon(type: NotificationItem['type']) {
  switch (type) {
    case 'rescue':
      return <PawPrint className="h-4 w-4 text-[#176B52]" />;
    case 'adoption':
      return <Heart className="h-4 w-4 text-[#238B68]" />;
    case 'volunteer':
      return <Users className="h-4 w-4 text-[#1F5F99]" />;
    case 'donation':
      return <ShieldCheck className="h-4 w-4 text-[#9A6810]" />;
    default:
      return <Bell className="h-4 w-4 text-[#6B7770]" />;
  }
}

export const NotificationMenu: React.FC = () => {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E9E4] bg-white text-[#26352E] transition-colors hover:border-[#176B52] hover:bg-[#E9F5EF] hover:text-[#176B52]"
        aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#DC4545] px-1 text-[10px] font-semibold text-white ring-2 ring-white">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="animate-fade-in absolute right-0 mt-2 w-80 sm:w-96 overflow-hidden rounded-2xl border border-[#E2E9E4] bg-white shadow-xl z-40">
          <div className="flex items-center justify-between border-b border-[#E2E9E4] px-4 py-3">
            <div>
              <h3 className="text-sm font-semibold text-[#26352E]">Notifications</h3>
              <p className="text-xs text-[#6B7770]">{unreadCount} unread updates</p>
            </div>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllAsRead}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#176B52] hover:underline"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                Mark all read
              </button>
            )}
          </div>

          <div className="max-h-80 divide-y divide-[#E2E9E4] overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-[#6B7770]">
                You are all caught up!
              </p>
            ) : (
              notifications.slice(0, 5).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => markAsRead(item.id)}
                  className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-[#F7F9F7] ${
                    !item.isRead ? 'bg-[#E9F5EF]/45' : ''
                  }`}
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E9F5EF]">
                    {getNotificationIcon(item.type)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-medium text-[#26352E]">{item.title}</p>
                      {!item.isRead && (
                        <span className="h-2 w-2 shrink-0 rounded-full bg-[#176B52]" />
                      )}
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-xs text-[#6B7770]">{item.message}</p>
                    <p className="mt-1 text-[11px] text-[#8E9B94]">
                      {formatRelativeTime(item.createdAt)}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>

          <div className="border-t border-[#E2E9E4] bg-[#F7F9F7] px-4 py-2.5 text-center">
            <Link
              to={ROUTES.NOTIFICATIONS}
              onClick={() => setOpen(false)}
              className="text-xs font-semibold text-[#176B52] hover:underline"
            >
              View All Notifications
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
