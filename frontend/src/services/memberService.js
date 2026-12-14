import api from './api';

export const memberService = {
  getMembers: (params) => api.get('/members', { params }),
  addMember: (data) => api.post('/members', data),
  updateMember: (id, data) => api.put(`/members/${id}`, data),
  deleteMember: (id) => api.delete(`/members/${id}`),
  getMemberProfile: (id) => api.get(`/members/${id}/profile`),
  updateOwnProfile: (data) => api.put('/members/profile', data),
};

export default memberService;