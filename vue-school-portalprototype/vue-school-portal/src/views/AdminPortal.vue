<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-gradient-to-r from-purple-500 to-purple-700 text-white py-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-2xl font-bold">Admin Portal</h1>
        <p class="mt-1 text-purple-100">Manage students, attendance, and schedules</p>
      </div>
    </div>

    <!-- Global Search Bar -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 relative z-10">
      <div class="bg-white rounded-xl shadow-lg p-4 mb-6">
        <div class="relative">
          <input 
            type="text" 
            v-model="globalSearch" 
            placeholder="Search students, teachers, sections, or records..." 
            class="w-full px-5 py-3 pl-14 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 text-gray-700 text-lg"
          >
          <svg class="absolute left-5 top-3.5 w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
          <button 
            v-if="globalSearch" 
            @click="globalSearch = ''"
            class="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        
        <!-- Search Results Dropdown -->
        <div v-if="globalSearch && searchResults.length > 0" class="mt-2 bg-white border border-gray-200 rounded-xl shadow-xl max-h-96 overflow-y-auto">
          <div class="p-2">
            <p class="text-xs font-semibold text-gray-500 px-3 py-2">Search Results ({{ searchResults.length }})</p>
            <div v-for="(result, index) in searchResults" :key="index" 
                 @click="handleSearchResultClick(result)"
                 class="px-3 py-3 hover:bg-purple-50 cursor-pointer rounded-lg flex items-center space-x-3">
              <img :src="result.avatar" class="w-10 h-10 rounded-full" alt="">
              <div class="flex-1">
                <p class="font-medium text-gray-800">{{ result.name }}</p>
                <p class="text-sm text-gray-500">{{ result.type }} - {{ result.details }}</p>
              </div>
              <span class="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">{{ result.category }}</span>
            </div>
          </div>
        </div>
        <div v-else-if="globalSearch && searchResults.length === 0" class="mt-2 bg-white border border-gray-200 rounded-xl shadow-xl p-6 text-center">
          <p class="text-gray-500">No results found for "{{ globalSearch }}"</p>
        </div>
      </div>
    </div>

    <!-- Quick Stats -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
      <div class="grid md:grid-cols-4 gap-4 mb-6">
        <div class="bg-white rounded-xl p-4 shadow-md card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-2xl font-bold text-gray-800">{{ schoolStats[0].value }}</p>
              <p class="text-sm text-gray-500">Total Students</p>
            </div>
            <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
              </svg>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-xl p-4 shadow-md card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-2xl font-bold text-gray-800">{{ schoolStats[1].value }}</p>
              <p class="text-sm text-gray-500">Teachers</p>
            </div>
            <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
              </svg>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-xl p-4 shadow-md card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-2xl font-bold text-gray-800">95%</p>
              <p class="text-sm text-gray-500">Attendance Rate</p>
            </div>
            <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-xl p-4 shadow-md card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-2xl font-bold text-gray-800">{{ scheduleData.length }}</p>
              <p class="text-sm text-gray-500">Active Classes</p>
            </div>
            <div class="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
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
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-lg font-bold text-gray-800">Manage Attendance</h3>
              <button @click="showAddModal = true" 
                      class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                </svg>
                <span>Add Record</span>
              </button>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Student</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                  <tr v-for="record in attendanceData" :key="record.date" class="hover:bg-gray-50">
                    <td class="px-4 py-3">
                      <div class="flex items-center space-x-3">
                        <img :src="record.avatar" class="w-8 h-8 rounded-full" alt="">
                        <span class="font-medium text-gray-800">{{ record.studentName }}</span>
                      </div>
                    </td>
                    <td class="px-4 py-3 text-sm text-gray-500">{{ record.date }}</td>
                    <td class="px-4 py-3">
                      <select v-model="record.status" 
                              @change="updateAttendance(record)"
                              class="px-3 py-1 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary-500">
                        <option value="Present">Present</option>
                        <option value="Absent">Absent</option>
                        <option value="Late">Late</option>
                      </select>
                    </td>
                    <td class="px-4 py-3">
                      <button @click="deleteAttendance(record)" 
                              class="text-red-600 hover:text-red-800">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                        </svg>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- My Classes Tab - Teacher Section -->
          <div v-if="activeTab === 'myclasses'">
            <div class="mb-6">
              <h3 class="text-lg font-bold text-gray-800 mb-4">My Teaching Sections</h3>
              
              <!-- Search Box -->
              <div class="mb-4">
                <div class="relative">
                  <input type="text" v-model="myClassesSearch" 
                         placeholder="Search student by name or email..." 
                         class="w-full px-4 py-3 pl-12 border border-gray-200 rounded-xl focus:outline-none focus:border-primary-500">
                  <svg class="absolute left-4 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                  </svg>
                </div>
              </div>

              <!-- Teaching Sections Accordion -->
              <div class="space-y-4">
                <div v-for="section in teachingSections" :key="section.id" class="bg-white border border-gray-200 rounded-xl overflow-hidden">
                  <div @click="selectedClass = selectedClass === section.id ? null : section.id"
                       class="px-6 py-4 bg-gray-50 cursor-pointer hover:bg items-center justify-between-gray-100 flex">
                    <div>
                      <h4 class="font-semibold text-gray-800">{{ section.name }}</h4>
                      <p class="text-sm text-gray-500">{{ section.subject }} - Room {{ section.room }}</p>
                    </div>
                    <div class="flex items-center space-x-3">
                      <span class="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                        {{ section.students.length }} students
                      </span>
                      <svg class="w-5 h-5 text-gray-400 transition-transform" 
                           :class="selectedClass === section.id ? 'rotate-180' : ''" 
                           fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                      </svg>
                    </div>
                  </div>
                  
                  <!-- Students List -->
                  <div v-if="selectedClass === section.id" class="border-t border-gray-200">
                    <div class="overflow-x-auto">
                      <table class="w-full">
                        <thead class="bg-gray-50">
                          <tr>
                            <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Student</th>
                            <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Email</th>
                            <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
                          </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                          <tr v-for="student in filteredStudents(section)" :key="student.id" class="hover:bg-gray-50">
                            <td class="px-6 py-4">
                              <div class="flex items-center space-x-3">
                                <img :src="student.avatar" class="w-10 h-10 rounded-full" alt="">
                                <span class="font-medium text-gray-800">{{ student.name }}</span>
                              </div>
                            </td>
                            <td class="px-6 py-4 text-sm text-gray-500">{{ student.email }}</td>
                            <td class="px-6 py-4">
                              <button class="text-primary-600 hover:text-primary-800 font-medium text-sm">
                                View Profile
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div v-if="filteredStudents(section).length === 0" class="px-6 py-8 text-center text-gray-500">
                      No students found matching "{{ myClassesSearch }}"
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Schedule Tab -->
          <div v-if="activeTab === 'schedule'">
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-lg font-bold text-gray-800">Manage Schedule</h3>
              <button @click="showAddScheduleModal = true" 
                      class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                </svg>
                <span>Add Class</span>
              </button>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Day</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Time</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Subject</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Teacher</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Room</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                  <tr v-for="classItem in scheduleData" :key="classItem.id" class="hover:bg-gray-50">
                    <td class="px-4 py-3 text-sm font-medium text-gray-800">{{ classItem.day }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500">{{ classItem.time }}</td>
                    <td class="px-4 py-3 text-sm font-medium text-gray-800">{{ classItem.subject }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500">{{ classItem.teacher }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500">Room {{ classItem.room }}</td>
                    <td class="px-4 py-3">
                      <div class="flex items-center space-x-2">
                        <button @click="editSchedule(classItem)" class="text-blue-600 hover:text-blue-800">
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                          </svg>
                        </button>
                        <button @click="deleteSchedule(classItem)" class="text-red-600 hover:text-red-800">
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Gate Taps Tab -->
          <div v-if="activeTab === 'gates'">
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-lg font-bold text-gray-800">Manage Gate Taps</h3>
              <button @click="showAddGateModal = true" 
                      class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                </svg>
                <span>Add Entry</span>
              </button>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Student</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Time In</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Time Out</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                  <tr v-for="tap in gateTapData" :key="tap.id" class="hover:bg-gray-50">
                    <td class="px-4 py-3">
                      <div class="flex items-center space-x-3">
                        <img :src="tap.avatar" class="w-8 h-8 rounded-full" alt="">
                        <span class="font-medium text-gray-800">{{ tap.studentName }}</span>
                      </div>
                    </td>
                    <td class="px-4 py-3 text-sm text-gray-500">{{ tap.date }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500">{{ tap.timeIn }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500">{{ tap.timeOut }}</td>
                    <td class="px-4 py-3">
                      <span class="px-2 py-1 rounded-full text-xs font-medium"
                            :class="tap.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'">
                        {{ tap.status }}
                      </span>
                    </td>
                    <td class="px-4 py-3">
                      <button @click="deleteGateTap(tap)" class="text-red-600 hover:text-red-800">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                        </svg>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Settings Tab -->
          <div v-if="activeTab === 'settings'">
            <h3 class="text-lg font-bold text-gray-800 mb-4">Admin Settings</h3>
            <div class="max-w-2xl space-y-6">
              <div class="p-4 bg-gray-50 rounded-xl">
                <h4 class="font-medium text-gray-800 mb-3">School Information</h4>
                <div class="space-y-3">
                  <div>
                    <label class="block text-sm text-gray-500 mb-1">School Name</label>
                    <input type="text" value="St. Tomas National High School" 
                           class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm">
                  </div>
                  <div>
                    <label class="block text-sm text-gray-500 mb-1">Address</label>
                    <input type="text" value="123 Education Lane" 
                           class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm">
                  </div>
                </div>
              </div>
              <button @click="showToast('Settings saved successfully', 'success')"
                      class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Add Schedule Modal -->
    <div v-if="showAddScheduleModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="showAddScheduleModal = false"></div>
      <div class="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
        <h3 class="text-xl font-bold text-gray-800 mb-4">Add New Class</h3>
        <form @submit.prevent="addSchedule" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Day</label>
            <select v-model="newSchedule.day" class="w-full px-4 py-3 border border-gray-200 rounded-xl" required>
              <option value="Monday">Monday</option>
              <option value="Tuesday">Tuesday</option>
              <option value="Wednesday">Wednesday</option>
              <option value="Thursday">Thursday</option>
              <option value="Friday">Friday</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Time</label>
            <input type="text" v-model="newSchedule.time" placeholder="09:00 - 10:00" 
                   class="w-full px-4 py-3 border border-gray-200 rounded-xl" required>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Subject</label>
            <input type="text" v-model="newSchedule.subject" placeholder="Mathematics" 
                   class="w-full px-4 py-3 border border-gray-200 rounded-xl" required>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Teacher</label>
            <input type="text" v-model="newSchedule.teacher" placeholder="Mr. Smith" 
                   class="w-full px-4 py-3 border border-gray-200 rounded-xl" required>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Room</label>
            <input type="text" v-model="newSchedule.room" placeholder="101" 
                   class="w-full px-4 py-3 border border-gray-200 rounded-xl" required>
          </div>
          <div class="flex space-x-3">
            <button type="button" @click="showAddScheduleModal = false" 
                    class="flex-1 py-3 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button type="submit" 
                    class="flex-1 py-3 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-colors">
              Add Class
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, inject } from 'vue'

const schoolStats = inject('schoolStats')
const scheduleData = inject('scheduleData')
const attendanceData = inject('attendanceData')
const gateTapData = inject('gateTapData')
const showToast = inject('showToast')

const activeTab = ref('attendance')
const showAddModal = ref(false)
const showAddScheduleModal = ref(false)
const showAddGateModal = ref(false)

// Global Search
const globalSearch = ref('')

const searchResults = computed(() => {
  if (!globalSearch.value) return []
  
  const query = globalSearch.value.toLowerCase()
  const results = []
  
  // Search through students in teaching sections
  teachingSections.value.forEach(section => {
    section.students.forEach(student => {
      if (student.name.toLowerCase().includes(query) || student.email.toLowerCase().includes(query)) {
        results.push({
          name: student.name,
          email: student.email,
          avatar: student.avatar,
          type: 'Student',
          category: section.name,
          details: student.email
        })
      }
    })
  })
  
  // Search through teachers
  teachers.value.forEach(teacher => {
    if (teacher.name.toLowerCase().includes(query) || teacher.subject.toLowerCase().includes(query)) {
      results.push({
        name: teacher.name,
        email: teacher.email,
        avatar: teacher.avatar,
        type: 'Teacher',
        category: teacher.subject,
        details: teacher.subject
      })
    }
  })
  
  // Search through sections
  teachingSections.value.forEach(section => {
    if (section.name.toLowerCase().includes(query) || section.subject.toLowerCase().includes(query)) {
      results.push({
        name: section.name,
        email: '',
        avatar: '',
        type: 'Section',
        category: section.subject,
        details: `Room ${section.room} - ${section.students.length} students`
      })
    }
  })
  
  // Search through schedule
  scheduleData.value.forEach(schedule => {
    if (schedule.subject.toLowerCase().includes(query) || schedule.day.toLowerCase().includes(query)) {
      results.push({
        name: schedule.subject,
        email: '',
        avatar: '',
        type: 'Schedule',
        category: schedule.day,
        details: `${schedule.time} - ${schedule.room}`
      })
    }
  })
  
  return results.slice(0, 10) // Limit to 10 results
})

const handleSearchResultClick = (result) => {
  globalSearch.value = ''
  if (result.type === 'Student' || result.type === 'Teacher') {
    activeTab.value = 'myclasses'
  } else if (result.type === 'Section') {
    activeTab.value = 'myclasses'
  } else if (result.type === 'Schedule') {
    activeTab.value = 'schedule'
  }
  if (showToast) {
    showToast(`Navigated to ${result.type}: ${result.name}`, 'info')
  }
}

// My Classes - Teacher Section
const myClassesSearch = ref('')
const selectedClass = ref(null)

const teachingSections = ref([
  { id: 1, name: 'Grade 10 - Section A', subject: 'Mathematics', room: '101', students: [
    { id: 1, name: 'Ana Garcia', email: 'ana.garcia@school.com', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { id: 2, name: 'Mark Torres', email: 'mark.torres@school.com', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    { id: 3, name: 'Lisa Bautista', email: 'lisa.bautista@school.com', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
    { id: 4, name: 'James Reyes', email: 'james.reyes@school.com', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
    { id: 5, name: 'Maria Cruz', email: 'maria.cruz@school.com', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' }
  ]},
  { id: 2, name: 'Grade 10 - Section B', subject: 'Science', room: '102', students: [
    { id: 6, name: 'Paul Mendoza', email: 'paul.mendoza@school.com', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
    { id: 7, name: 'Sarah Santos', email: 'sarah.santos@school.com', avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop' },
    { id: 8, name: 'John Lopez', email: 'john.lopez@school.com', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop' }
  ]},
  { id: 3, name: 'Grade 11 - Section A', subject: 'English', room: '103', students: [
    { id: 9, name: 'Emily Fernandez', email: 'emily.fernandez@school.com', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' },
    { id: 10, name: 'Daniel Kim', email: 'daniel.kim@school.com', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' }
  ]}
])

const filteredStudents = (section) => {
  if (!myClassesSearch.value) return section.students
  return section.students.filter(student => 
    student.name.toLowerCase().includes(myClassesSearch.value.toLowerCase()) ||
    student.email.toLowerCase().includes(myClassesSearch.value.toLowerCase())
  )
}

const newSchedule = ref({ day: 'Monday', time: '', subject: '', teacher: '', room: '' })

const tabs = [
  { 
    id: 'attendance', 
    label: 'Attendance', 
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>' 
  },
  { 
    id: 'myclasses', 
    label: 'My Classes', 
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>' 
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
    id: 'settings', 
    label: 'Settings', 
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>' 
  }
]

const addSchedule = () => {
  const newItem = { id: Date.now(), ...newSchedule.value }
  scheduleData.value.push(newItem)
  showAddScheduleModal.value = false
  newSchedule.value = { day: 'Monday', time: '', subject: '', teacher: '', room: '' }
  showToast('Class added successfully', 'success')
}

const deleteSchedule = (item) => {
  const index = scheduleData.value.findIndex(s => s.id === item.id)
  if (index > -1) {
    scheduleData.value.splice(index, 1)
    showToast('Class deleted', 'success')
  }
}

const editSchedule = (item) => {
  newSchedule.value = { ...item }
  showAddScheduleModal.value = true
  deleteSchedule(item)
}

const updateAttendance = (record) => {
  showToast('Attendance updated', 'success')
}

const deleteAttendance = (record) => {
  const index = attendanceData.value.findIndex(a => a.date === record.date)
  if (index > -1) {
    attendanceData.value.splice(index, 1)
    showToast('Record deleted', 'success')
  }
}

const deleteGateTap = (tap) => {
  const index = gateTapData.value.findIndex(g => g.id === tap.id)
  if (index > -1) {
    gateTapData.value.splice(index, 1)
    showToast('Entry deleted', 'success')
  }
}
</script>

<style scoped>
/* Component-specific styles */
</style>
