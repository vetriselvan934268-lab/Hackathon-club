import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Search, Filter, User, Mail, Phone, Building2, GraduationCap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import memberService from '../services/memberService';
import MemberCard from '../components/MemberCard';

const TeamMembers = () => {
  const { isOwner } = useAuth();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadMembers();
  }, [search]);

  const loadMembers = async () => {
    try {
      const res = await memberService.getMembers({ search });
      setMembers(res.data.members || []);
    } catch (error) {
      console.error('Members error:', error);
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">Team Members</h1>
            <p className="text-text-secondary">View and manage club members.</p>
          </div>
          {isOwner && (
            <button className="btn btn-primary">
              <User className="w-4 h-4 mr-2" />
              Add Member
            </button>
          )}
        </div>
      </motion.div>

      <div className="card-premium p-6">
        <div className="flex gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-3 w-4 h-4 text-text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input pl-10"
              placeholder="Search members by name, email, or department..."
            />
          </div>
          <button className="btn btn-outline px-4">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {members.map((member) => (
            <motion.div key={member.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <MemberCard member={member} />
            </motion.div>
          ))}
          {members.length === 0 && (
            <div className="col-span-3 card-premium p-12 text-center">
              <User className="w-16 h-16 text-text-muted mx-auto mb-4" />
              <p className="text-text-secondary">No members found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeamMembers;