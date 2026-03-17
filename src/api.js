import axios from 'axios';

const api = axios.create({
  baseURL: 'https://cmsback.sampaarsh.cloud',
});

// Request interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    // Only access localStorage if in browser environment
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
