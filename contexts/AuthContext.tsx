"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  authenticate,
  getSessionUserId,
  getUserById,
  registerUser,
  setSessionUserId,
  updateUserProfile,
  type StoredUser,
} from "@/lib/auth-storage";

type AuthContextValue = {
  user: StoredUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => { ok: true } | { ok: false; error: string };
  signUp: (email: string, password: string, displayName: string) => { ok: true } | { ok: false; error: string };
  signOut: () => void;
  refresh: () => void;
  saveUserProfile: (patch: Partial<Pick<StoredUser, "displayName" | "avatarDataUrl">>) => boolean;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<StoredUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    const id = getSessionUserId();
    if (!id) {
      setUser(null);
      return;
    }
    const u = getUserById(id);
    setUser(u ?? null);
  }, []);

  useEffect(() => {
    refresh();
    setLoading(false);
  }, [refresh]);

  const signIn = useCallback((email: string, password: string) => {
    const u = authenticate(email, password);
    if (!u) return { ok: false as const, error: "Invalid email or password." };
    setSessionUserId(u.id);
    setUser(u);
    return { ok: true as const };
  }, []);

  const signUp = useCallback((email: string, password: string, displayName: string) => {
    const result = registerUser(email, password, displayName);
    if (!result.ok) return result;
    setSessionUserId(result.user.id);
    setUser(result.user);
    return { ok: true as const };
  }, []);

  const signOut = useCallback(() => {
    setSessionUserId(null);
    setUser(null);
  }, []);

  const saveUserProfile = useCallback(
    (patch: Partial<Pick<StoredUser, "displayName" | "avatarDataUrl">>) => {
      if (!user) return false;
      const ok = updateUserProfile(user.id, patch);
      if (ok) refresh();
      return ok;
    },
    [user, refresh]
  );

  const value = useMemo(
    () => ({ user, loading, signIn, signUp, signOut, refresh, saveUserProfile }),
    [user, loading, signIn, signUp, signOut, refresh, saveUserProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
