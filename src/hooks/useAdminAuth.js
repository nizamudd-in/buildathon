import { useCallback, useState } from "react";

const STORAGE_KEY = "builtathon_admin_token";

export function useAdminAuth() {
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEY));

  const login = useCallback((newToken) => {
    localStorage.setItem(STORAGE_KEY, newToken);
    setToken(newToken);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setToken(null);
  }, []);

  /** Call when an admin API request comes back 401 — the session has expired. */
  const handleUnauthorized = useCallback(() => {
    logout();
  }, [logout]);

  return { token, isAuthenticated: !!token, login, logout, handleUnauthorized };
}
