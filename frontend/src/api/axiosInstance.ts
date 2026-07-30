import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';

// Base API configuration – proxied to http://localhost:8081 via vite.config.ts
const API_BASE_URL = '/api/v1';

export const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Request Interceptor: Attach JWT Token to every outgoing request
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('codesolve_jwt_token');
    if (token && config.headers && !token.startsWith('codesolve_perm_token')) {
      config.headers.Authorization = `Bearer ${token}`;
    } else if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Pass errors through cleanly without wiping session
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export default axiosInstance;
