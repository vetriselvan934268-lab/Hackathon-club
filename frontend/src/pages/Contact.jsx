import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, ArrowLeft } from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';
import contactService from '../services/contactService';

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const { success, error } = useNotifications();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await contactService.createContact(formData);
      success('Message sent successfully! We will get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      error(err.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 px-6 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <LinkBack />
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Contact Us</h1>
          <p className="text-text-secondary">Have questions? We'd love to hear from you.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 card-premium p-8 md:p-12">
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
                placeholder="john@example.com"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="label">Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="input"
              placeholder="Inquiry about membership"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="label">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="input min-h-[150px] resize-y"
              placeholder="Tell us more about your inquiry..."
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full py-3 flex items-center justify-center gap-2"
          >
            <Send className="w-5 h-5" />
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {[{
            icon: <Mail className="w-5 h-5 text-primary" />,
            title: 'Email',
            text: 'contact@hackathonclub.edu'
          }, {
            icon: <Phone className="w-5 h-5 text-primary" />,
            title: 'Phone',
            text: '+1 (555) 123-4567'
          }, {
            icon: <MapPin className="w-5 h-5 text-primary" />,
            title: 'Location',
            text: 'College Campus, Room 204'
          }].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-xl bg-bg-card border border-border text-center"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                {item.icon}
              </div>
              <h4 className="font-bold text-text-primary mb-2">{item.title}</h4>
              <p className="text-text-secondary">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

const LinkBack = () => {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate('/')}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-2 text-text-muted hover:text-text-primary transition mb-8"
    >
      <ArrowLeft className="w-4 h-4" />
      Back to Home
    </button>
  );
};

export default Contact;