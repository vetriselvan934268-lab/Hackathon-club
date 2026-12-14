import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Link, useLocation } from 'react-router-dom';
import {
  Layout, Users, FolderKanban, Calendar, FileText, Mail, Settings, Shield, LogOut, ChevronRight
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const { user, isOwner: isOwnerUser, logout } = useAuth();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    onClose();
  };

  const menuItems = [
    { label: 'Dashboard', icon: <Layout />, path: '/dashboard' },
    { label: 'Team Members', icon: <Users />, path: '/team-members' },
    { label: 'Projects', icon: <FolderKanban />, path: '/projects' },
    { label: 'Events', icon: <Calendar />, path: '/events' },
    { label: 'Announcements', icon: <FileText />, path: '/announcements' },
    { label: 'Email Center', icon: <Mail />, path: '/email-center' },
    { label: 'Notifications', icon: <Mail />, path: '/notifications' },
    { label: 'Profile', icon: <UserIcon />, path: '/profile' },
    { label: 'Settings', icon: <Settings />, path: '/settings' },
  ];

  const adminItems = [
    { label: 'Manage Members', icon: <Users />, path: '/admin/members' },
    { label: 'Manage Projects', icon: <FolderKanban />, path: '/admin/projects' },
    { label: 'Manage Events', icon: <Calendar />, path: '/admin/events' },
    { label: 'Manage Posts', icon: <FileText />, path: '/admin/posts' },
    { label: 'Email Requests', icon: <Mail />, path: '/admin/requests' },
    { label: 'Admin Settings', icon: <Shield />, path: '/admin/settings' },
  ];

  const UserIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );

  return (
    <motion.aside
      initial={{ x: '-100%' }}
      animate={{ x: 0 }}
      exit={{ x: '-100%' }}
      className="fixed inset-y-0 left-0 w-64 bg-bg-panel border-r border-border z-50 flex flex-column"
    >
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C18.832 18.477 17.246 18 15.5 18c-1.747 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <span className="font-bold text-lg tracking-tighter text-text-primary">
            Hackathon<span className="text-primary">Club</span>
          </span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-4 px-2">Main Navigation</h3>
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
              location.pathname === item.path
                ? 'bg-primary text-white shadow-lg shadow-primary/20'
                : 'text-text-secondary hover:text-text-primary hover:bg-border/50'
            }`}
          >
            {item.icon}
            {item.label}
          </Link>
        ))}

        {isOwnerUser && (
          <>
            <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-4 px-2 mt-6">Admin Panel</h3>
            {adminItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                  location.pathname === item.path
                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                    : 'text-text-secondary hover:text-text-primary hover:bg-border/50'
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            ))}
          </>
        )}
      </nav>

      <div className="p-4 border-t border-border">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-red-900/20 text-red-400 hover:bg-red-900/40 transition text-sm font-medium"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;