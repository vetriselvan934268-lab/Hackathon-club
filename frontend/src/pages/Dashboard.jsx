import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import {
  Bar, Line, Pie, ResponsiveContainer, Tooltip, Cell, XAxis, YAxis, CartesianGrid, Legend
} from 'recharts';
import { Users, FolderKanban, Calendar, FileText, Mail, TrendingUp, Activity } from 'lucide-react';
import memberService from '../services/memberService';
import eventService from '../services/eventService';
import announcementService from '../services/announcementService';

const Dashboard = () => {
  const { user } = useAuth();
  const { unreadCount, getUnreadCount } = useNotifications();
  const [stats, setStats] = useState({
    totalMembers: 0,
    totalProjects: 0,
    totalEvents: 0,
    totalAnnouncements: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
    getUnreadCount();
  }, []);

  const loadStats = async () => {
    try {
      const [mRes, pRes, eRes, aRes] = await Promise.allSettled([
        memberService.getMembers(),
        eventService.getEvents(),
        announcementService.getAnnouncements(),
      ]);
      setStats({
        totalMembers: mRes.status === 'fulfilled' ? mRes.data.members.length : 0,
        totalProjects: pRes.status === 'fulfilled' ? pRes.data.projects.length : 0,
        totalEvents: eRes.status === 'fulfilled' ? eRes.data.events.length : 0,
        totalAnnouncements: aRes.status === 'fulfilled' ? aRes.data.announcements.length : 0,
      });
    } catch (error) {
      console.error('Stats error:', error);
    } finally {
      setLoading(false);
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
        <h1 className="text-2xl font-bold text-text-primary mb-2">Dashboard</h1>
        <p className="text-text-secondary">Welcome back, {user?.name}</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[{
          title: 'Total Members',
          value: stats.totalMembers,
          icon: <Users className="w-5 h-5 text-primary" />,
          color: 'bg-primary/10 text-primary',
          trend: '+12%',
        }, {
          title: 'Total Projects',
          value: stats.totalProjects,
          icon: <FolderKanban className="w-5 h-5 text-accent" />,
          color: 'bg-accent/10 text-accent',
          trend: '+8%',
        }, {
          title: 'Events',
          value: stats.totalEvents,
          icon: <Calendar className="w-5 h-5 text-info" />,
          color: 'bg-info/10 text-info',
          trend: '+5%',
        }, {
          title: 'Announcements',
          value: stats.totalAnnouncements,
          icon: <FileText className="w-5 h-5 text-violet" />,
          color: 'bg-violet/10 text-violet',
          trend: '+15%',
        }].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="card-premium p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-muted text-sm">{stat.title}</p>
                <h3 className="text-2xl font-bold text-text-primary mt-1">{stat.value}</h3>
                <p className="text-xs text-green-400 mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> {stat.trend} from last month
                </p>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                {stat.icon}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-1"
        >
          <div className="card-premium p-6">
            <h3 className="font-bold text-text-primary mb-6">Quick Actions</h3>
            <div className="space-y-3">
              {[{
                label: 'View Projects',
                icon: <FolderKanban />,
              }, {
                label: 'View Events',
                icon: <Calendar />,
              }, {
                label: 'View Announcements',
                icon: <FileText />,
              }, {
                label: 'Submit Email Request',
                icon: <Mail />,
              }].map((item, i) => (
                <motion.button
                  key={i}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg bg-bg-card border border-border text-left hover:bg-border/50 transition"
                >
                  {item.icon}
                  <span className="text-text-secondary text-sm">{item.label}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-1"
        >
          <div className="card-premium p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-text-primary">Notifications</h3>
              <span className="text-xs text-text-muted">{unreadCount} unread</span>
            </div>
            <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-border/30 border border-border/50">
                <Activity className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm text-text-primary">Welcome to Hackathon Club!</p>
                  <p className="text-xs text-text-muted mt-1">Get started by exploring your dashboard.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-border/30 border border-border/50">
                <Activity className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <p className="text-sm text-text-primary">New announcement published</p>
                  <p className="text-xs text-text-muted mt-1">Check the announcements page for details.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2"
        >
          <div className="card-premium p-6">
            <h3 className="font-bold text-text-primary mb-6">Club Activity</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <Line data={[
                  { name: 'Mon', projects: 4, members: 2 },
                  { name: 'Tue', projects: 3, members: 5 },
                  { name: 'Wed', projects: 6, members: 3 },
                  { name: 'Thu', projects: 5, members: 7 },
                  { name: 'Fri', projects: 8, members: 4 },
                  { name: 'Sat', projects: 2, members: 6 },
                  { name: 'Sun', projects: 1, members: 2 },
                ]}>
                  <defs>
                    <linearGradient id="colorProjects" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorMembers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                  <XAxis dataKey="name" stroke="#64748b" tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="projects" stroke="#6366f1" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="members" stroke="#8b5cf6" strokeWidth={2} dot={false} />
                </Line>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;