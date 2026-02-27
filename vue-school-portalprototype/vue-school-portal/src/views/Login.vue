<template>
  <div class="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full">
      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
          <svg class="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
          </svg>
        </div>
        <h2 class="text-3xl font-bold text-gray-800">
          {{ isSignup ? 'Create Account' : 'Welcome Back' }}
        </h2>
        <p class="mt-2 text-gray-600">
          {{ isSignup ? 'Join the School Portal' : 'Sign in to your account' }}
        </p>
      </div>

      <!-- Toggle Buttons -->
      <div class="flex bg-white rounded-xl p-1 mb-6 shadow-sm">
        <button @click="isSignup = false" 
                class="flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200"
                :class="!isSignup ? 'bg-primary-600 text-white shadow-md' : 'text-gray-600 hover:text-gray-800'">
          Login
        </button>
        <button @click="isSignup = true" 
                class="flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200"
                :class="isSignup ? 'bg-primary-600 text-white shadow-md' : 'text-gray-600 hover:text-gray-800'">
          Sign Up
        </button>
      </div>

      <!-- Success Message -->
      <div v-if="showSignupSuccess" class="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
        <div class="flex items-center">
          <svg class="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
          </svg>
          <p class="text-green-700 font-medium">Account created successfully! Please login.</p>
        </div>
      </div>

      <!-- Login Form -->
      <div v-if="!isSignup" class="bg-white rounded-2xl shadow-xl p-8">
        <form @submit.prevent="handleLogin" class="space-y-5">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input type="email" 
                   v-model="loginForm.email"
                   class="w-full px-4 py-3 border border-gray-200 rounded-xl input-field focus:outline-none focus:border-primary-500"
                   placeholder="Enter your email" required>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input type="password" 
                   v-model="loginForm.password"
                   class="w-full px-4 py-3 border border-gray-200 rounded-xl input-field focus:outline-none focus:border-primary-500"
                   placeholder="Enter your password" required>
          </div>
          <div v-if="loginError" class="p-3 bg-red-50 border border-red-200 rounded-xl">
            <p class="text-red-600 text-sm">{{ loginError }}</p>
          </div>
          <button type="submit" 
                  class="w-full py-3 bg-primary-600 text-white font-semibold rounded-xl btn-primary hover:bg-primary-700">
            Sign In
          </button>
        </form>
        
        <!-- Demo Credentials -->
        <div class="mt-6 p-4 bg-gray-50 rounded-xl">
          <p class="text-sm font-medium text-gray-700 mb-2">Demo Credentials:</p>
          <div class="space-y-1 text-xs text-gray-500">
            <p>Student: Juan dela Cruz / 123</p>
            <p>Admin: Maria Santos / 123</p>
            <p>Super Admin: Pedro Reyes / 123</p>
          </div>
        </div>
      </div>

      <!-- Signup Form -->
      <div v-if="isSignup" class="bg-white rounded-2xl shadow-xl p-8">
        <form @submit.prevent="handleSignup" class="space-y-5">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <input type="text" 
                   v-model="signupForm.name"
                   class="w-full px-4 py-3 border border-gray-200 rounded-xl input-field focus:outline-none focus:border-primary-500"
                   placeholder="Enter your full name" required>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input type="email" 
                   v-model="signupForm.email"
                   class="w-full px-4 py-3 border border-gray-200 rounded-xl input-field focus:outline-none focus:border-primary-500"
                   placeholder="Enter your email" required>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input type="password" 
                   v-model="signupForm.password"
                   class="w-full px-4 py-3 border border-gray-200 rounded-xl input-field focus:outline-none focus:border-primary-500"
                   placeholder="Create a password" required>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Role</label>
            <select v-model="signupForm.role"
                    class="w-full px-4 py-3 border border-gray-200 rounded-xl input-field focus:outline-none focus:border-primary-500">
              <option value="student">Student</option>
              <option value="admin">Admin</option>
              <option value="superadmin">Super Admin</option>
            </select>
          </div>
          <div v-if="signupError" class="p-3 bg-red-50 border border-red-200 rounded-xl">
            <p class="text-red-600 text-sm">{{ signupError }}</p>
          </div>
          <button type="submit" 
                  class="w-full py-3 bg-primary-600 text-white font-semibold rounded-xl btn-primary hover:bg-primary-700">
            Create Account
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const users = inject('users')
const login = inject('login')
const showToast = inject('showToast')

const isSignup = ref(false)
const showSignupSuccess = ref(false)
const loginError = ref('')
const signupError = ref('')

const loginForm = ref({ email: '', password: '' })
const signupForm = ref({ name: '', email: '', password: '', role: 'student' })

const handleLogin = () => {
  loginError.value = ''
  const user = users.value.find(u => u.email === loginForm.value.email && u.password === loginForm.value.password)
  
  if (user) {
    login(user)
    showToast(`Welcome back, ${user.name}!`, 'success')
    
    // Redirect based on role
    if (user.role === 'student') {
      router.push('/student')
    } else if (user.role === 'admin') {
      router.push('/admin')
    } else if (user.role === 'superadmin') {
      router.push('/superadmin')
    }
    
    loginForm.value = { email: '', password: '' }
  } else {
    loginError.value = 'Invalid email or password'
  }
}

const handleSignup = () => {
  signupError.value = ''
  
  if (users.value.find(u => u.email === signupForm.value.email)) {
    signupError.value = 'Email already exists'
    return
  }

  const newUser = {
    id: Date.now(),
    name: signupForm.value.name,
    email: signupForm.value.email,
    password: signupForm.value.password,
    role: signupForm.value.role,
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(signupForm.value.name)}&background=random`
  }

  users.value.push(newUser)
  showSignupSuccess.value = true
  isSignup.value = false
  signupForm.value = { name: '', email: '', password: '', role: 'student' }
  showToast('Account created successfully!', 'success')
}
</script>

<style scoped>
/* Component-specific styles */
</style>
