import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Bell, User, LogOut, ChevronRight } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { notifications, unreadCount } = useNotifications();
  const location = useLocation();

  const isAuthPage = ['/login', '/register'].includes(location.pathname);

  const handleLogout = async () => {
    await logout();
  };

  if (isAuthPage) return null;

  return (
    <nav className="glass fixed top-0 left-0 right-0 h-16 z-40 border-b border-border">
      <div className="flex items-center justify-between px-6 h-full">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tighter text-text-primary">
            Hackathon<span className="text-primary">Club</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-1">
          {[
            { label: 'Dashboard', path: '/dashboard' },
            { label: 'Projects', path: '/projects' },
            { label: 'Events', path: '/events' },
            { label: 'Announcements', path: '/announcements' },
          ].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                location.pathname === item.path
                  ? 'bg-primary text-white shadow-lg shadow-primary/20'
                  : 'text-text-secondary hover:text-text-primary hover:bg-border/50'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-2 text-text-secondary hover:text-text-primary transition rounded-lg" aria-label="Notifications">
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full animate-pulse" />
            )}
          </button>
          <div className="flex items-center gap-3 ml-4 pl-4 border-l border-border">
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-text-primary">{user?.name}</p>
              <p className="text-xs text-text-muted">{user?.email}</p>
            </div>
            <img
              src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + user?.email}
              alt={user?.name}
              className="w-10 h-10 rounded-full border border-border"
            />
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-900/20 text-red-400 hover:bg-red-900/40 transition text-sm font-medium"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign out</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;