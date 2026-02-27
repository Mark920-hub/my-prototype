<template>
  <nav class="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
            <span class="text-white font-bold text-lg">Logo</span>
          </div>
          <span class="text-xl font-bold text-gray-800">STNHS</span>
        </div>

        <!-- Navigation Links -->
        <div class="hidden md:flex items-center space-x-2">
          <!-- Public Pages - Show when NOT logged in -->
          <template v-if="!currentUser">
            <router-link to="/"
                         class="px-4 py-2 rounded-lg font-medium transition-colors"
                         :class="$route.path === '/' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-50'">
              Home
            </router-link>
            <router-link to="/about"
                         class="px-4 py-2 rounded-lg font-medium transition-colors"
                         :class="$route.path === '/about' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-50'">
              About
            </router-link>
            <router-link to="/strands"
                         class="px-4 py-2 rounded-lg font-medium transition-colors"
                         :class="$route.path === '/strands' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-50'">
              Strands
            </router-link>
            <router-link to="/contact"
                         class="px-4 py-2 rounded-lg font-medium transition-colors"
                         :class="$route.path === '/contact' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-50'">
              Contact
            </router-link>
          </template>
          
          <!-- Authenticated Pages - Show when logged in -->
          <template v-else>
            <router-link v-if="currentUser?.role !== 'student'" 
                         to="/dashboard"
                         class="px-4 py-2 rounded-lg font-medium transition-colors"
                         :class="$route.path === '/dashboard' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-50'">
              Dashboard
            </router-link>
            
            <router-link to="/student"
                         class="px-4 py-2 rounded-lg font-medium transition-colors"
                         :class="$route.path === '/student' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-50'">
              Student Portal
            </router-link>
            
            <router-link v-if="currentUser?.role !== 'student'" 
                         to="/admin"
                         class="px-4 py-2 rounded-lg font-medium transition-colors"
                         :class="$route.path === '/admin' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-50'">
              Admin Portal
            </router-link>
            
            <router-link v-if="currentUser?.role === 'superadmin'" 
                         to="/superadmin"
                         class="px-4 py-2 rounded-lg font-medium transition-colors"
                         :class="$route.path === '/superadmin' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-50'">
              Super Admin
            </router-link>
          </template>
        </div>

        <!-- User Menu -->
        <div class="flex items-center space-x-4">
          <!-- Show login/register buttons when NOT logged in -->
          <template v-if="!currentUser">
            <router-link to="/login"
                         class="px-4 py-2 text-primary-600 font-medium hover:bg-primary-50 rounded-lg transition-colors">
              Login
            </router-link>
            <router-link to="/login?tab=signup"
                         class="px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors">
              Sign Up
            </router-link>
          </template>
          
          <!-- Show user dropdown when logged in -->
          <template v-else>
            <span class="px-3 py-1 rounded-full text-sm font-medium"
                  :class="roleBadgeClass">
              {{ roleLabel }}
            </span>
            
            <div class="relative">
              <button @click="showUserMenu = !showUserMenu" 
                      class="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                <img :src="currentUser.avatar" 
                     :alt="currentUser.name" 
                     class="w-9 h-9 rounded-full object-cover">
                <span class="font-medium text-gray-700 hidden sm:block">{{ currentUser.name }}</span>
                <svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>
              
              <!-- Dropdown Menu -->
              <div v-if="showUserMenu" 
                   class="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                <div class="px-4 py-2 border-b border-gray-100">
                  <p class="font-medium text-gray-800">{{ currentUser.name }}</p>
                  <p class="text-sm text-gray-500">{{ currentUser.email }}</p>
                </div>
                <router-link to="/profile"
                            @click="showUserMenu = false"
                            class="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-50 transition-colors flex items-center space-x-2">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                  <span>View Profile</span>
                </router-link>
                <button @click="handleLogout" 
                        class="w-full px-4 py-2 text-left text-red-600 hover:bg-red-50 transition-colors flex items-center space-x-2">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
                  </svg>
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>

    <!-- Mobile Menu Button -->
    <div class="md:hidden border-t border-gray-100 px-4 py-2">
      <div class="flex space-x-2 overflow-x-auto">
        <!-- Public Pages - Show when NOT logged in -->
        <template v-if="!currentUser">
          <router-link to="/"
                       class="px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap"
                       :class="$route.path === '/' ? 'bg-primary-100 text-primary-700' : 'text-gray-600'">
            Home
          </router-link>
          <router-link to="/about"
                       class="px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap"
                       :class="$route.path === '/about' ? 'bg-primary-100 text-primary-700' : 'text-gray-600'">
            About
          </router-link>
          <router-link to="/strands"
                       class="px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap"
                       :class="$route.path === '/strands' ? 'bg-primary-100 text-primary-700' : 'text-gray-600'">
            Strands
          </router-link>
          <router-link to="/contact"
                       class="px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap"
                       :class="$route.path === '/contact' ? 'bg-primary-100 text-primary-700' : 'text-gray-600'">
            Contact
          </router-link>
        </template>
        
        <!-- Authenticated Pages - Show when logged in -->
        <template v-else>
          <router-link v-if="currentUser?.role !== 'student'" 
                       to="/dashboard"
                       class="px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap"
                       :class="$route.path === '/dashboard' ? 'bg-primary-100 text-primary-700' : 'text-gray-600'">
            Dashboard
          </router-link>
          <router-link to="/student"
                       class="px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap"
                       :class="$route.path === '/student' ? 'bg-primary-100 text-primary-700' : 'text-gray-600'">
            Student
          </router-link>
          <router-link v-if="currentUser?.role !== 'student'" 
                       to="/admin"
                       class="px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap"
                       :class="$route.path === '/admin' ? 'bg-primary-100 text-primary-700' : 'text-gray-600'">
            Admin
          </router-link>
          <router-link v-if="currentUser?.role === 'superadmin'" 
                       to="/superadmin"
                       class="px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap"
                       :class="$route.path === '/superadmin' ? 'bg-primary-100 text-primary-700' : 'text-gray-600'">
            Super Admin
          </router-link>
        </template>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed, inject, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const currentUser = inject('currentUser')
const logout = inject('logout')

const showUserMenu = ref(false)

const roleLabel = computed(() => {
  if (!currentUser.value) return ''
  const roles = {
    student: 'Student',
    admin: 'Admin',
    superadmin: 'Super Admin'
  }
  return roles[currentUser.value.role] || 'User'
})

const roleBadgeClass = computed(() => {
  if (!currentUser.value) return ''
  const classes = {
    student: 'bg-blue-100 text-blue-700',
    admin: 'bg-purple-100 text-purple-700',
    superadmin: 'bg-yellow-100 text-yellow-700'
  }
  return classes[currentUser.value.role] || 'bg-gray-100 text-gray-700'
})

const handleLogout = () => {
  logout()
  router.push('/login')
  showUserMenu.value = false
}

// Close menu when clicking outside
const handleClickOutside = (event) => {
  if (!event.target.closest('.relative')) {
    showUserMenu.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
/* Component-specific styles */
</style>
