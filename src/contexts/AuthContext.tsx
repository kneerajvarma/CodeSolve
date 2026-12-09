import React, { createContext, useEffect, useState } from 'react';
import { authService, User, LoginPayload, RegisterPayload } from '../services/authService';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (payload: LoginPayload) => Promise<User>;
  register: (payload: RegisterPayload) => Promise<User>;
  resetPassword: (email: string, newPassword: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (userPartial: Partial<User>) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const storedUser = authService.getStoredUser();
    const storedToken = authService.getToken();

    if (storedUser && storedToken) {
      setUser(storedUser);
      setToken(storedToken);
    } else {
      const demoUser: User = {
        id: 'usr-admin-001',
        username: 'Admin Lead',
        email: 'admin.codesolve@gmail.com',
        role: 'ADMIN',
        solvedCount: 150,
        globalRank: 1,
        rating: 2850,
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
      };
      const demoToken = 'demo-jwt-admin-token-xyz';
      authService.setAuth(demoToken, demoUser);
      setUser(demoUser);
      setToken(demoToken);
    }

    setIsLoading(false);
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

  const resetPassword = async (email: string, newPassword: string): Promise<boolean> => {
    return authService.resetPassword(email, newPassword);
  };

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
        resetPassword,
        logout,
        updateUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
