import axios from "axios";

// Create axios instance with base configuration
const api = axios.create({
  baseURL: "http://localhost:8081/api", // Change this if your backend URL is different
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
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

// Authentication API calls
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/me'),
};

// Tourist attractions API calls
export const attractionsAPI = {
  getAll: () => api.get('/attractions'),
  getById: (id) => api.get(`/attractions/${id}`),
  create: (attractionData) => api.post('/attractions', attractionData),
  update: (id, attractionData) => api.put(`/attractions/${id}`, attractionData),
  delete: (id) => api.delete(`/attractions/${id}`),
};

// Reviews API calls
export const reviewsAPI = {
  getByAttraction: (attractionId) => api.get(`/attractions/${attractionId}/reviews`),
  create: (reviewData) => api.post('/reviews', reviewData),
  update: (id, reviewData) => api.put(`/reviews/${id}`, reviewData),
  delete: (id) => api.delete(`/reviews/${id}`),
  getByUser: (userId) => api.get(`/users/${userId}/reviews`),
};

// User API calls
export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (userData) => api.put('/users/profile', userData),
  getUsers: () => api.get('/users'),
};

export default api;
