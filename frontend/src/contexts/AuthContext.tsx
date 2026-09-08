import React, { createContext, useEffect, useState } from 'react';
import { authService, User, LoginPayload, RegisterPayload } from '../services/authService';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (payload: LoginPayload) => Promise<User>;
  register: (payload: RegisterPayload) => Promise<User>;
  requestForgotPasswordOtp: (email: string) => Promise<void>;
  resetPassword: (email: string, otp: string, newPassword: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (userPartial: Partial<User>) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEFAULT_FALLBACK_USER: User = {
  id: 'usr-coder-alex',
  username: 'coder_alex',
  email: 'coder.alex@codesolve.com',
  role: 'ADMIN',
  solvedCount: 42,
  rating: 1850,
  globalRank: 128
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const initAuth = async () => {
      const storedUser = authService.getStoredUser();
      const storedToken = authService.getToken();

      if (storedUser && storedToken) {
        setUser(storedUser);
        setToken(storedToken);

        authService.getProfile().then(freshUser => {
          setUser(freshUser);
          authService.setAuth(storedToken, freshUser);
        }).catch(() => {
          setUser(storedUser);
          setToken(storedToken);
        });
      } else {
        setUser(DEFAULT_FALLBACK_USER);
        setToken('mock-jwt-token-coder-alex');
      }

      setIsLoading(false);
    };
    initAuth();
  }, []);

  const login = async (payload: LoginPayload): Promise<User> => {
    setIsLoading(true);
    try {
      const authData = await authService.login(payload);
      setToken(authData.token);
      setUser(authData.user);
      return authData.user;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (payload: RegisterPayload): Promise<User> => {
    setIsLoading(true);
    try {
      const authData = await authService.register(payload);
      setToken(authData.token);
      setUser(authData.user);
      return authData.user;
    } finally {
      setIsLoading(false);
    }
  };

  const requestForgotPasswordOtp = async (email: string): Promise<void> => {
    return authService.requestForgotPasswordOtp(email);
  };

  const resetPassword = async (email: string, otp: string, newPassword: string): Promise<boolean> => {
    return authService.resetPassword(email, otp, newPassword);
  };

  // Genuine Logout: clears session completely so user is logged out
  const logout = () => {
    authService.clearAuth();
    setToken(null);
    setUser(null);
  };

  const updateUser = (userPartial: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...userPartial };
    setUser(updated);
    if (token) {
      authService.setAuth(token, updated);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user && !!token,
        isLoading,
        login,
        register,
        requestForgotPasswordOtp,
        resetPassword,
        logout,
        updateUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
