import { motion } from 'framer-motion';
import { useState } from 'react';
import { Mail, Send, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import emailService from '../services/emailService';

const EmailCenter = () => {
  const { user, isOwner } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ recipient_email: '', subject: '', content: '' });
  const [emailRequests, setEmailRequests] = useState([]);
  const [requestsLoading, setRequestsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSend = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await emailService.sendEmail(formData);
      alert('Email sent successfully!');
      setFormData({ recipient_email: '', subject: '', content: '' });
      loadRequests();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to send email');
    } finally {
      setLoading(false);
    }
  };

  const loadRequests = async () => {
    if (!isOwner) return;
    try {
      setRequestsLoading(true);
      const res = await emailService.getEmailRequests({ status: 'pending' });
      setEmailRequests(res.data.requests || []);
    } catch (err) {
      console.error('Requests error:', err);
    } finally {
      setRequestsLoading(false);
    }
  };

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await emailService.createEmailRequest(formData);
      alert('Email request submitted successfully!');
      setFormData({ recipient_email: '', subject: '', content: '' });
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Email Center</h1>
        <p className="text-text-secondary">Manage email communications for the club.</p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2"
        >
          <div className="card-premium p-6 mb-6">
            <h3 className="font-bold text-text-primary mb-6">Compose Email</h3>
            <form onSubmit={isOwner ? handleSend : handleRequestSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="label">Recipient Email</label>
                <input
                  type="email"
                  name="recipient_email"
                  value={formData.recipient_email}
                  onChange={handleChange}
                  className="input"
                  placeholder="member@college.edu"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="label">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="input"
                  placeholder="Email subject"
                  required
                />
              </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="card-premium p-6">
            <h3 className="font-bold text-text-primary mb-6">
              {isOwner ? 'Pending Email Requests' : 'Email Request History'}
            </h3>
            {requestsLoading ? (
              <div className="flex items-center justify-center h-40">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            ) : emailRequests.length === 0 ? (
              <div className="text-center py-8">
                <Clock className="w-12 h-12 text-text-muted mx-auto mb-4" />
                <p className="text-text-secondary">No {isOwner ? 'pending requests' : 'requests'} found.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {emailRequests.map((req) => (
                  <div key={req.id} className="p-4 rounded-lg bg-bg-card border border-border">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-bold text-text-primary">{req.subject}</h4>
                      <span className={`text-xs font-medium badge ${req.status === 'pending' ? 'badge-warning' : req.status === 'approved' ? 'badge-success' : 'badge-error'}`}>
                        {req.status}
                      </span>
                    </div>
                    <p className="text-sm text-text-secondary mb-2">{req.recipient_email}</p>
                    <p className="text-xs text-text-muted">{req.description}</p>
                    {req.reason && (
                      <p className="text-xs text-text-muted mt-1"><strong>Reason:</strong> {req.reason}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default EmailCenter;
              <div className="space-y-2">
                <label className="label">Email Content</label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  className="input min-h-[200px] resize-y"
                  placeholder="Write your email content here..."
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full py-3 flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                {isOwner ? 'Send Email' : 'Submit Request'}
              </button>
              <p className="text-xs text-text-muted">
                {isOwner
                  ? 'Emails are sent via Brevo API securely from the backend.'
                  : 'Your request will be reviewed by the owner before sending.'}
              </p>
            </form>
          </div>