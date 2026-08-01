import { APP_CONFIG, ENV } from '@/configs';
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: ENV.apiUrl,
  timeout: APP_CONFIG.apiTimeout,
  headers: {
    Accept: 'application/json',
  },
});
