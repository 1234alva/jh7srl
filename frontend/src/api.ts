import axios from 'axios';

const baseURL =
  window.location.port === '3001'
    ? 'http://localhost:3001/api'
    : '/api'; 

const api = axios.create({ baseURL });

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    console.log('Token usado en request:', token); // depuración
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error('⚠️ Token inválido o expirado. Haz login de nuevo.');
      localStorage.removeItem('token');
    }
    return Promise.reject(error);
  }
);

export default api;
