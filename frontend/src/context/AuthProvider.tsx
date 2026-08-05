import * as React from "react";
import { useQueryClient } from "@tanstack/react-query";

import { ACCESS_TOKEN_KEY } from "@/api/axios";
import { authApi } from "@/api/auth.api";
import { AuthContext, type AuthContextValue } from "./AuthContext";
import type { Organization, RegisterPayload, User } from "@/types";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const [token, setToken] = React.useState<string | null>(() =>
    localStorage.getItem(ACCESS_TOKEN_KEY)
  );
  const [user, setUser] = React.useState<User | null>(null);
  const [organization, setOrganization] = React.useState<Organization | null>(
    null
  );
  const [isLoading, setIsLoading] = React.useState<boolean>(
    () => localStorage.getItem(ACCESS_TOKEN_KEY) !== null
  );

  const applySession = React.useCallback(
    (nextToken: string, nextUser: User, nextOrganization: Organization) => {
      localStorage.setItem(ACCESS_TOKEN_KEY, nextToken);
      setToken(nextToken);
      setUser(nextUser);
      setOrganization(nextOrganization);
    },
    []
  );

  const clearSession = React.useCallback(() => {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    setToken(null);
    setUser(null);
    setOrganization(null);
  }, []);

  const logout = React.useCallback(() => {
    clearSession();
    queryClient.clear();
  }, [clearSession, queryClient]);

  const refreshUser = React.useCallback(async () => {
    const me = await authApi.me();
    setUser(me.user);
    setOrganization(me.organization);
  }, []);

  React.useEffect(() => {
    let active = true;

    if (!token) {
      return;
    }

    authApi
      .me()
      .then((me) => {
        if (!active) return;
        setUser(me.user);
        setOrganization(me.organization);
      })
      .catch(() => {
        if (!active) return;
        clearSession();
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token, clearSession]);

  const login = React.useCallback(
    async (email: string, password: string) => {
      const result = await authApi.login({ email, password });
      applySession(result.token, result.user, result.organization);
      queryClient.clear();
    },
    [applySession, queryClient]
  );

  const register = React.useCallback(
    async (payload: RegisterPayload) => {
      const result = await authApi.register(payload);
      applySession(result.token, result.user, result.organization);
      queryClient.clear();
    },
    [applySession, queryClient]
  );

  const value: AuthContextValue = {
    token,
    user,
    organization,
    isLoading,
    isAuthenticated: Boolean(token),
    login,
    register,
    logout,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
