"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { api } from "@/lib/api";
import { AuthUser } from "@/lib/types";

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    city?: string;
    role?: string;
  }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedToken = localStorage.getItem("automandi_token");
      const storedUser = localStorage.getItem("automandi_user");
      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      }
    } catch {
      // ignore corrupted storage
    } finally {
      setLoading(false);
    }
  }, []);

  function persist(nextUser: AuthUser, nextToken: string) {
    setUser(nextUser);
    setToken(nextToken);
    localStorage.setItem("automandi_token", nextToken);
    localStorage.setItem("automandi_user", JSON.stringify(nextUser));
  }

  async function login(email: string, password: string) {
    const data = await api.post<{ user: AuthUser; token: string }>("/auth/login", {
      email,
      password,
    });
    persist(data.user, data.token);
  }

  async function register(payload: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    city?: string;
    role?: string;
  }) {
    const data = await api.post<{ user: AuthUser; token: string }>("/auth/register", payload);
    persist(data.user, data.token);
  }

  function logout() {
    setUser(null);
    setToken(null);
    localStorage.removeItem("automandi_token");
    localStorage.removeItem("automandi_user");
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
