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

export interface AuthUser {
  name: string;
  email: string;
}

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  ready: boolean;
  login: (email: string, password: string) => AuthResult;
  signup: (name: string, email: string, password: string) => AuthResult;
  logout: () => void;
}

const SESSION_KEY = "moviehub_auth_user";

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) {
        setUser(JSON.parse(raw) as AuthUser);
      }
    } catch {
      setUser(null);
    } finally {
      setReady(true);
    }
  }, []);

  const persistSession = useCallback((nextUser: AuthUser | null) => {
    setUser(nextUser);
    try {
      if (nextUser) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(nextUser));
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const login = useCallback(
    (identifier: string, password: string): AuthResult => {
      const clean = identifier.trim();
      if (!clean || !password) {
        return { ok: false, error: "Please enter your email or username and password." };
      }

      const displayName = clean.includes("@") ? clean.split("@")[0] : clean;
      persistSession({ name: displayName, email: clean.toLowerCase() });
      return { ok: true };
    },
    [persistSession],
  );

  const signup = useCallback(
    (name: string, email: string, password: string): AuthResult => {
      const cleanName = name.trim();
      const normalized = email.trim().toLowerCase();
      if (!cleanName) {
        return { ok: false, error: "Please enter your name." };
      }
      if (!/^[^\s@]+@gmail\.com$/.test(normalized)) {
        return { ok: false, error: "Email must end with @gmail.com." };
      }
      if (password.length < 8) {
        return {
          ok: false,
          error: "Password must be at least 8 characters.",
        };
      }

      persistSession({ name: cleanName, email: normalized });
      return { ok: true };
    },
    [persistSession],
  );

  const logout = useCallback(() => {
    persistSession(null);
  }, [persistSession]);

  const value = useMemo(
    () => ({ user, ready, login, signup, logout }),
    [user, ready, login, signup, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
