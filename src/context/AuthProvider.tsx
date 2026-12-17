import { useEffect, useReducer } from "react";
import type { ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { apiFetch, TOKEN_KEY } from "../api/client";
import type { User } from "../types";
import { AuthContext } from "./AuthContext";
import type { AuthAction, AuthState } from "./AuthContext";

interface AuthProviderProps {
  children: ReactNode;
}

interface AuthResponse {
  token: string;
  user: User;
}

function authReducer(_state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "login":
      return { status: "authed", user: action.user };
    case "logout":
      return { status: "anon" };
  }
}

function initAuth(): AuthState {
  return localStorage.getItem(TOKEN_KEY) ? { status: "loading" } : { status: "anon" };
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, undefined, initAuth);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return;

    const ctrl = new AbortController();
    apiFetch("/auth/me", { signal: ctrl.signal })
      .then((res) => res.json())
      .then((user: User) => dispatch({ type: "login", user }))
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === "AbortError") return;
        localStorage.removeItem(TOKEN_KEY); // token refusé ou expiré
        dispatch({ type: "logout" });
      });

    return () => ctrl.abort();
  }, []);

  async function authenticate(path: string, body: Record<string, string>) {
    const res = await apiFetch(path, {
      method: "POST",
      body: JSON.stringify(body),
    });
    const { token, user } = (await res.json()) as AuthResponse;
    localStorage.setItem(TOKEN_KEY, token);
    queryClient.clear();
    dispatch({ type: "login", user });
  }

  async function login(username: string, password: string) {
    await authenticate("/auth/login", { username, password });
  }

  async function register(username: string, password: string, displayName: string) {
    await authenticate("/auth/register", { username, password, displayName });
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    queryClient.clear();
    dispatch({ type: "logout" });
  }

  const user = state.status === "authed" ? state.user : null;

  return (
    <AuthContext.Provider value={{ status: state.status, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
