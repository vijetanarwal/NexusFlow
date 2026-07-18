import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { loginRequest, registerRequest, logoutRequest } from '@/api/auth';

interface AuthUser {
  id: string;
  email: string;
  name?: string | null;
}

interface AuthContextValue {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const ACCESS_KEY = 'nexusflow_access_token';
const REFRESH_KEY = 'nexusflow_refresh_token';
const USER_KEY = 'nexusflow_user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    const stored = localStorage.getItem(USER_KEY);
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        // corrupted value — ignore, user stays logged out
      }
    }
  }, []);

  const persistSession = (data: { user: AuthUser; accessToken: string; refreshToken: string }) => {
    localStorage.setItem(ACCESS_KEY, data.accessToken);
    localStorage.setItem(REFRESH_KEY, data.refreshToken);
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    setUser(data.user);
    queryClient.invalidateQueries({ queryKey: ['workflows'] });
  };

  const login = async (email: string, password: string) => {
    persistSession(await loginRequest(email, password));
  };

  const register = async (name: string, email: string, password: string) => {
    persistSession(await registerRequest(name, email, password));
  };

  const logout = async () => {
    try {
      await logoutRequest();
    } catch {
      // token may already be expired — clear local session regardless
    }
    localStorage.removeItem(ACCESS_KEY);
    localStorage.removeItem(REFRESH_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
    queryClient.invalidateQueries({ queryKey: ['workflows'] });
  };

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}