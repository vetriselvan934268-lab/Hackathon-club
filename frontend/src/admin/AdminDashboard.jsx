import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Users, FolderKanban, Calendar, FileText, Mail } from 'lucide-react';
import memberService from '../services/memberService';
import projectService from '../services/projectService';
import eventService from '../services/eventService';
import announcementService from '../services/announcementService';
import emailService from '../services/emailService';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalMembers: 0,
    totalProjects: 0,
    totalEvents: 0,
    totalAnnouncements: 0,
    pendingEmails: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [mRes, pRes, eRes, aRes, erRes] = await Promise.allSettled([
        memberService.getMembers(),
        projectService.getProjects(),
        eventService.getEvents(),
        announcementService.getAnnouncements(),
        emailService.getEmailRequests({ status: 'pending' }),
      ]);
      setStats({
        totalMembers: mRes.status === 'fulfilled' ? mRes.data.members.length : 0,
        totalProjects: pRes.status === 'fulfilled' ? pRes.data.projects.length : 0,
        totalEvents: eRes.status === 'fulfilled' ? eRes.data.events.length : 0,
        totalAnnouncements: aRes.status === 'fulfilled' ? aRes.data.announcements.length : 0,
        pendingEmails: erRes.status === 'fulfilled' ? erRes.data.requests.length : 0,
      });
    } catch (error) {
      console.error('Admin stats error:', error);
    } finally {
      setLoading(false);
    }
  };

  const statItems = [
    { title: 'Total Team Members', value: stats.totalMembers, icon: <Users />, color: 'text-primary' },
    { title: 'Total Projects', value: stats.totalProjects, icon: <FolderKanban />, color: 'text-accent' },
    { title: 'Hackathon Events', value: stats.totalEvents, icon: <Calendar />, color: 'text-info' },
    { title: 'Announcements', value: stats.totalAnnouncements, icon: <FileText />, color: 'text-violet' },
    { title: 'Pending Email Requests', value: stats.pendingEmails, icon: <Mail />, color: 'text-warning' },
  ];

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
        <h1 className="text-2xl font-bold text-text-primary">Owner Dashboard</h1>
        <p className="text-text-secondary">Manage your club and team members.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        {statItems.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="card-premium p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-muted text-sm">{stat.title}</p>
                <h3 className="text-2xl font-bold text-text-primary mt-1">{stat.value}</h3>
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
          className="lg:col-span-2"
        >
          <div className="card-premium p-6">
            <h3 className="font-bold text-text-primary mb-6">Quick Actions</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {[{
                label: 'Add Member',
                path: '/admin/members/add',
              }, {
                label: 'Add Project',
                path: '/admin/projects/add',
              }, {
                label: 'Create Event',
                path: '/admin/events/add',
              }, {
                label: 'Create Announcement',
                path: '/admin/posts/add',
              }].map((item, i) => (
                <motion.button
                  key={i}
                  whileHover={{ y: -2 }}
                  onClick={() => {}}
                  className="flex items-center gap-3 px-4 py-4 rounded-lg bg-bg-card border border-border text-left hover:bg-border/50 transition"
                >
                  <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <span className="w-5 h-5">+</span>
                  </span>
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
        >
          <div className="card-premium p-6">
            <h3 className="font-bold text-text-primary mb-6">System Status</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-border/30 border border-border/50">
                <span className="text-sm text-text-secondary">Database</span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs text-green-400">Connected</span>
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-border/30 border border-border/50">
                <span className="text-sm text-text-secondary">Email Service</span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs text-green-400">Active</span>
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-border/30 border border-border/50">
                <span className="text-sm text-text-secondary">Authentication</span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs text-green-400">JWT Active</span>
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;