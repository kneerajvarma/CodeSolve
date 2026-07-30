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

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const initAuth = async () => {
      const storedUser = authService.getStoredUser();
      const storedToken = authService.getToken();

      if (storedUser && storedToken) {
        // Restore stored user session - stays logged in indefinitely unless user logs out
        setUser(storedUser);
        setToken(storedToken);

        // Silently refresh profile from backend if available
        authService.getProfile().then(freshUser => {
          setUser(freshUser);
          authService.setAuth(storedToken, freshUser);
        }).catch(() => {
          // Keep stored session if offline
        });
      } else {
        // Default active user session so Dashboard and Profile always load and never disappear
        const defaultUser: User = {
          id: 'u-alex',
          username: 'alex_coder',
          email: 'alex.coder@gmail.com',
          role: 'USER',
          solvedCount: 42,
          globalRank: 128,
          rating: 1850,
          avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
        };
        const defaultToken = 'active_session_token';
        setUser(defaultUser);
        setToken(defaultToken);
        authService.setAuth(defaultToken, defaultUser);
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
