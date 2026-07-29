"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { authApi, clearAuthToken, setAuthToken } from "@/lib/api";
import { getStoredToken } from "@/lib/tokenStorage";
import type { AuthResponse, CurrentUserResponse, UserPayload } from "@/types/auth";

type AuthContextType = {
  user: UserPayload | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, passwordConfirmation: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const refreshUser = async () => {
    const token = getStoredToken();

    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const response = await authApi.me();
      const payload = response.data as CurrentUserResponse;
      setUser(payload.data);
    } catch {
      clearAuthToken();
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refreshUser();
  }, []);

  const login = async (email: string, password: string) => {
    const response = await authApi.login({ email, password });
    const payload = response.data as AuthResponse;
    setAuthToken(payload.token);
    setUser(payload.user);
    router.replace("/dashboard");
  };

  const register = async (name: string, email: string, password: string, passwordConfirmation: string) => {
    const response = await authApi.register({
      name,
      email,
      password,
      password_confirmation: passwordConfirmation,
    });
    const payload = response.data as AuthResponse;
    setAuthToken(payload.token);
    setUser(payload.user);
    router.replace("/dashboard");
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch {
      // Ignore logout failures and clear local state.
    } finally {
      clearAuthToken();
      setUser(null);
      router.replace("/login");
    }
  };

  const value = useMemo(
    () => ({ user, loading, login, register, logout, refreshUser }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}
