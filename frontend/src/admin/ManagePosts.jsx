import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Search, FileText, Trash2, Edit3, Pin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import announcementService from '../services/announcementService';
import { error as showError } from '../context/NotificationContext';

const ManagePosts = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const { error } = { error: showError };

  useEffect(() => {
    loadAnnouncements();
  }, [search]);

  const loadAnnouncements = async () => {
    try {
      const res = await announcementService.getAnnouncements({ search });
      setAnnouncements(res.data.announcements || []);
    } catch (err) {
      error(err.response?.data?.message || 'Failed to load announcements');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this announcement?')) return;
    try {
      await announcementService.deleteAnnouncement(id);
      setAnnouncements(announcements.filter(a => a.id !== id));
    } catch (err) {
      error(err.response?.data?.message || 'Failed to delete announcement');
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">Manage Announcements</h1>
            <p className="text-text-secondary">View and manage club announcements.</p>
          </div>
          <Link to="/admin/posts/add" className="btn btn-primary">
            <FileText className="w-4 h-4 mr-2" />
            Add Announcement
          </Link>
        </div>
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
            <motion.div key={announcement.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card-premium p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  {announcement.is_pinned && <Pin className="w-4 h-4 text-primary" />}
                  <span className="text-xs font-medium text-primary">Announcement</span>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${announcement.is_published ? 'bg-green-900/20 text-green-400' : 'bg-red-900/20 text-red-400'}`}>
                  {announcement.is_published ? 'Published' : 'Draft'}
                </span>
              </div>
              <h3 className="font-bold text-text-primary mb-1">{announcement.title}</h3>
              <p className="text-text-secondary text-sm mb-4 line-clamp-2">{announcement.description}</p>
              <div className="flex gap-2">
                <Link to={`/announcements/${announcement.id}`} className="flex-1 btn btn-sm btn-outline text-center">
                  View
                </Link>
                <Link to={`/admin/posts/${announcement.id}/edit`} className="flex-1 btn btn-sm btn-secondary text-center">
                  Edit
                </Link>
                <button onClick={() => handleDelete(announcement.id)} className="flex-1 btn btn-sm btn-danger text-center">
                  Delete
                </button>
              </div>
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

export default ManagePosts;