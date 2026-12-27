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

interface StoredAccount extends AuthUser {
  password: string;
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
const ACCOUNTS_KEY = "moviehub_auth_accounts";

const AuthContext = createContext<AuthContextValue | null>(null);

function readAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    return raw ? (JSON.parse(raw) as StoredAccount[]) : [];
  } catch {
    return [];
  }
}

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
      const normalized = identifier.trim().toLowerCase();
      if (!normalized || !password) {
        return { ok: false, error: "Please enter your username or email and password." };
      }

      const accounts = readAccounts();
      const match = accounts.find(
        (acc) => acc.email === normalized || acc.name.toLowerCase() === normalized,
      );
      if (!match) {
        return { ok: false, error: "No account found. Sign up first." };
      }
      if (match.password !== password) {
        return { ok: false, error: "Incorrect password." };
      }

      persistSession({ name: match.name, email: match.email });
      return { ok: true };
    },
    [persistSession],
  );

  const signup = useCallback(
    (name: string, email: string, password: string): AuthResult => {
      const cleanName = name.trim();
      const normalized = email.trim().toLowerCase();
      if (!cleanName) {
        return { ok: false, error: "Please enter a username." };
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

      const accounts = readAccounts();
      if (accounts.some((acc) => acc.email === normalized)) {
        return { ok: false, error: "An account with this email already exists." };
      }
      if (accounts.some((acc) => acc.name.toLowerCase() === cleanName.toLowerCase())) {
        return { ok: false, error: "This username is already taken." };
      }

      const newAccount: StoredAccount = {
        name: cleanName,
        email: normalized,
        password,
      };
      try {
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify([...accounts, newAccount]));
      } catch {
        return { ok: false, error: "Could not save account in browser storage." };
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

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
