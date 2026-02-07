import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: (username, password) =>
    api.post('/auth/register', { username, password }),
  
  login: (username, password) =>
    api.post('/auth/login', { username, password }),
};

export const documentService = {
  upload: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/documents/upload', formData);
  },

  verify: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/documents/verify', formData);
  },

  getMyDocuments: () => api.get('/documents/my-documents'),

  registerOnBlockchain: (id, privateKey) =>
    api.post(`/documents/${id}/register-blockchain`, null, {
      headers: { 'X-Private-Key': privateKey },
    }),
};

export default api;
