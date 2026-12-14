import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Mail, Bell, CheckCircle2 } from 'lucide-react';
import notificationService from '../services/notificationService';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const res = await notificationService.getNotifications();
      setNotifications(res.data.notifications || []);
    } catch (error) {
      console.error('Notifications error:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id) => {
    try {
      await notificationService.markAsRead(id);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
    } catch (error) {
      console.error('Mark read error:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Notifications</h1>
        <p className="text-text-secondary">Stay updated with club activities.</p>
      </motion.div>

      <div className="card-premium p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-text-primary">All Notifications</h3>
        </div>

        <div className="space-y-4">
          {notifications.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="w-16 h-16 text-text-muted mx-auto mb-4" />
              <p className="text-text-secondary">No notifications yet.</p>
            </div>
          ) : (
            notifications.map((notif) => (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => !notif.is_read && markAsRead(notif.id)}
                className={`p-4 rounded-lg border cursor-pointer transition ${notif.is_read ? 'bg-bg-card border-border hover:bg-border/50' : 'bg-primary/10 border-primary/20'}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center mt-0.5 ${notif.is_read ? 'bg-text-muted/20 text-text-muted' : 'bg-primary text-primary'}`}>
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-bold text-text-primary ${notif.is_read ? 'text-text-secondary' : ''}`}>
                      {notif.title}
                    </h4>
                    <p className={`text-sm text-text-secondary mt-1 ${notif.is_read ? 'opacity-70' : ''}`}>
                      {notif.message}
                    </p>
                    <p className="text-xs text-text-muted mt-2">
                      {new Date(notif.created_at).toLocaleString()}
                    </p>
                  </div>
                  {!notif.is_read && (
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Notifications;