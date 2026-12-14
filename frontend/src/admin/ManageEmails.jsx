import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Search, Mail, Send, Clock, CheckCircle2 } from 'lucide-react';
import emailService from '../services/emailService';
import { error as showError } from '../context/NotificationContext';

const ManageEmails = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const { error } = { error: showError };

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      const res = await emailService.getEmailRequests();
      setRequests(res.data.requests || []);
    } catch (err) {
      error(err.response?.data?.message || 'Failed to load requests');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id, status) => {
    try {
      await emailService.updateEmailRequest(id, { status });
      setRequests(requests.map(r => r.id === id ? { ...r, status } : r));
    } catch (err) {
      error(err.response?.data?.message || 'Failed to update request');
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
        <h1 className="text-2xl font-bold text-text-primary">Email Requests</h1>
        <p className="text-text-secondary">Review and manage email requests from members.</p>
      </motion.div>

      <div className="card-premium p-6">
        <div className="space-y-4">
          {requests.length === 0 ? (
            <div className="text-center py-12">
              <Clock className="w-16 h-16 text-text-muted mx-auto mb-4" />
              <p className="text-text-secondary">No email requests found.</p>
            </div>
          ) : (
            requests.map((req) => (
              <motion.div key={req.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card-premium p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-text-primary">{req.subject}</h3>
                    <p className="text-text-secondary text-sm">{req.recipient_email}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${req.status === 'pending' ? 'bg-yellow-900/20 text-yellow-400' : req.status === 'approved' ? 'bg-green-900/20 text-green-400' : 'bg-red-900/20 text-red-400'}`}>
                    {req.status}
                  </span>
                </div>
                <p className="text-text-secondary text-sm mb-4 line-clamp-2">{req.description}</p>
                {req.reason && (
                  <p className="text-xs text-text-muted mb-4"><strong>Reason:</strong> {req.reason}</p>
                )}
                <div className="flex gap-3">
                  <button
                    onClick={() => handleUpdate(req.id, 'approved')}
                    disabled={req.status !== 'pending'}
                    className="flex-1 btn btn-sm btn-secondary text-center"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleUpdate(req.id, 'rejected')}
                    disabled={req.status !== 'pending'}
                    className="flex-1 btn btn-sm btn-danger text-center"
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => handleUpdate(req.id, 'sent')}
                    disabled={req.status !== 'approved'}
                    className="flex-1 btn btn-sm btn-primary text-center"
                  >
                    Mark Sent
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageEmails;