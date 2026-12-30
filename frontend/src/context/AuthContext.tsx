import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import type {
  AuthUser,
  LoginCredentials,
  OrganizationRegisterPayload,
  RegisterPayload,
  UserRole,
} from '../types/auth.types';

export interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<AuthUser>;
  register: (payload: RegisterPayload) => Promise<AuthUser>;
  registerOrganization: (payload: OrganizationRegisterPayload) => Promise<AuthUser>;
  logout: () => void;
  updateUser: (updates: Partial<AuthUser>) => void;
  switchDemoRole: (role: UserRole) => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_USER_KEY = 'resqhub_user';
const STORAGE_TOKEN_KEY = 'resqhub_token';

const DEMO_USERS: Record<UserRole, AuthUser> = {
  PUBLIC_USER: {
    id: 'usr-001',
    fullName: 'Sanduni Sathsarani',
    email: 'sanduni@resqhub.lk',
    phoneNumber: '+94 77 412 8890',
    district: 'Gampaha',
    role: 'PUBLIC_USER',
    status: 'ACTIVE',
    emailVerified: true,
    createdAt: '2026-08-14T09:15:00Z',
  },
  ORGANIZATION: {
    id: 'usr-org-001',
    fullName: 'Harshana Rathnayaka',
    email: 'contact@humansocietyuok.lk',
    phoneNumber: '+94 11 290 4412',
    district: 'Gampaha',
    role: 'ORGANIZATION',
    status: 'ACTIVE',
    emailVerified: true,
    organizationId: 'org-001',
    organizationName: 'Human Society – UOK',
    organizationVerified: true,
    createdAt: '2026-07-08T10:00:00Z',
  },
  ADMIN: {
    id: 'usr-admin-001',
    fullName: 'Platform Administrator',
    email: 'admin@resqhub.lk',
    phoneNumber: '+94 11 290 3900',
    district: 'Colombo',
    role: 'ADMIN',
    status: 'ACTIVE',
    emailVerified: true,
    createdAt: '2026-06-01T08:00:00Z',
  },
};

function readStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_USER_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => readStoredUser());
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(STORAGE_TOKEN_KEY));
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user && token) {
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
      localStorage.setItem(STORAGE_TOKEN_KEY, token);
    } else {
      localStorage.removeItem(STORAGE_USER_KEY);
      localStorage.removeItem(STORAGE_TOKEN_KEY);
    }
  }, [user, token]);

  const login = useCallback(async (credentials: LoginCredentials): Promise<AuthUser> => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 450));

    const emailLower = credentials.email.trim().toLowerCase();
    let loggedIn: AuthUser;
    if (emailLower.includes('admin')) {
      loggedIn = { ...DEMO_USERS.ADMIN, email: credentials.email.trim() };
    } else if (emailLower.includes('org') || emailLower.includes('society') || emailLower.includes('sanctuary')) {
      loggedIn = { ...DEMO_USERS.ORGANIZATION, email: credentials.email.trim() };
    } else {
      loggedIn = {
        ...DEMO_USERS.PUBLIC_USER,
        email: credentials.email.trim(),
        fullName:
          emailLower === DEMO_USERS.PUBLIC_USER.email
            ? DEMO_USERS.PUBLIC_USER.fullName
            : credentials.email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      };
    }

    const demoToken = `demo-jwt-${loggedIn.role.toLowerCase()}-${Date.now()}`;
    setUser(loggedIn);
    setToken(demoToken);
    setIsLoading(false);
    return loggedIn;
  }, []);

  const register = useCallback(async (payload: RegisterPayload): Promise<AuthUser> => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));

    const newUser: AuthUser = {
      id: `usr-${Date.now()}`,
      fullName: payload.fullName.trim(),
      email: payload.email.trim(),
      phoneNumber: payload.phoneNumber.trim(),
      district: payload.district,
      role: 'PUBLIC_USER',
      status: 'ACTIVE',
      emailVerified: false,
      createdAt: new Date().toISOString(),
    };
    setUser(newUser);
    setToken(`demo-jwt-public-${Date.now()}`);
    setIsLoading(false);
    return newUser;
  }, []);

  const registerOrganization = useCallback(
    async (payload: OrganizationRegisterPayload): Promise<AuthUser> => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 600));

      // Newly registered organizations are NEVER auto-verified (BR-01, BR-02)
      const orgUser: AuthUser = {
        id: `usr-org-${Date.now()}`,
        fullName: payload.representativeName.trim(),
        email: payload.representativeEmail.trim(),
        phoneNumber: payload.contactNumber.trim(),
        district: payload.district,
        role: 'ORGANIZATION',
        status: 'PENDING_VERIFICATION',
        emailVerified: false,
        organizationId: `org-${Date.now()}`,
        organizationName: payload.organizationName.trim(),
        organizationVerified: false,
        createdAt: new Date().toISOString(),
      };
      setUser(orgUser);
      setToken(`demo-jwt-org-pending-${Date.now()}`);
      setIsLoading(false);
      return orgUser;
    },
    [],
  );

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
  }, []);

  const updateUser = useCallback((updates: Partial<AuthUser>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : prev));
  }, []);

  const switchDemoRole = useCallback((role: UserRole) => {
    const nextUser = DEMO_USERS[role];
    setUser(nextUser);
    setToken(`demo-jwt-${role.toLowerCase()}-${Date.now()}`);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      isLoading,
      login,
      register,
      registerOrganization,
      logout,
      updateUser,
      switchDemoRole,
    }),
    [user, token, isLoading, login, register, registerOrganization, logout, updateUser, switchDemoRole],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
