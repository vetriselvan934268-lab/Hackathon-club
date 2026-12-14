import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Search, Mail, Clock, CheckCircle2 } from 'lucide-react';
import emailService from '../services/emailService';
import { error as showError } from '../context/NotificationContext';

const ManageRequests = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { error } = { error: showError };

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    try {
      const res = await emailService.getEmailLogs();
      setLogs(res.data.logs || []);
    } catch (err) {
      error(err.response?.data?.message || 'Failed to load email logs');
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
        <h1 className="text-2xl font-bold text-text-primary">Email History</h1>
        <p className="text-text-secondary">View sent email delivery logs.</p>
      </motion.div>

      <div className="card-premium p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="pb-3 text-text-muted text-sm font-medium">Recipient</th>
                <th className="pb-3 text-text-muted text-sm font-medium">Subject</th>
                <th className="pb-3 text-text-muted text-sm font-medium">Status</th>
                <th className="pb-3 text-text-muted text-sm font-medium text-right">Sent At</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="border-b border-border/50">
                  <td className="py-4 text-text-secondary">{log.recipient_email}</td>
                  <td className="py-4 text-text-secondary">{log.subject}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${log.status === 'sent' ? 'bg-green-900/20 text-green-400' : 'bg-yellow-900/20 text-yellow-400'}`}>
                      {log.status}
                    </span>
                  </td>
                  <td className="py-4 text-text-muted text-sm text-right">
                    {new Date(log.sent_at).toLocaleString()}
                  </td>
                </tr>
              ))}
              {logs.length === 0 && (
                <tr>
                  <td colSpan="4" className="py-12 text-center">
                    <Clock className="w-16 h-16 text-text-muted mx-auto mb-4" />
                    <p className="text-text-secondary">No email logs found.</p>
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

export default ManageRequests;