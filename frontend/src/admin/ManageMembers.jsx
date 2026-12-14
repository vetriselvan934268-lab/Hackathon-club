import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Search, User, Trash2, Edit3, Mail, Phone, Building2, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import memberService from '../services/memberService';
import { error as showError } from '../context/NotificationContext';

const ManageMembers = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const { error } = { error: showError };

  useEffect(() => {
    loadMembers();
  }, [search]);

  const loadMembers = async () => {
    try {
      const res = await memberService.getMembers({ search });
      setMembers(res.data.members || []);
    } catch (err) {
      error(err.response?.data?.message || 'Failed to load members');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to remove this member?')) return;
    try {
      await memberService.deleteMember(id);
      setMembers(members.filter(m => m.id !== id));
    } catch (err) {
      error(err.response?.data?.message || 'Failed to delete member');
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
            <h1 className="text-2xl font-bold text-text-primary">Manage Members</h1>
            <p className="text-text-secondary">View and manage club team members.</p>
          </div>
          <Link to="/admin/members/add" className="btn btn-primary">
            <User className="w-4 h-4 mr-2" />
            Add Member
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
            placeholder="Search members..."
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="pb-3 text-text-muted text-sm font-medium">Member</th>
                <th className="pb-3 text-text-muted text-sm font-medium">Email</th>
                <th className="pb-3 text-text-muted text-sm font-medium">Role</th>
                <th className="pb-3 text-text-muted text-sm font-medium">Department</th>
                <th className="pb-3 text-text-muted text-sm font-medium">Status</th>
                <th className="pb-3 text-text-muted text-sm font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <motion.tr
                  key={member.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border-b border-border/50 hover:bg-bg-card/50 transition"
                >
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-medium">
                        {member.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium text-text-primary">{member.name}</p>
                        <p className="text-xs text-text-muted">{member.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 text-text-secondary">{member.email}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${member.role === 'owner' ? 'bg-red-900/20 text-red-400' : 'bg-primary/10 text-primary'}`}>
                      {member.role}
                    </span>
                  </td>
                  <td className="py-4 text-text-secondary">{member.department || '-'}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${member.is_active ? 'bg-green-900/20 text-green-400' : 'bg-red-900/20 text-red-400'}`}>
                      {member.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <Link to={`/members/${member.id}/profile`} className="text-primary text-sm hover:underline mr-3">
                      View
                    </Link>
                    <button onClick={() => handleDelete(member.id)} className="text-red-400 text-sm hover:underline">
                      Remove
                    </button>
                  </td>
                </motion.tr>
              ))}
              {members.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-12 text-center">
                    <User className="w-16 h-16 text-text-muted mx-auto mb-4" />
                    <p className="text-text-secondary">No members found.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageMembers;