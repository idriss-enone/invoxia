import { useCallback, useEffect, useMemo, useState } from "react";
import { AUTH_STATUS } from "@/constants/auth.constants";
import { AuthContext } from "./AuthContext";
import { authService } from "@/services/auth.service";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState(AUTH_STATUS.CHECKING);
  const [sessionKey, setSessionKey] = useState(0);

  // Vérifie si un cookie de session valide existe au démarrage
  useEffect(() => {
    const checkSession = async () => {
      try {
        const { user: currentUser } = await authService.getMe();
        setUser(currentUser);
        setStatus(AUTH_STATUS.AUTHENTICATED);
      } catch (error) {
        if (error.status === 401) {
          setUser(null);
          setStatus(AUTH_STATUS.UNAUTHENTICATED);
        } else {
          setStatus(AUTH_STATUS.UNREACHABLE);
        }
      }
    };

    checkSession();
  }, [sessionKey]);

  const retry = useCallback(() => {
    setStatus(AUTH_STATUS.CHECKING);
    setSessionKey((k) => k + 1);
  }, []);

  const login = useCallback(async (credentials) => {
    const { user: loggedUser } = await authService.login(credentials);
    setUser(loggedUser);
    setStatus(AUTH_STATUS.AUTHENTICATED);
    return loggedUser;
  }, []);

  const register = useCallback(async (payload) => {
    const { user: newUser } = await authService.register(payload);
    setUser(newUser);
    setStatus(AUTH_STATUS.AUTHENTICATED);
    return newUser;
  }, []);

  const updateProfile = useCallback(async (payload) => {
    const { user: updatedUser } = await authService.updateProfile(payload);
    setUser(updatedUser);
    return updatedUser;
  }, []);

  const changePassword = useCallback(async (payload) => {
    return await authService.changePassword(payload);
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      // Même si la requête échoue, on déconnecte l'utilisateur côté interface
      setUser(null);
      setStatus(AUTH_STATUS.UNAUTHENTICATED);
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      status,
      isAuthenticated: status === AUTH_STATUS.AUTHENTICATED,
      isChecking: status === AUTH_STATUS.CHECKING,
      isUnreachable: status === AUTH_STATUS.UNREACHABLE,
      register,
      login,
      updateProfile,
      changePassword,
      logout,
      retry,
    }),
    [user, status, login, register, updateProfile, changePassword, logout, retry],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
