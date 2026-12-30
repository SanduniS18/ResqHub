import type {
  LoginCredentials,
  OrganizationRegisterPayload,
  RegisterPayload,
} from '../../types/auth.types';

export const authService = {
  async login(credentials: LoginCredentials) {
    // Replace with apiClient.post('/auth/login', credentials) when backend is connected
    return { ok: true, email: credentials.email };
  },
  async register(payload: RegisterPayload) {
    return { ok: true, email: payload.email };
  },
  async registerOrganization(payload: OrganizationRegisterPayload) {
    return { ok: true, organizationName: payload.organizationName };
  },
  async requestPasswordReset(email: string) {
    await new Promise((r) => setTimeout(r, 400));
    return { ok: true, email };
  },
  async resendVerificationEmail(email: string) {
    await new Promise((r) => setTimeout(r, 350));
    return { ok: true, email };
  },
};
