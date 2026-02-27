<template>
  <div id="app" class="min-h-screen">
    <Navbar v-if="showNavbar" />
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
    
    <!-- Toast Notification -->
    <div v-if="toast.show" 
         class="fixed bottom-4 right-4 z-50 px-6 py-3 rounded-xl shadow-lg flex items-center space-x-3"
         :class="toast.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path v-if="toast.type === 'success'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
        <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
      </svg>
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, provide, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import Navbar from './components/Navbar.vue'

const router = useRouter()
const route = useRoute()

// Auth state
const currentUser = ref(null)
const users = ref([
  { id: 1, name: 'Juan dela Cruz', email: 'student@school.com', password: '123', role: 'student', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { id: 2, name: 'Maria Santos', email: 'admin@school.com', password: '123', role: 'admin', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
  { id: 3, name: 'Pedro Reyes', email: 'super@school.com', password: '123', role: 'superadmin', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop' }
])

// Toast state
const toast = ref({ show: false, message: '', type: 'success' })

// School data
const schoolStats = ref([
  { value: '1,247', label: 'Total Students', bgColor: 'bg-blue-100', iconColor: 'text-blue-600', icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>' },
  { value: '82', label: 'Total Teachers', bgColor: 'bg-green-100', iconColor: 'text-green-600', icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>' },
  { value: '45', label: 'Years of Excellence', bgColor: 'bg-purple-100', iconColor: 'text-purple-600', icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>' },
  { value: '15:1', label: 'Student-Teacher Ratio', bgColor: 'bg-orange-100', iconColor: 'text-orange-600', icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>' }
])

const scheduleData = ref([
  { id: 1, day: 'Monday', time: '09:00 - 10:00', subject: 'Mathematics', teacher: 'G. Reyes', room: '101' },
  { id: 2, day: 'Monday', time: '10:30 - 11:30', subject: 'Science', teacher: 'G. Cruz', room: '102' },
  { id: 3, day: 'Tuesday', time: '09:00 - 10:00', subject: 'English', teacher: 'G. Bautista', room: '103' },
  { id: 4, day: 'Tuesday', time: '10:30 - 11:30', subject: 'History', teacher: 'G. Mendoza', room: '104' },
  { id: 5, day: 'Wednesday', time: '09:00 - 10:00', subject: 'Mathematics', teacher: 'G. Reyes', room: '101' },
  { id: 6, day: 'Wednesday', time: '10:30 - 11:30', subject: 'Art', teacher: 'G. Garcia', room: '105' },
  { id: 7, day: 'Thursday', time: '09:00 - 10:00', subject: 'Science', teacher: 'G. Cruz', room: '102' },
  { id: 8, day: 'Thursday', time: '10:30 - 11:30', subject: 'English', teacher: 'G. Bautista', room: '103' },
  { id: 9, day: 'Friday', time: '09:00 - 10:00', subject: 'Physical Education', teacher: 'G. Torres', room: 'Gym' },
  { id: 10, day: 'Friday', time: '10:30 - 11:30', subject: 'History', teacher: 'G. Mendoza', room: '104' }
])

const attendanceData = ref([
  { date: '2024-01-22', day: 'Monday', status: 'Present', timeIn: '07:45', timeOut: '15:30', studentName: 'Juan dela Cruz', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { date: '2024-01-23', day: 'Tuesday', status: 'Present', timeIn: '07:50', timeOut: '15:30', studentName: 'Juan dela Cruz', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { date: '2024-01-24', day: 'Wednesday', status: 'Late', timeIn: '08:15', timeOut: '15:30', studentName: 'Juan dela Cruz', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { date: '2024-01-25', day: 'Thursday', status: 'Present', timeIn: '07:42', timeOut: '15:30', studentName: 'Juan dela Cruz', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { date: '2024-01-26', day: 'Friday', status: 'Absent', timeIn: '-', timeOut: '-', studentName: 'Juan dela Cruz', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' }
])

const gateTapData = ref([
  { id: 1, date: '2024-01-22', timeIn: '07:45', timeOut: '15:30', location: 'Main Gate', status: 'Completed', studentName: 'Juan dela Cruz', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { id: 2, date: '2024-01-23', timeIn: '07:50', timeOut: '15:30', location: 'Main Gate', status: 'Completed', studentName: 'Juan dela Cruz', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { id: 3, date: '2024-01-24', timeIn: '08:15', timeOut: '15:30', location: 'Main Gate', status: 'Completed', studentName: 'Juan dela Cruz', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { id: 4, date: '2024-01-25', timeIn: '07:42', timeOut: '15:30', location: 'Main Gate', status: 'Completed', studentName: 'Juan dela Cruz', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' }
])

const adminUsers = ref([
  { id: 1, name: 'Maria Santos', email: 'admin@school.com', role: 'admin', status: 'Active' },
  { id: 2, name: 'G. Pablo', email: 'principal@school.com', role: 'admin', status: 'Active' }
])

// Show navbar only when logged in and not on login page
const showNavbar = computed(() => {
  return currentUser.value && route.name !== 'login'
})

// Provide global state to all components
provide('currentUser', currentUser)
provide('users', users)
provide('toast', toast)
provide('schoolStats', schoolStats)
provide('scheduleData', scheduleData)
provide('attendanceData', attendanceData)
provide('gateTapData', gateTapData)
provide('adminUsers', adminUsers)

// Methods
const showToast = (message, type = 'success') => {
  toast.value = { show: true, message, type }
  setTimeout(() => {
    toast.value.show = false
  }, 3000)
}

const login = (user) => {
  currentUser.value = user
  localStorage.setItem('currentUser', JSON.stringify(user))
}

const logout = () => {
  currentUser.value = null
  localStorage.removeItem('currentUser')
  router.push('/login')
}

provide('login', login)
provide('logout', logout)
provide('showToast', showToast)

// Load user from localStorage on mount
onMounted(() => {
  const savedUser = localStorage.getItem('currentUser')
  if (savedUser) {
    currentUser.value = JSON.parse(savedUser)
  }
})
</script>

<style scoped>
/* Component-specific styles can go here */
</style>
