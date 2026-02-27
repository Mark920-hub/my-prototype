// Auth Composable - Manages authentication state
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { authAPI } from '../services/api.js';

const user = ref(null);
const token = ref(null);
const loading = ref(false);
const error = ref(null);

// Initialize from localStorage
const initAuth = () => {
  const storedToken = localStorage.getItem('token');
  const storedUser = localStorage.getItem('user');
  
  if (storedToken && storedUser) {
    token.value = storedToken;
    user.value = JSON.parse(storedUser);
  }
};

// Initialize on load
initAuth();

export function useAuth() {
  const router = useRouter();
  
  const isAuthenticated = computed(() => !!token.value);
  const isStudent = computed(() => user.value?.role === 'student');
  const isAdmin = computed(() => user.value?.role === 'admin' || user.value?.role === 'superadmin');
  const isSuperAdmin = computed(() => user.value?.role === 'superadmin');

  const login = async (credentials) => {
    loading.value = true;
    error.value = null;
    
    try {
      const response = await authAPI.login(credentials);
      const { data } = response.data;
      
      // Store token and user
      token.value = data.accessToken;
      user.value = data.user;
      
      localStorage.setItem('token', data.accessToken);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.error || 'Login failed. Please try again.';
      error.value = message;
      return { success: false, error: message };
    } finally {
      loading.value = false;
    }
  };

  const logout = async () => {
    loading.value = true;
    
    try {
      await authAPI.logout();
    } catch (err) {
      // Continue with logout even if API fails
    } finally {
      // Clear state
      token.value = null;
      user.value = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      loading.value = false;
      router.push('/login');
    }
  };

  const fetchUser = async () => {
    if (!token.value) return;
    
    try {
      const response = await authAPI.getMe();
      user.value = response.data.data;
      localStorage.setItem('user', JSON.stringify(response.data.data));
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
      }
    }
  };

  const register = async (userData) => {
    loading.value = true;
    error.value = null;
    
    try {
      const response = await authAPI.register(userData);
      const { data } = response.data;
      
      token.value = data.accessToken;
      user.value = data.user;
      
      localStorage.setItem('token', data.accessToken);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.error || 'Registration failed. Please try again.';
      error.value = message;
      return { success: false, error: message };
    } finally {
      loading.value = false;
    }
  };

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    isStudent,
    isAdmin,
    isSuperAdmin,
    login,
    logout,
    fetchUser,
    register
  };
}
