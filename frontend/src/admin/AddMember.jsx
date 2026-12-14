import { motion } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Building2, GraduationCap, ArrowLeft } from 'lucide-react';
import memberService from '../services/memberService';
import { error as showError, success as showSuccess } from '../context/NotificationContext';

const AddMember = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    department: '',
    year_of_study: '',
    role: 'member',
  });
  const { error, success } = { error: showError, success: showSuccess };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await memberService.addMember(formData);
      success('Member added successfully. Invitation email sent.');
      navigate('/admin/members');
    } catch (err) {
      error(err.response?.data?.message || 'Failed to add member');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center gap-2">
          <ArrowLeft className="w-4 h-4 text-text-muted hover:text-text-primary cursor-pointer" onClick={() => navigate('/admin/members')} />
          <span className="text-text-muted text-sm">Back to Members</span>
        </div>
        <h1 className="text-2xl font-bold text-text-primary mt-4">Add New Member</h1>
        <p className="text-text-secondary">Invite a new member to the club.</p>
      </motion.div>

      <div className="max-w-2xl mx-auto">
        <form onSubmit={handleSubmit} className="card-premium p-8 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="label">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input"
                placeholder="John Doe"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="label">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input"
                placeholder="john@college.edu"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="input"
              placeholder="••••••••"
              required
            />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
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
          </div>
          <div className="grid md:grid-cols-2 gap-6">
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
            <div className="space-y-2">
              <label className="label">Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="input"
              >
                <option value="member">Member</option>
              </select>
              <p className="text-xs text-text-muted mt-1">Only owners can be assigned owner role during setup.</p>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full py-3 flex items-center justify-center gap-2"
          >
            <User className="w-4 h-4 mr-2" />
            {loading ? 'Adding Member...' : 'Add Member & Send Invitation'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddMember;