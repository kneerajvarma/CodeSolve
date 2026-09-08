import axiosInstance from '../api/axiosInstance';

export type UserRole = 'ADMIN' | 'USER';

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  solvedCount: number;
  globalRank: number;
  rating: number;
  avatarUrl?: string;
  createdAt?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginPayload { email: string; password: string; }
export interface RegisterPayload { username: string; email: string; password: string; }

interface BackendAuthResponse {
  token: string;
  user: Omit<User, 'role'> & { role: string };
}

const TOKEN_KEY = 'codesolve_jwt_token';
const USER_KEY = 'codesolve_user';

function mapUser(raw: BackendAuthResponse['user']): User {
  return {
    ...raw,
    id: String(raw.id),
    role: (raw.role || 'USER').replace('ROLE_', '') as UserRole,
    solvedCount: raw.solvedCount ?? 0,
    globalRank: raw.globalRank ?? 2500,
    rating: raw.rating ?? 1200,
  };
}

function apiError(error: any, fallback: string): Error {
  return new Error(error?.response?.data?.message || fallback);
}

export const authService = {
  setAuth(token: string, user: User): void {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  getStoredUser(): User | null {
    try {
      const value = localStorage.getItem(USER_KEY);
      return value ? JSON.parse(value) : null;
    } catch {
      return null;
    }
  },

  getToken(): string | null { return localStorage.getItem(TOKEN_KEY); },

  clearAuth(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  isAuthenticated(): boolean { return !!this.getToken() && !!this.getStoredUser(); },

  async login(payload: LoginPayload): Promise<AuthResponse> {
    try {
      const response = await axiosInstance.post<BackendAuthResponse>('/auth/login', payload);
      const user = mapUser(response.data.user);
      this.setAuth(response.data.token, user);
      return { token: response.data.token, user };
    } catch (error) {
      throw apiError(error, 'Unable to sign in. Please try again.');
    }
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    try {
      const response = await axiosInstance.post<BackendAuthResponse>('/auth/register', payload);
      const user = mapUser(response.data.user);
      this.setAuth(response.data.token, user);
      return { token: response.data.token, user };
    } catch (error) {
      throw apiError(error, 'Unable to create your account. Please try again.');
    }
  },

  async requestForgotPasswordOtp(email: string): Promise<void> {
    try {
      await axiosInstance.post('/auth/forgot-password', { email: email.trim().toLowerCase() });
    } catch (error) {
      throw apiError(error, 'Failed to send the OTP email.');
    }
  },

  async resetPassword(email: string, otp: string, newPassword: string): Promise<boolean> {
    try {
      await axiosInstance.post('/auth/reset-password', { email: email.trim().toLowerCase(), otp: otp.trim(), newPassword });
      return true;
    } catch (error) {
      throw apiError(error, 'Failed to reset password.');
    }
  },

  async getProfile(): Promise<User> {
    try {
      const response = await axiosInstance.get<BackendAuthResponse['user']>('/auth/me');
      const user = mapUser(response.data);
      const token = this.getToken();
      if (token) this.setAuth(token, user);
      return user;
    } catch (error) {
      throw apiError(error, 'User session is no longer valid.');
    }
  },
};
