import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, 
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       window.location.href = '/login';
//     }
//     return Promise.reject(error);
//   }
// );


api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
};

export const predictionAPI = {
  predict: (symptoms) => api.post('/predict', { symptoms }),
  getPredictionHistory: () => api.get('/predictions'),
};

export const doctorAPI = {
  getDoctors: (disease) => api.get(`/doctors${disease ? `?disease=${disease}` : ''}`),
  getDoctorPatients: () => api.get('/doctors/patients'),
};

export const reportAPI = {
  generateReport: (predictionId) => api.get(`/report/${predictionId}`, { responseType: 'blob' }),
};

export default api;
