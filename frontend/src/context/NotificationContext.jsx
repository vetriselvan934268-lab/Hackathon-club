import { createContext, useContext, useState } from 'react';
import toast from 'react-hot-toast';

export const success = (message) => toast.success(message);
export const error = (message) => toast.error(message);

const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = (notification) => {
    const id = Date.now();
    const newNotification = { id, ...notification };
    setNotifications(prev => [...prev, newNotification]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
    return id;
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const success = (message, options = {}) =>
    addNotification({ type: 'success', message, ...options });

  const error = (message, options = {}) =>
    addNotification({ type: 'error', message, ...options });

  const info = (message, options = {}) =>
    addNotification({ type: 'info', message, ...options });

  const warning = (message, options = {}) =>
    addNotification({ type: 'warning', message, ...options });

  const value = {
    notifications,
    addNotification,
    removeNotification,
    success,
    error,
    info,
    warning,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};