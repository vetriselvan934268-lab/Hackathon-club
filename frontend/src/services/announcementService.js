import api from './api';

export const announcementService = {
  getAnnouncements: (params) => api.get('/announcements', { params }),
  createAnnouncement: (data) => api.post('/announcements', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getAnnouncement: (id) => api.get(`/announcements/${id}`),
  updateAnnouncement: (id, data) => api.put(`/announcements/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  deleteAnnouncement: (id) => api.delete(`/announcements/${id}`),
};

export default announcementService;