import axios from 'axios';

const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getTitles = () => api.get('/titles/');
export const getTitleDetail = (id) => api.get(`/titles/${id}/`);

export const signup = (data) => api.post('/auth/signup/', data);
export const login = (data) => api.post('/auth/login/', data);

export default api;