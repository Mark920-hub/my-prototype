<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-gradient-to-r from-blue-500 to-blue-700 text-white py-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-2xl font-bold">Student Portal</h1>
        <p class="mt-1 text-blue-100">View your attendance, schedule, and more</p>
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
      <div class="grid md:grid-cols-4 gap-4 mb-6">
        <div class="bg-white rounded-xl p-4 shadow-md card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-2xl font-bold text-gray-800">95%</p>
              <p class="text-sm text-gray-500">Attendance</p>
            </div>
            <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-xl p-4 shadow-md card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-2xl font-bold text-gray-800">{{ getTodayClasses }}</p>
              <p class="text-sm text-gray-500">Classes Today</p>
            </div>
            <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-xl p-4 shadow-md card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-2xl font-bold text-gray-800">{{ lastGateTap }}</p>
              <p class="text-sm text-gray-500">Last Entry</p>
            </div>
            <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
              </svg>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-xl p-4 shadow-md card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-2xl font-bold text-gray-800">Grade 10</p>
              <p class="text-sm text-gray-500">Current Grade</p>
            </div>
            <div class="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Tabs -->
      <div class="bg-white rounded-xl shadow-md mb-6">
        <div class="border-b border-gray-100">
          <nav class="flex space-x-4 px-4" aria-label="Tabs">
            <button v-for="tab in tabs" :key="tab.id"
                    @click="activeTab = tab.id"
                    class="py-4 px-4 font-medium text-sm border-b-2 transition-colors"
                    :class="activeTab === tab.id 
                      ? 'border-primary-500 text-primary-600' 
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'">
              <span class="flex items-center space-x-2">
                <span v-html="tab.icon" class="w-4 h-4"></span>
                <span>{{ tab.label }}</span>
              </span>
            </button>
          </nav>
        </div>

        <!-- Tab Content -->
        <div class="p-6">
          <!-- Attendance Tab -->
          <div v-if="activeTab === 'attendance'">
            <h3 class="text-lg font-bold text-gray-800 mb-4">Attendance Records</h3>
            <div class="overflow-x-auto">
              <table class="w-full">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Day</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Time In</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Time Out</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                  <tr v-for="record in attendanceData" :key="record.date" class="hover:bg-gray-50">
                    <td class="px-4 py-3 text-sm font-medium text-gray-800">{{ record.date }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500">{{ record.day }}</td>
                    <td class="px-4 py-3">
                      <span class="px-2 py-1 rounded-full text-xs font-medium"
                            :class="record.status === 'Present' ? 'bg-green-100 text-green-700' : 
                                   record.status === 'Absent' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'">
                        {{ record.status }}
                      </span>
                    </td>
                    <td class="px-4 py-3 text-sm text-gray-500">{{ record.timeIn }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500">{{ record.timeOut }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Schedule Tab -->
          <div v-if="activeTab === 'schedule'">
            <h3 class="text-lg font-bold text-gray-800 mb-4">Class Schedule</h3>
            <div class="overflow-x-auto">
              <table class="w-full">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Day</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Time</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Subject</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Teacher</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Room</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                  <tr v-for="classItem in scheduleData" :key="classItem.id" class="hover:bg-gray-50">
                    <td class="px-4 py-3 text-sm font-medium text-gray-800">{{ classItem.day }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500">{{ classItem.time }}</td>
                    <td class="px-4 py-3 text-sm font-medium text-gray-800">{{ classItem.subject }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500">{{ classItem.teacher }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500">Room {{ classItem.room }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Gate Taps Tab -->
          <div v-if="activeTab === 'gates'">
            <h3 class="text-lg font-bold text-gray-800 mb-4">Gate Entry Logs</h3>
            <div class="overflow-x-auto">
              <table class="w-full">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Time In</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Time Out</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Location</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                  <tr v-for="tap in gateTapData" :key="tap.id" class="hover:bg-gray-50">
                    <td class="px-4 py-3 text-sm font-medium text-gray-800">{{ tap.date }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500">{{ tap.timeIn }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500">{{ tap.timeOut }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500">{{ tap.location }}</td>
                    <td class="px-4 py-3">
                      <span class="px-2 py-1 rounded-full text-xs font-medium"
                            :class="tap.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'">
                        {{ tap.status }}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Account Tab -->
          <div v-if="activeTab === 'account'">
            <h3 class="text-lg font-bold text-gray-800 mb-4">My Account</h3>
            <div class="max-w-2xl">
              <div class="flex items-center space-x-6 mb-6">
                <img :src="currentUser?.avatar" 
                     :alt="currentUser?.name" 
                     class="w-20 h-20 rounded-full object-cover border-4 border-primary-100">
                <div>
                  <h4 class="text-xl font-bold text-gray-800">{{ currentUser?.name }}</h4>
                  <p class="text-gray-500">{{ currentUser?.email }}</p>
                  <span class="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    Grade 10 - Student
                  </span>
                </div>
              </div>
              <div class="grid md:grid-cols-2 gap-4">
                <div class="p-4 bg-gray-50 rounded-xl">
                  <p class="text-sm text-gray-500 mb-1">Student ID</p>
                  <p class="font-semibold text-gray-800">2024-0001</p>
                </div>
                <div class="p-4 bg-gray-50 rounded-xl">
                  <p class="text-sm text-gray-500 mb-1">Email</p>
                  <p class="font-semibold text-gray-800">{{ currentUser?.email }}</p>
                </div>
                <div class="p-4 bg-gray-50 rounded-xl">
                  <p class="text-sm text-gray-500 mb-1">Grade Level</p>
                  <p class="font-semibold text-gray-800">Grade 10</p>
                </div>
                <div class="p-4 bg-gray-50 rounded-xl">
                  <p class="text-sm text-gray-500 mb-1">Section</p>
                  <p class="font-semibold text-gray-800">Section A</p>
                </div>
                <div class="p-4 bg-gray-50 rounded-xl">
                  <p class="text-sm text-gray-500 mb-1">Academic Year</p>
                  <p class="font-semibold text-gray-800">2024-2025</p>
                </div>
                <div class="p-4 bg-gray-50 rounded-xl">
                  <p class="text-sm text-gray-500 mb-1">Status</p>
                  <p class="font-semibold text-green-600">Active</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, inject, computed } from 'vue'

const currentUser = inject('currentUser')
const scheduleData = inject('scheduleData')
const attendanceData = inject('attendanceData')
const gateTapData = inject('gateTapData')

const activeTab = ref('attendance')

const tabs = [
  { 
    id: 'attendance', 
    label: 'Attendance', 
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>' 
  },
  { 
    id: 'schedule', 
    label: 'Schedule', 
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>' 
  },
  { 
    id: 'gates', 
    label: 'Gate Taps', 
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>' 
  },
  { 
    id: 'account', 
    label: 'My Account', 
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>' 
  }
]

const getTodayClasses = computed(() => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const today = days[new Date().getDay()]
  return scheduleData.value.filter(s => s.day === today).length
})

const lastGateTap = computed(() => {
  if (gateTapData.value.length > 0) {
    return gateTapData.value[0].timeIn
  }
  return 'N/A'
})
</script>

<style scoped>
/* Component-specific styles */
</style>
