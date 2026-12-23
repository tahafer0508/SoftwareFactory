import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const stored = window.localStorage.getItem('auth');
    if (stored) {
      const parsed = JSON.parse(stored);
      setUser(parsed.user || null);
      setToken(parsed.token || null);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem('auth', JSON.stringify({ user, token }));
  }, [user, token]);

  const login = (username, role) => {
    const suffix = role === 'admin' ? '_admin' : '';
    const fakeToken = 'FAKE_TOKEN_' + username + suffix;
    setUser({ username, role });
    setToken(fakeToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    window.localStorage.removeItem('auth');
  };

  const value = { user, token, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
