import React from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { PageHeader } from '../../../components/common/PageHeader';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { EmptyState } from '../../../components/common/EmptyState';
import { useNotifications } from '../../../context/NotificationContext';
import { formatRelativeTime } from '../../../utils/formatDate';

export const NotificationsPage: React.FC = () => {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        subtitle={`You have ${unreadCount} unread notification(s).`}
        actions={
          unreadCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              leftIcon={<CheckCheck className="h-4 w-4" />}
              onClick={markAllAsRead}
            >
              Mark All Read
            </Button>
          )
        }
      />

      {notifications.length === 0 ? (
        <EmptyState
          icon={<Bell className="h-6 w-6" />}
          title="No notifications yet"
          description="Updates about rescue cases, adoptions, volunteer events, and verified donations will appear here."
        />
      ) : (
        <Card padding="none" className="divide-y divide-[#E2E9E4] overflow-hidden">
          {notifications.map((item) => (
            <div
              key={item.id}
              onClick={() => markAsRead(item.id)}
              className={`flex cursor-pointer items-start justify-between gap-4 p-5 transition-colors hover:bg-[#F7F9F7] ${
                !item.isRead ? 'bg-[#E9F5EF]/45' : 'bg-white'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  {!item.isRead && <span className="h-2 w-2 rounded-full bg-[#176B52]" />}
                  <h3 className="text-sm font-semibold text-[#26352E]">{item.title}</h3>
                </div>
                <p className="text-sm text-[#495750]">{item.message}</p>
                <p className="text-xs text-[#738078]">{formatRelativeTime(item.createdAt)}</p>
              </div>
              {!item.isRead && (
                <Button variant="ghost" size="sm">
                  Mark read
                </Button>
              )}
            </div>
          ))}
        </Card>
      )}
    </div>
  );
};
