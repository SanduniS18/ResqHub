export type UserRole = 'PUBLIC_USER' | 'ORGANIZATION' | 'ADMIN';

export type AccountStatus = 'ACTIVE' | 'SUSPENDED' | 'PENDING_VERIFICATION';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  phoneNumber?: string;
  district?: string;
  role: UserRole;
  status: AccountStatus;
  avatarUrl?: string;
  emailVerified: boolean;
  organizationId?: string;
  organizationName?: string;
  organizationVerified?: boolean;
  createdAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  phoneNumber: string;
  district: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export interface OrganizationRegisterPayload {
  organizationName: string;
  registrationNumber?: string;
  description: string;
  officialEmail: string;
  contactNumber: string;
  address: string;
  district: string;
  representativeName: string;
  representativeEmail: string;
  password: string;
  confirmPassword: string;
  documents: File[];
  acceptTerms: boolean;
}

export interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
