import { motion } from 'framer-motion';
import { Shield, Lock, Mail, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { error as showError, success as showSuccess } from '../context/NotificationContext';

const AdminSettings = () => {
  const { changePassword, logout } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ currentPassword: '', newPassword: '' });
  const { error, success } = { error: showError, success: showSuccess };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await changePassword(formData);
      success('Password changed successfully!');
      setFormData({ currentPassword: '', newPassword: '' });
    } catch (err) {
      error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Admin Settings</h1>
        <p className="text-text-secondary">Manage system configuration and owner account.</p>
      </motion.div>

      <div className="max-w-lg mx-auto">
        <div className="card-premium p-8">
          <h3 className="font-bold text-text-primary mb-6">Owner Account</h3>
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-bg-card border border-border">
              <p className="text-text-secondary text-sm">You are the owner/super admin of this club.</p>
              <p className="text-text-secondary text-sm mt-1">Only you can manage members, projects, events, and announcements.</p>
            </div>
          </div>
        </div>

        <div className="mt-8 card-premium p-8">
          <h3 className="font-bold text-text-primary mb-6">Change Password</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="label">Current Password</label>
              <input
                type="password"
                name="currentPassword"
                value={formData.currentPassword}
                onChange={handleChange}
                className="input"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="label">New Password</label>
              <input
                type="password"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                className="input"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full py-3 flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4 mr-2" />
              {loading ? 'Saving...' : 'Change Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;