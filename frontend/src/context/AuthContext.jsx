import { createContext, useContext, useState } from 'react';

const STORAGE_KEY = 'medislot-auth';
const EMPTY = { user: null, token: null, role: null };

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Restore login after a page refresh
  const [auth, setAuth] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || EMPTY;
    } catch {
      return EMPTY;
    }
  });

  const login = (token, user) => {
    const next = { user, token, role: user.role };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setAuth(next);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setAuth(EMPTY);
  };

  return <AuthContext.Provider value={{ ...auth, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
