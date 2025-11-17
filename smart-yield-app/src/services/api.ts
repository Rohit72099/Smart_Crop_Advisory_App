import axios from 'axios';

// Keep the relative base URL so Vite proxy can forward to backend during dev
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

export const apiService = {
  // Crop Recommendations
  getCropRecommendations: async (soilType: string, state?: string) => {
    const res = await api.get('/crops/recommend', { params: { soilType, state } });
    return res.data;
  },

  // Fertilizer Guide
  getFertilizerGuide: async (crop: string) => {
    const res = await api.get(`/fertilizers/crop/${encodeURIComponent(crop)}`);
    return res.data;
  },

  // Weather Information
  getWeatherInfo: async (district: string) => {
    const res = await api.get(`/weather/district/${encodeURIComponent(district)}`);
    return res.data;
  },

  // Expert Query - submit
  submitQuery: async (payload: { farmerName: string; farmerEmail: string; district: string; query: string; category?: string }) => {
    const res = await api.post('/queries', payload);
    return res.data;
  },

  // Admin - Get Queries
  getQueries: async () => {
    const res = await api.get('/queries');
    return res.data;
  },

  // Auth - register/login
  register: async (payload: { name: string; email: string; password: string; role?: string }) => {
    const res = await api.post('/auth/register', payload);
    return res.data;
  },

  login: async (payload: { email: string; password: string }) => {
    const res = await api.post('/auth/login', payload);
    return res.data;
  },

  // Users
  getUser: async (id: string) => {
    const res = await api.get(`/users/${id}`);
    return res.data;
  },
};

export default api;
