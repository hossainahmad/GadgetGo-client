"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { apiClient, ApiRequestError } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import type { SessionUser } from "@/lib/types";

interface AuthContextValue {
  user: SessionUser | null;
  loading: boolean;
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

async function fetchSession(): Promise<SessionUser | null> {
  try {
    const data = await apiClient<{ user: SessionUser }>("/session/me");
    return data.user;
  } catch (error) {
    if (error instanceof ApiRequestError && error.status !== 401) {
      console.error("[auth] session check failed", error);
    }
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setUser(await fetchSession());
    setLoading(false);
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiClient("/session/logout", { method: "POST" });
    } finally {
      await authClient.signOut().catch(() => undefined);
      setUser(null);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadInitialSession() {
      const nextUser = await fetchSession();
      if (cancelled) return;
      setUser(nextUser);
      setLoading(false);
    }

    void loadInitialSession();
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(
    () => ({ user, loading, refresh, logout }),
    [user, loading, refresh, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return context;
}
