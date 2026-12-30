import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import type { UserRole } from '../types/auth.types';
import { useAuth } from '../hooks/useAuth';
import { ROUTES } from './routePaths';

export interface RoleBasedRouteProps {
  allowedRoles: UserRole[];
}

export const RoleBasedRoute: React.FC<RoleBasedRouteProps> = ({ allowedRoles }) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    const fallback =
      user.role === 'ADMIN'
        ? ROUTES.ADMIN_DASHBOARD
        : user.role === 'ORGANIZATION'
          ? ROUTES.ORG_DASHBOARD
          : ROUTES.DASHBOARD;
    return <Navigate to={fallback} replace />;
  }

  return <Outlet />;
};
