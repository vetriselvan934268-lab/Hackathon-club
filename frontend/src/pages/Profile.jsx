import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { User, Mail, Phone, Building2, GraduationCap, Edit2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import memberService from '../services/memberService';
import { error as showError, success as showSuccess } from '../context/NotificationContext';

const Profile = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    department: user?.department || '',
    year_of_study: user?.year_of_study || '',
  });
  const { error, success } = { error: showError, success: showSuccess };

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await memberService.getMemberProfile(user.id);
      const member = res.data.member;
      setFormData({
        name: member.name || '',
        email: member.email || '',
        phone: member.phone || '',
        department: member.department || '',
        year_of_study: member.year_of_study || '',
      });
    } catch (err) {
      error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await memberService.updateOwnProfile(formData);
      success('Profile updated successfully!');
      // Refresh user data
    } catch (err) {
      error(err.response?.data?.message || 'Failed to update profile');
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
        <h1 className="text-2xl font-bold text-text-primary">Profile</h1>
        <p className="text-text-secondary">Manage your personal information.</p>
      </motion.div>

      <div className="max-w-2xl mx-auto">
        <div className="card-premium p-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-2xl mb-0">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-bold text-text-primary">{user?.name}</h2>
              <p className="text-text-secondary">{user?.email}</p>
              <p className="text-xs text-text-muted mt-1">Role: {user?.role}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="label">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="input"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="input"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="label">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="input"
                placeholder="+1 (555) 000-0000"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="label">Department</label>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className="input"
                  placeholder="Computer Science"
                />
              </div>
              <div className="space-y-2">
                <label className="label">Year of Study</label>
                <input
                  type="text"
                  name="year_of_study"
                  value={formData.year_of_study}
                  onChange={handleChange}
                  className="input"
                  placeholder="2nd Year"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full py-3 flex items-center justify-center gap-2"
            >
              <Edit2 className="w-4 h-4 mr-2" />
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;