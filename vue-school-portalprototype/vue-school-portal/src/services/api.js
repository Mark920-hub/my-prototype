// API Service Layer
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true
});

// Request interceptor - add auth token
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

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Handle specific error codes
      if (error.response.status === 401) {
        // Token expired or invalid
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
  getMe: () => api.get('/auth/me'),
  changePassword: (data) => api.put('/auth/password', data),
  refreshToken: (refreshToken) => api.post('/auth/refresh-token', { refreshToken })
};

// Public API
export const publicAPI = {
  getStrands: () => api.get('/public/strands'),
  getAnnouncements: () => api.get('/public/announcements'),
  getSchoolInfo: () => api.get('/public/school-info')
};

// Student API
export const studentAPI = {
  getProfile: () => api.get('/student/profile'),
  updateProfile: (data) => api.put('/student/profile', data),
  getSchedule: () => api.get('/student/schedule'),
  getAttendance: (params) => api.get('/student/attendance', { params }),
  getGateTaps: (params) => api.get('/student/gate-taps', { params }),
  getStrands: () => api.get('/student/strands')
};

// Admin API
export const adminAPI = {
  getDashboardStats: () => api.get('/admin/dashboard-stats'),
  
  // Students
  getStudents: (params) => api.get('/admin/students', { params }),
  createStudent: (data) => api.post('/admin/students', data),
  updateStudent: (id, data) => api.put(`/admin/students/${id}`, data),
  deleteStudent: (id) => api.delete(`/admin/students/${id}`),
  
  // Attendance
  getAttendance: (params) => api.get('/admin/attendance', { params }),
  markAttendance: (data) => api.post('/admin/attendance', data),
  batchAttendance: (data) => api.post('/admin/attendance/batch', data),
  
  // Schedules
  getSchedules: (params) => api.get('/admin/schedules', { params }),
  createSchedule: (data) => api.post('/admin/schedules', data),
  updateSchedule: (id, data) => api.put(`/admin/schedules/${id}`, data),
  deleteSchedule: (id) => api.delete(`/admin/schedules/${id}`),
  
  // Gate Logs
  getGateLogs: (params) => api.get('/admin/gate-logs', { params }),
  
  // Strands
  getStrands: () => api.get('/admin/strands'),
  createStrand: (data) => api.post('/admin/strands', data),
  updateStrand: (id, data) => api.put(`/admin/strands/${id}`, data),
  
  // Announcements
  getAnnouncements: () => api.get('/admin/announcements'),
  createAnnouncement: (data) => api.post('/admin/announcements', data),
  
  // Sections
  getSections: () => api.get('/admin/sections'),
  createSection: (data) => api.post('/admin/sections', data)
};

export default api;
