import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'rescue' | 'adoption' | 'volunteer' | 'donation' | 'system';
  isRead: boolean;
  createdAt: string;
  link?: string;
}

interface NotificationContextValue {
  notifications: NotificationItem[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  addNotification: (item: Omit<NotificationItem, 'id' | 'createdAt' | 'isRead'>) => void;
  removeNotification: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextValue | undefined>(undefined);

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Rescue Report Assigned',
    message: 'Your rescue report RQ-2026-001 has been assigned to Human Society – UOK.',
    type: 'rescue',
    isRead: false,
    createdAt: '2026-12-22T17:40:00Z',
    link: '/rescue/rq-2026-001',
  },
  {
    id: 'notif-2',
    title: 'Adoption Application Awaiting Review',
    message: 'Your adoption application for Brownie is currently under review by Baw Baw Sanctuary.',
    type: 'adoption',
    isRead: false,
    createdAt: '2026-12-22T12:15:00Z',
    link: '/adoption/my-applications',
  },
  {
    id: 'notif-3',
    title: 'New Volunteer Event Available',
    message: 'Campus Vaccination & Awareness Drive is now open for registrations in Kelaniya.',
    type: 'volunteer',
    isRead: false,
    createdAt: '2026-12-21T09:00:00Z',
    link: '/volunteer/evt-001',
  },
  {
    id: 'notif-4',
    title: 'Donation Receipt Verified',
    message: 'Your LKR 2,500 contribution to Emergency Rescue Medical Fund has been verified.',
    type: 'donation',
    isRead: true,
    createdAt: '2026-12-19T14:25:00Z',
    link: '/donations/my-donations',
  },
];

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.isRead).length,
    [notifications],
  );

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isRead: true } : item)),
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((item) => ({ ...item, isRead: true })));
  }, []);

  const addNotification = useCallback(
    (item: Omit<NotificationItem, 'id' | 'createdAt' | 'isRead'>) => {
      const next: NotificationItem = {
        ...item,
        id: `notif-${Date.now()}`,
        isRead: false,
        createdAt: new Date().toISOString(),
      };
      setNotifications((prev) => [next, ...prev]);
    },
    [],
  );

  const removeNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      notifications,
      unreadCount,
      markAsRead,
      markAllAsRead,
      addNotification,
      removeNotification,
    }),
    [notifications, unreadCount, markAsRead, markAllAsRead, addNotification, removeNotification],
  );

  return (
    <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
  );
};

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}
