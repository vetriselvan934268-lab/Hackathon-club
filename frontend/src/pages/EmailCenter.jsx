import { motion } from 'framer-motion';
import { useState } from 'react';
import { Mail, Send, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import emailService from '../services/emailService';

const EmailCenter = () => {
  const { isOwner } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ recipient_email: '', subject: '', content: '' });
  const [emailRequests, setEmailRequests] = useState([]);
  const [requestsLoading, setRequestsLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const loadRequests = async () => {
    if (!isOwner) return;
    try {
      setRequestsLoading(true);
      const response = await emailService.getEmailRequests({ status: 'pending' });
      setEmailRequests(response.data.requests || []);
    } catch (error) {
      console.error('Requests error:', error);
    } finally {
      setRequestsLoading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      if (isOwner) {
        await emailService.sendEmail(formData);
        alert('Email sent successfully!');
        loadRequests();
      } else {
        await emailService.createEmailRequest(formData);
        alert('Email request submitted successfully!');
      }
      setFormData({ recipient_email: '', subject: '', content: '' });
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to submit email');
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
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="label" htmlFor="recipient_email">Recipient Email</label>
                <input
                  id="recipient_email"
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
                <label className="label" htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="input"
                  placeholder="Email subject"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="label" htmlFor="content">Email Content</label>
                <textarea
                  id="content"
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
                {emailRequests.map((request) => (
                  <div key={request.id} className="p-4 rounded-lg bg-bg-card border border-border">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-bold text-text-primary">{request.subject}</h4>
                      <span className={`text-xs font-medium badge ${request.status === 'pending' ? 'badge-warning' : request.status === 'approved' ? 'badge-success' : 'badge-error'}`}>
                        {request.status}
                      </span>
                    </div>
                    <p className="text-sm text-text-secondary mb-2">{request.recipient_email}</p>
                    <p className="text-xs text-text-muted">{request.description}</p>
                    {request.reason && (
                      <p className="text-xs text-text-muted mt-1">
                        <strong>Reason:</strong> {request.reason}
                      </p>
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
