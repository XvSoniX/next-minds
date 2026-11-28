import axios from 'axios';

// In production / browser, empty string uses relative paths (/api/v1/...) 
// which Nginx proxies directly to backend regardless of IP or domain!
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});
