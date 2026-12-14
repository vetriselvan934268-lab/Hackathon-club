import api from './api';

export const emailService = {
  sendEmail: (data) => api.post('/email/send', data),
  createEmailRequest: (data) => api.post('/email/request', data),
  getEmailRequests: (params) => api.get('/email/requests', { params }),
  updateEmailRequest: (id, data) => api.put(`/email/requests/${id}`, data),
  getEmailLogs: () => api.get('/email/logs'),
};

export default emailService;