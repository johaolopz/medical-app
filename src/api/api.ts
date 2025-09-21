import axios, { AxiosInstance } from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || '/';

function createApi(): AxiosInstance {
  const instance = axios.create({
    baseURL: API_BASE,
    headers: { 'Content-Type': 'application/json' },
    timeout: 15000,
  });

  instance.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  instance.interceptors.response.use(
    (res) => res,
    (error) => {
      console.error('[API] Error', error?.response?.status, error?.message);
      return Promise.reject(error);
    },
  );

  return instance;
}

export const api = createApi();
