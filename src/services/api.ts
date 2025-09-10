import axios from 'axios';
import Cookies from 'js-cookie';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5555';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token and redirect to login
      Cookies.remove('auth_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: async (username: string, password: string) => {
    const response = await api.post('/auth/login', { username, password });
    return response.data;
  },
};

export const dashboardAPI = {
  getChartsInfo: async () => {
    const response = await api.get('/dashboard/charts-info');
    return response.data;
  },
  
  getStatsData: async () => {
    const response = await api.get('/dashboard/stats');
    return response.data;
  },
  
  getBenefitsVerificationData: async () => {
    const response = await api.get('/dashboard/benefits-verification');
    return response.data;
  },
  
  getProductOrderAnalysisData: async () => {
    const response = await api.get('/dashboard/product-order-analysis');
    return response.data;
  },
  
  getProductsOrderedData: async () => {
    const response = await api.get('/dashboard/products-ordered');
    return response.data;
  },
  
  getAreaChartData: async () => {
    const response = await api.get('/dashboard/area-chart');
    return response.data;
  },
};

export default api;
