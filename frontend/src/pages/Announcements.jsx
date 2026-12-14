import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Search, FileText, Mail, Pin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import announcementService from '../services/announcementService';

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadAnnouncements();
  }, [search]);

  const loadAnnouncements = async () => {
    try {
      const res = await announcementService.getAnnouncements({ search });
      setAnnouncements(res.data.announcements || []);
    } catch (error) {
      console.error('Announcements error:', error);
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
        <h1 className="text-2xl font-bold text-text-primary">Announcements</h1>
        <p className="text-text-secondary">Latest club news and updates.</p>
      </motion.div>

      <div className="card-premium p-6">
        <div className="relative mb-6 max-w-md">
          <Search className="absolute left-3 top-3 w-4 h-4 text-text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input pl-10"
            placeholder="Search announcements..."
          />
        </div>

        <div className="space-y-4">
          {announcements.map((announcement) => (
            <motion.div key={announcement.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card-premium p-6 border-l-4 border-l-primary">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  {announcement.is_pinned && (
                    <Pin className="w-4 h-4 text-primary" />
                  )}
                  <span className="text-xs font-medium text-primary">Announcement</span>
                </div>
                <span className="text-xs text-text-muted">
                  {new Date(announcement.created_at).toLocaleDateString()}
                </span>
              </div>
              <h3 className="text-lg font-bold text-text-primary mb-2">{announcement.title}</h3>
              <p className="text-text-secondary text-sm mb-4 line-clamp-3">{announcement.description}</p>
              {announcement.important_links && announcement.important_links.length > 0 && (
                <div className="flex gap-3 mb-4">
                  {announcement.important_links.map((link, i) => (
                    <a
                      key={i}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline flex items-center gap-1"
                    >
                      <Mail className="w-3 h-3" />
                      {link.title || 'Link'}
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
          {announcements.length === 0 && (
            <div className="card-premium p-12 text-center">
              <FileText className="w-16 h-16 text-text-muted mx-auto mb-4" />
              <p className="text-text-secondary">No announcements available yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Announcements;