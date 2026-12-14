import { motion } from 'framer-motion';
import { useState } from 'react';
import { Lock, Shield, LogOut, Bell, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { error as showError, success as showSuccess } from '../context/NotificationContext';

const Settings = () => {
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
        <h1 className="text-2xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary">Manage your account settings.</p>
      </motion.div>

      <div className="max-w-lg mx-auto">
        <div className="card-premium p-8">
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

        <div className="mt-8 card-premium p-8">
          <h3 className="font-bold text-text-primary mb-6">Account</h3>
          <div className="space-y-3">
            <button
              onClick={async () => {
                try {
                  await logout();
                } catch (e) {
                  // ignore
                }
              }}
              className="btn btn-danger w-full py-3 flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;