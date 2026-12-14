import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService, setToken, getToken, removeToken, setUser, getUser, isOwner } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUserState] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isOwnerUser, setIsOwnerUser] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      const token = getToken();
      if (token) {
        try {
          const response = await authService.getMe();
          setUserState(response.data.user);
          setIsOwnerUser(isOwner());
        } catch (error) {
          removeToken();
        }
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  const login = useCallback(async (credentials) => {
    const response = await authService.login(credentials);
    const { token, user } = response.data;
    setToken(token);
    setUser(user);
    setUserState(user);
    setIsOwnerUser(isOwner());
    return response;
  }, []);

  const registerOwner = useCallback(async (data) => {
    const response = await authService.registerOwner(data);
    const { token, user } = response.data;
    setToken(token);
    setUser(user);
    setUserState(user);
    setIsOwnerUser(isOwner());
    return response;
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } catch (error) {
      // ignore
    }
    removeToken();
    setUserState(null);
    setIsOwnerUser(false);
  }, []);

  const activate = useCallback(async (token) => {
    const response = await authService.activate(token);
    return response;
  }, []);

  const changePassword = useCallback(async (data) => {
    const response = await authService.changePassword(data);
    return response;
  }, []);

  const value = {
    user,
    loading,
    isOwner: isOwnerUser,
    login,
    registerOwner,
    logout,
    activate,
    changePassword,
    isAuthenticated: !!getToken(),
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};