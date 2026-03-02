import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

interface AuthUser {
  id: number;
  username: string;
  firstName?: string;
  lastName?: string;
  email?: string;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  rememberMe: boolean;
}

interface LoginPayload {
  username: string;
  password: string;
  rememberMe: boolean;
}

interface AuthContextValue extends AuthState {
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => void;
}

const STORAGE_KEY = 'aiti-guru-auth';

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const getStorage = (rememberMe: boolean): Storage => (rememberMe ? window.localStorage : window.sessionStorage);

const readStoredAuth = (): AuthState => {
  if (typeof window === 'undefined') {
    return { user: null, token: null, rememberMe: false };
  }

  const fromStorage = (storage: Storage): AuthState | null => {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as AuthState;
      return parsed;
    } catch {
      return null;
    }
  };

  return (
    fromStorage(window.localStorage) ??
    fromStorage(window.sessionStorage) ?? { user: null, token: null, rememberMe: false }
  );
};

const persistAuth = (state: AuthState) => {
  if (typeof window === 'undefined') return;
  const targetStorage = getStorage(state.rememberMe);
  const otherStorage = state.rememberMe ? window.sessionStorage : window.localStorage;

  targetStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  otherStorage.removeItem(STORAGE_KEY);
};

export const AuthProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [state, setState] = useState<AuthState>(() => readStoredAuth());

  useEffect(() => {
    if (state.token) {
      persistAuth(state);
    } else if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY);
      window.sessionStorage.removeItem(STORAGE_KEY);
    }
  }, [state]);

  const login = async ({ username, password, rememberMe }: LoginPayload) => {
    const response = await fetch('https://dummyjson.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: username.trim(),
        password: password.trim(),
        expiresInMins: 30
      })
    });

    if (!response.ok) {
      let message = 'Не удалось выполнить вход. Проверьте логин и пароль.';
      try {
        const data = (await response.json()) as { message?: string };
        if (data.message) {
          message = data.message;
        }
      } catch {
        // ignore JSON parse error
      }
      throw new Error(message);
    }

    type AuthResponse = {
      id: number;
      username: string;
      firstName?: string;
      lastName?: string;
      email?: string;
      token?: string;
      accessToken?: string;
    };

    const data = (await response.json()) as AuthResponse;
    const token = data.accessToken ?? data.token;

    setState({
      user: {
        id: data.id,
        username: data.username,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email
      },
      token: token ?? null,
      rememberMe
    });
  };

  const logout = () => {
    setState({ user: null, token: null, rememberMe: false });
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      ...state,
      isAuthenticated: Boolean(state.token),
      login,
      logout
    }),
    [state]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
};

