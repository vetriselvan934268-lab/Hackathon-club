import { motion } from 'framer-motion';
import { Mail, Phone, Building2, GraduationCap, Shield } from 'lucide-react';

const MemberCard = ({ member }) => {
  const roleIcons = {
    owner: <Shield className="w-4 h-4" />,
    member: <GraduationCap className="w-4 h-4" />,
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="card-premium group animate-fade-in"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-xl overflow-hidden">
          {member.name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-text-primary">{member.name}</h3>
          <p className="text-text-muted text-sm">{member.email}</p>
        </div>
        <div className="flex items-center gap-2 bg-border/50 px-3 py-1.5 rounded-lg">
          {member.role === 'owner' ? (
            <span className="flex items-center gap-1 text-error text-xs">
              <Shield className="w-3 h-3" />
              Owner
            </span>
          ) : (
            <span className="flex items-center gap-1 text-primary text-xs">
              <GraduationCap className="w-3 h-3" />
              Member
            </span>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {member.phone && (
          <div className="flex items-center gap-3 p-2 bg-border/30 rounded">
            <Phone className="w-4 h-4 text-text-muted" />
            <span className="text-sm text-text-secondary">{member.phone}</span>
          </div>
        )}
        {member.department && (
          <div className="flex items-center gap-3 p-2 bg-border/30 rounded">
            <Building2 className="w-4 h-4 text-text-muted" />
            <span className="text-sm text-text-secondary">{member.department}</span>
          </div>
        )}
        {member.year_of_study && (
          <div className="flex items-center gap-3 p-2 bg-border/30 rounded">
            <GraduationCap className="w-4 h-4 text-text-muted" />
            <span className="text-sm text-text-secondary">{member.year_of_study}</span>
          </div>
        )}
      </div>

      <div className="mt-4 flex gap-2">
        <button className="flex-1 btn btn-sm btn-outline">
          <Mail className="w-3 h-3 mr-1" />
          Message
        </button>
        <button className="flex-1 btn btn-sm btn-secondary">
          View Profile
        </button>
      </div>
    </motion.div>
  );
};

export default MemberCard;