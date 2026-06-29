import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
});

// Auto-attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('cf_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto-logout on 401 — but not on auth endpoints or auth pages
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      const url = err.config?.url || '';
      const isAuthEndpoint = url.includes('/auth/login') || url.includes('/auth/register') || url.includes('/auth/me');
      const isAuthPage = ['/login', '/register'].includes(window.location.pathname);

      if (!isAuthEndpoint && !isAuthPage) {
        localStorage.removeItem('cf_token');
        localStorage.removeItem('cf_user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);

export default api;
