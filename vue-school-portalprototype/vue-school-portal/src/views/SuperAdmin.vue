<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-gradient-to-r from-yellow-500 to-yellow-700 text-white py-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-2xl font-bold">Super Admin Portal</h1>
        <p class="mt-1 text-yellow-100">System configuration and high-level management</p>
      </div>
    </div>

    <!-- Global Search Bar -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 relative z-10">
      <div class="bg-white rounded-xl shadow-lg p-4 mb-6">
        <div class="relative">
          <input 
            type="text" 
            v-model="globalSearch" 
            placeholder="Search users, students, sections, configs, or logs..." 
            class="w-full px-5 py-3 pl-14 border border-gray-200 rounded-xl focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 text-gray-700 text-lg"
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
        <div v-if="globalSearch && superAdminSearchResults.length > 0" class="mt-2 bg-white border border-gray-200 rounded-xl shadow-xl max-h-96 overflow-y-auto">
          <div class="p-2">
            <p class="text-xs font-semibold text-gray-500 px-3 py-2">Search Results ({{ superAdminSearchResults.length }})</p>
            <div v-for="(result, index) in superAdminSearchResults" :key="index" 
                 @click="handleSuperAdminSearchResultClick(result)"
                 class="px-3 py-3 hover:bg-yellow-50 cursor-pointer rounded-lg flex items-center space-x-3">
              <img v-if="result.avatar" :src="result.avatar" class="w-10 h-10 rounded-full" alt="">
              <div v-else class="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                <svg class="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                </svg>
              </div>
              <div class="flex-1">
                <p class="font-medium text-gray-800">{{ result.name }}</p>
                <p class="text-sm text-gray-500">{{ result.type }} - {{ result.details }}</p>
              </div>
              <span class="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">{{ result.category }}</span>
            </div>
          </div>
        </div>
        <div v-else-if="globalSearch && superAdminSearchResults.length === 0" class="mt-2 bg-white border border-gray-200 rounded-xl shadow-xl p-6 text-center">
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
              <p class="text-2xl font-bold text-gray-800">{{ users.length }}</p>
              <p class="text-sm text-gray-500">Total Users</p>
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
              <p class="text-2xl font-bold text-gray-800">{{ adminUsers.length }}</p>
              <p class="text-sm text-gray-500">Admins</p>
            </div>
            <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
              </svg>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-xl p-4 shadow-md card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-2xl font-bold text-gray-800">{{ schoolStats[0].value }}</p>
              <p class="text-sm text-gray-500">Students</p>
            </div>
            <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
              </svg>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-xl p-4 shadow-md card-hover">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-2xl font-bold text-gray-800">{{ backups.length }}</p>
              <p class="text-sm text-gray-500">Backups</p>
            </div>
            <div class="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"/>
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
          <!-- User Management Tab -->
          <div v-if="activeTab === 'users'">
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-lg font-bold text-gray-800">Manage Users</h3>
              <button @click="showAddUserModal = true" 
                      class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                </svg>
                <span>Add User</span>
              </button>
            </div>
            
            <!-- Search and Filters -->
            <div class="flex flex-col md:flex-row gap-4 mb-4">
              <div class="flex-1">
                <input type="text" v-model="userSearch" placeholder="Search users..." 
                       class="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary-500">
              </div>
              <select v-model="roleFilter" class="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary-500">
                <option value="">All Roles</option>
                <option value="student">Student</option>
                <option value="admin">Admin</option>
                <option value="superadmin">Super Admin</option>
              </select>
            </div>
            
            <div class="overflow-x-auto">
              <table class="w-full">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">User</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Email</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Role</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                  <tr v-for="user in filteredUsers" :key="user.id" class="hover:bg-gray-50">
                    <td class="px-4 py-3">
                      <div class="flex items-center space-x-3">
                        <img :src="user.avatar" class="w-8 h-8 rounded-full" alt="">
                        <span class="font-medium text-gray-800">{{ user.name }}</span>
                      </div>
                    </td>
                    <td class="px-4 py-3 text-sm text-gray-500">{{ user.email }}</td>
                    <td class="px-4 py-3">
                      <select v-model="user.role" 
                              @change="updateUserRole(user)"
                              class="px-3 py-1 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary-500">
                        <option value="student">Student</option>
                        <option value="admin">Admin</option>
                        <option value="superadmin">Super Admin</option>
                      </select>
                    </td>
                    <td class="px-4 py-3">
                      <span class="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        Active
                      </span>
                    </td>
                    <td class="px-4 py-3">
                      <div class="flex items-center space-x-2">
                        <button @click="impersonateUser(user)" 
                                v-if="user.role !== 'superadmin'"
                                class="text-blue-600 hover:text-blue-800" title="Login as this user">
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"/>
                          </svg>
                        </button>
                        <button v-if="user.role !== 'superadmin'" 
                                @click="deleteUser(user)" 
                                class="text-red-600 hover:text-red-800">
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

          <!-- System Configuration Tab -->
          <div v-if="activeTab === 'config'">
            <h3 class="text-lg font-bold text-gray-800 mb-6">System Configuration</h3>
            
            <div class="grid md:grid-cols-2 gap-6">
              <!-- General Settings -->
              <div class="bg-gray-50 rounded-xl p-6">
                <h4 class="font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                  <svg class="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                  <span>General Settings</span>
                </h4>
                <div class="space-y-4">
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="font-medium text-gray-800">Maintenance Mode</p>
                      <p class="text-sm text-gray-500">Temporarily disable site access</p>
                    </div>
                    <button @click="systemConfig.maintenanceMode = !systemConfig.maintenanceMode"
                            class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
                            :class="systemConfig.maintenanceMode ? 'bg-primary-600' : 'bg-gray-200'">
                      <span class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
                            :class="systemConfig.maintenanceMode ? 'translate-x-6' : 'translate-x-1'"></span>
                    </button>
                  </div>
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="font-medium text-gray-800">Allow Student Registration</p>
                      <p class="text-sm text-gray-500">Enable self-registration for students</p>
                    </div>
                    <button @click="systemConfig.allowRegistration = !systemConfig.allowRegistration"
                            class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
                            :class="systemConfig.allowRegistration ? 'bg-primary-600' : 'bg-gray-200'">
                      <span class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
                            :class="systemConfig.allowRegistration ? 'translate-x-6' : 'translate-x-1'"></span>
                    </button>
                  </div>
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="font-medium text-gray-800">Email Notifications</p>
                      <p class="text-sm text-gray-500">Send email alerts for important events</p>
                    </div>
                    <button @click="systemConfig.emailNotifications = !systemConfig.emailNotifications"
                            class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
                            :class="systemConfig.emailNotifications ? 'bg-primary-600' : 'bg-gray-200'">
                      <span class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
                            :class="systemConfig.emailNotifications ? 'translate-x-6' : 'translate-x-1'"></span>
                    </button>
                  </div>
                </div>
              </div>

              <!-- Security Settings -->
              <div class="bg-gray-50 rounded-xl p-6">
                <h4 class="font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                  <svg class="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                  </svg>
                  <span>Security Settings</span>
                </h4>
                <div class="space-y-4">
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="font-medium text-gray-800">Two-Factor Authentication</p>
                      <p class="text-sm text-gray-500">Require 2FA for all admins</p>
                    </div>
                    <button @click="systemConfig.twoFactorAuth = !systemConfig.twoFactorAuth"
                            class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
                            :class="systemConfig.twoFactorAuth ? 'bg-primary-600' : 'bg-gray-200'">
                      <span class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
                            :class="systemConfig.twoFactorAuth ? 'translate-x-6' : 'translate-x-1'"></span>
                    </button>
                  </div>
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="font-medium text-gray-800">Session Timeout</p>
                      <p class="text-sm text-gray-500">Auto-logout after inactivity</p>
                    </div>
                    <select v-model="systemConfig.sessionTimeout" class="px-3 py-1 border border-gray-200 rounded-lg text-sm">
                      <option value="15">15 minutes</option>
                      <option value="30">30 minutes</option>
                      <option value="60">1 hour</option>
                      <option value="120">2 hours</option>
                    </select>
                  </div>
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="font-medium text-gray-800">Password Requirements</p>
                      <p class="text-sm text-gray-500">Enforce strong passwords</p>
                    </div>
                    <button @click="systemConfig.strongPasswords = !systemConfig.strongPasswords"
                            class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
                            :class="systemConfig.strongPasswords ? 'bg-primary-600' : 'bg-gray-200'">
                      <span class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
                            :class="systemConfig.strongPasswords ? 'translate-x-6' : 'translate-x-1'"></span>
                    </button>
                  </div>
                </div>
              </div>

              <!-- School Settings -->
              <div class="bg-gray-50 rounded-xl p-6">
                <h4 class="font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                  <svg class="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                  </svg>
                  <span>School Settings</span>
                </h4>
                <div class="space-y-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">School Name</label>
                    <input type="text" v-model="systemConfig.schoolName" 
                           class="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary-500">
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Academic Year</label>
                    <input type="text" v-model="systemConfig.academicYear" 
                           class="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary-500">
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
                    <input type="email" v-model="systemConfig.contactEmail" 
                           class="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary-500">
                  </div>
                </div>
              </div>

              <!-- Data Settings -->
              <div class="bg-gray-50 rounded-xl p-6">
                <h4 class="font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                  <svg class="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"/>
                  </svg>
                  <span>Data Management</span>
                </h4>
                <div class="space-y-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Auto-Backup Frequency</label>
                    <select v-model="systemConfig.backupFrequency" class="w-full px-4 py-2 border border-gray-200 rounded-lg">
                      <option value="hourly">Hourly</option>
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Data Retention (Days)</label>
                    <input type="number" v-model="systemConfig.dataRetention" 
                           class="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary-500">
                  </div>
                </div>
              </div>
            </div>
            
            <div class="mt-6 flex justify-end">
              <button @click="saveConfig" class="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                Save Configuration
              </button>
            </div>
          </div>

          <!-- My Classes Tab -->
          <div v-if="activeTab === 'myclasses'">
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-lg font-bold text-gray-800">My Classes</h3>
              <button @click="showAddSectionModal = true" 
                      class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                </svg>
                <span>Add Section</span>
              </button>
            </div>

            <!-- Search and Section Filter -->
            <div class="flex flex-col md:flex-row gap-4 mb-6">
              <div class="flex-1">
                <input type="text" v-model="myClassesSearch" placeholder="Search students by name or email..." 
                       class="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary-500">
              </div>
              <select v-model="selectedClass" 
                      class="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary-500">
                <option :value="null">All Sections</option>
                <option v-for="section in teachingSections" :key="section.id" :value="section">
                  {{ section.name }} - {{ section.subject }}
                </option>
              </select>
            </div>

            <!-- Class Cards -->
            <div class="grid md:grid-cols-3 gap-4 mb-6">
              <div v-for="section in teachingSections" :key="section.id"
                   @click="selectedClass = section"
                   class="bg-white border rounded-xl p-4 cursor-pointer hover:shadow-md transition-shadow"
                   :class="selectedClass === section ? 'border-primary-500 ring-2 ring-primary-200' : 'border-gray-200'">
                <div class="flex items-center justify-between mb-2">
                  <h4 class="font-semibold text-gray-800">{{ section.name }}</h4>
                  <span class="text-xs px-2 py-1 bg-primary-100 text-primary-700 rounded-full">{{ section.students.length }} students</span>
                </div>
                <p class="text-sm text-gray-500">{{ section.subject }}</p>
                <p class="text-sm text-gray-400">Room: {{ section.room }}</p>
              </div>
            </div>

            <!-- Students Table -->
            <div v-if="selectedClass" class="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <div class="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h4 class="font-semibold text-gray-800">{{ selectedClass.name }} - Student List</h4>
                <p class="text-sm text-gray-500">{{ selectedClass.subject }} | Room {{ selectedClass.room }}</p>
              </div>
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
                    <tr v-for="student in filteredStudents(selectedClass)" :key="student.id" class="hover:bg-gray-50">
                      <td class="px-6 py-4">
                        <div class="flex items-center space-x-3">
                          <img :src="student.avatar" class="w-8 h-8 rounded-full" alt="">
                          <span class="font-medium text-gray-800">{{ student.name }}</span>
                        </div>
                      </td>
                      <td class="px-6 py-4 text-sm text-gray-500">{{ student.email }}</td>
                      <td class="px-6 py-4">
                        <div class="flex items-center space-x-2">
                          <button @click="viewStudentDetails(student)" 
                                  class="text-primary-600 hover:text-primary-800" title="View Details">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                            </svg>
                          </button>
                          <button @click="messageStudent(student)" 
                                  class="text-blue-600 hover:text-blue-800" title="Send Message">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div v-if="filteredStudents(selectedClass).length === 0" class="px-6 py-8 text-center text-gray-500">
                  No students found matching your search.
                </div>
              </div>
            </div>

            <div v-else class="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center">
              <svg class="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
              </svg>
              <p class="text-gray-500">Select a section to view students</p>
            </div>
          </div>

          <!-- Backup & Restore Tab -->
          <div v-if="activeTab === 'backup'">
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-lg font-bold text-gray-800">Backup & Restore</h3>
              <button @click="createBackup" 
                      :disabled="backupInProgress"
                      class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center space-x-2 disabled:opacity-50">
                <svg class="w-5 h-5" :class="backupInProgress ? 'animate-spin' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                </svg>
                <span>{{ backupInProgress ? 'Creating Backup...' : 'Create Backup' }}</span>
              </button>
            </div>

            <!-- Backup Status -->
            <div class="grid md:grid-cols-3 gap-4 mb-6">
              <div class="bg-green-50 border border-green-200 rounded-xl p-4">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                  </div>
                  <div>
                    <p class="font-semibold text-green-800">Last Backup</p>
                    <p class="text-sm text-green-600">{{ lastBackupTime }}</p>
                  </div>
                </div>
              </div>
              <div class="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"/>
                    </svg>
                  </div>
                  <div>
                    <p class="font-semibold text-blue-800">Storage Used</p>
                    <p class="text-sm text-blue-600">{{ totalBackupSize }}</p>
                  </div>
                </div>
              </div>
              <div class="bg-purple-50 border border-purple-200 rounded-xl p-4">
                <div class="flex items-center space-x-3">
                  <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/>
                    </svg>
                  </div>
                  <div>
                    <p class="font-semibold text-purple-800">Auto-Backup</p>
                    <p class="text-sm text-purple-600">{{ systemConfig.backupFrequency }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Backup History -->
            <h4 class="font-semibold text-gray-800 mb-4">Backup History</h4>
            <div class="overflow-x-auto mb-6">
              <table class="w-full">
                <thead class="bg-gray-50">
                  <tr>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Backup Name</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Size</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Type</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                  <tr v-for="backup in backups" :key="backup.id" class="hover:bg-gray-50">
                    <td class="px-4 py-3 font-medium text-gray-800">{{ backup.name }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500">{{ backup.date }}</td>
                    <td class="px-4 py-3 text-sm text-gray-500">{{ backup.size }}</td>
                    <td class="px-4 py-3">
                      <span class="px-2 py-1 rounded-full text-xs font-medium"
                            :class="backup.type === 'Automatic' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'">
                        {{ backup.type }}
                      </span>
                    </td>
                    <td class="px-4 py-3">
                      <span class="px-2 py-1 rounded-full text-xs font-medium"
                            :class="backup.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'">
                        {{ backup.status }}
                      </span>
                    </td>
                    <td class="px-4 py-3">
                      <div class="flex items-center space-x-2">
                        <button @click="downloadBackup(backup)" class="text-blue-600 hover:text-blue-800" title="Download">
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                          </svg>
                        </button>
                        <button @click="restoreBackup(backup)" class="text-green-600 hover:text-green-800" title="Restore">
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                          </svg>
                        </button>
                        <button @click="deleteBackup(backup)" class="text-red-600 hover:text-red-800" title="Delete">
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

            <!-- Archive Section -->
            <h4 class="font-semibold text-gray-800 mb-4">Archive Management</h4>
            <div class="bg-gray-50 rounded-xl p-6">
              <div class="flex justify-between items-center">
                <div>
                  <p class="font-medium text-gray-800">Data Archives</p>
                  <p class="text-sm text-gray-500">Manage archived data from previous academic years</p>
                </div>
                <button @click="showArchiveModal = true" 
                        class="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors">
                  View Archives
                </button>
              </div>
            </div>
          </div>

          <!-- Security Tab -->
          <div v-if="activeTab === 'security'">
            <h3 class="text-lg font-bold text-gray-800 mb-6">Security & Access Control</h3>
            
            <div class="grid md:grid-cols-2 gap-6">
              <!-- Access Logs -->
              <div class="bg-gray-50 rounded-xl p-6">
                <h4 class="font-semibold text-gray-800 mb-4">Recent Access Logs</h4>
                <div class="space-y-3">
                  <div v-for="log in accessLogs" :key="log.id" class="p-3 bg-white rounded-lg">
                    <div class="flex items-center justify-between mb-1">
                      <span class="font-medium text-gray-800">{{ log.user }}</span>
                      <span class="text-xs text-gray-500">{{ log.time }}</span>
                    </div>
                    <p class="text-sm text-gray-600">{{ log.action }}</p>
                    <p class="text-xs text-gray-400">{{ log.ip }}</p>
                  </div>
                </div>
              </div>

              <!-- Security Settings -->
              <div class="bg-gray-50 rounded-xl p-6">
                <h4 class="font-semibold text-gray-800 mb-4">Security Options</h4>
                <div class="space-y-4">
                  <div class="flex items-center justify-between p-3 bg-white rounded-lg">
                    <div>
                      <p class="font-medium text-gray-800">Login Alerts</p>
                      <p class="text-sm text-gray-500">Notify on new login</p>
                    </div>
                    <button class="relative inline-flex h-6 w-11 items-center rounded-full bg-primary-600">
                      <span class="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6"></span>
                    </button>
                  </div>
                  <div class="flex items-center justify-between p-3 bg-white rounded-lg">
                    <div>
                      <p class="font-medium text-gray-800">IP Whitelist</p>
                      <p class="text-sm text-gray-500">Restrict access by IP</p>
                    </div>
                    <button class="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200">
                      <span class="inline-block h-4 w-4 transform rounded-full bg-white translate-x-1"></span>
                    </button>
                  </div>
                  <div class="flex items-center justify-between p-3 bg-white rounded-lg">
                    <div>
                      <p class="font-medium text-gray-800">Audit Logging</p>
                      <p class="text-sm text-gray-500">Log all system actions</p>
                    </div>
                    <button class="relative inline-flex h-6 w-11 items-center rounded-full bg-primary-600">
                      <span class="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6"></span>
                    </button>
                  </div>
                </div>
              </div>

              <!-- Delegation Management -->
              <div class="bg-gray-50 rounded-xl p-6 md:col-span-2">
                <h4 class="font-semibold text-gray-800 mb-4">Authority Delegation</h4>
                <div class="space-y-4">
                  <div class="p-4 bg-white rounded-lg">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center space-x-4">
                        <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop" class="w-10 h-10 rounded-full">
                        <div>
                          <p class="font-medium text-gray-800">Maria Santos</p>
                          <p class="text-sm text-gray-500">admin@school.com</p>
                        </div>
                      </div>
                      <div class="flex items-center space-x-2">
                        <span class="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">Full Access</span>
                        <button class="text-gray-400 hover:text-gray-600">
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                
                <button @click="showDelegateModal = true" 
                        class="mt-4 px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-primary-500 hover:text-primary-600 transition-colors w-full">
                  + Delegate Authority
                </button>
              </div>
            </div>
          </div>

          <!-- System Logs Tab -->
          <div v-if="activeTab === 'logs'">
            <div class="flex justify-between items-center mb-4">
              <h3 class="text-lg font-bold text-gray-800">System Logs</h3>
              <button @click="exportLogs" class="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors flex items-center space-x-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                </svg>
                <span>Export Logs</span>
              </button>
            </div>
            <div class="space-y-3">
              <div v-for="(log, index) in systemLogs" :key="index" 
                   class="p-4 bg-gray-50 rounded-xl">
                <div class="flex items-center justify-between mb-2">
                  <span class="font-medium text-gray-800">{{ log.action }}</span>
                  <span class="text-xs text-gray-500">{{ log.time }}</span>
                </div>
                <p class="text-sm text-gray-600">{{ log.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Add User Modal -->
    <div v-if="showAddUserModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="showAddUserModal = false"></div>
      <div class="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
        <h3 class="text-xl font-bold text-gray-800 mb-4">Add New User</h3>
        <form @submit.prevent="addUser" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <input type="text" v-model="newUser.name" placeholder="Juan dela Cruz" 
                   class="w-full px-4 py-3 border border-gray-200 rounded-xl" required>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input type="email" v-model="newUser.email" placeholder="john@school.com" 
                   class="w-full px-4 py-3 border border-gray-200 rounded-xl" required>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Role</label>
            <select v-model="newUser.role" class="w-full px-4 py-3 border border-gray-200 rounded-xl">
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Temporary Password</label>
            <input type="text" v-model="newUser.password" placeholder="Auto-generated if empty" 
                   class="w-full px-4 py-3 border border-gray-200 rounded-xl">
          </div>
          <div class="flex space-x-3">
            <button type="button" @click="showAddUserModal = false" 
                    class="flex-1 py-3 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button type="submit" 
                    class="flex-1 py-3 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-colors">
              Add User
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Archive Modal -->
    <div v-if="showArchiveModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="showArchiveModal = false"></div>
      <div class="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 max-h-[80vh] overflow-y-auto">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-xl font-bold text-gray-800">Data Archives</h3>
          <button @click="showArchiveModal = false" class="text-gray-400 hover:text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <div class="space-y-4">
          <div v-for="archive in archives" :key="archive.id" class="p-4 bg-gray-50 rounded-xl">
            <div class="flex items-center justify-between">
              <div>
                <p class="font-medium text-gray-800">{{ archive.name }}</p>
                <p class="text-sm text-gray-500">{{ archive.year }} - {{ archive.size }}</p>
              </div>
              <div class="flex space-x-2">
                <button @click="restoreArchive(archive)" class="px-3 py-1 bg-green-100 text-green-700 rounded-lg hover:bg-green-200">Restore</button>
                <button @click="downloadArchive(archive)" class="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200">Download</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Delegate Authority Modal -->
    <div v-if="showDelegateModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-black/50" @click="showDelegateModal = false"></div>
      <div class="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
        <h3 class="text-xl font-bold text-gray-800 mb-4">Delegate Authority</h3>
        <form @submit.prevent="delegateAuthority" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Select User</label>
            <select v-model="delegateForm.userId" class="w-full px-4 py-3 border border-gray-200 rounded-xl">
              <option value="">Choose a user...</option>
              <option v-for="user in users" :key="user.id" :value="user.id">{{ user.name }} ({{ user.email }})</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Permission Level</label>
            <select v-model="delegateForm.permission" class="w-full px-4 py-3 border border-gray-200 rounded-xl">
              <option value="read">Read Only</option>
              <option value="write">Read & Write</option>
              <option value="full">Full Access</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Expires In</label>
            <select v-model="delegateForm.expiresIn" class="w-full px-4 py-3 border border-gray-200 rounded-xl">
              <option value="1">1 Day</option>
              <option value="7">7 Days</option>
              <option value="30">30 Days</option>
              <option value="0">Never</option>
            </select>
          </div>
          <div class="flex space-x-3">
            <button type="button" @click="showDelegateModal = false" 
                    class="flex-1 py-3 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button type="submit" 
                    class="flex-1 py-3 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-colors">
              Delegate
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, inject } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const users = inject('users')
const adminUsers = inject('adminUsers')
const schoolStats = inject('schoolStats')
const showToast = inject('showToast')

const activeTab = ref('users')
const showAddUserModal = ref(false)
const showArchiveModal = ref(false)
const showDelegateModal = ref(false)
const backupInProgress = ref(false)
const userSearch = ref('')
const roleFilter = ref('')

const newUser = ref({ name: '', email: '', role: 'student', password: '' })

const delegateForm = ref({ userId: '', permission: 'read', expiresIn: '7' })

const systemConfig = ref({
  maintenanceMode: false,
  allowRegistration: true,
  emailNotifications: true,
  twoFactorAuth: false,
  sessionTimeout: '30',
  strongPasswords: true,
  schoolName: 'St. Tomas National High School',
  academicYear: '2024-2025',
  contactEmail: 'admin@school.com',
  backupFrequency: 'daily',
  dataRetention: '365'
})

const backups = ref([
  { id: 1, name: 'Full_Backup_2024-02-20', date: 'Feb 20, 2024', size: '2.4 GB', type: 'Automatic', status: 'Completed' },
  { id: 2, name: 'Full_Backup_2024-02-19', date: 'Feb 19, 2024', size: '2.3 GB', type: 'Automatic', status: 'Completed' },
  { id: 3, name: 'Manual_Backup_2024-02-18', date: 'Feb 18, 2024', size: '2.2 GB', type: 'Manual', status: 'Completed' },
  { id: 4, name: 'Full_Backup_2024-02-17', date: 'Feb 17, 2024', size: '2.1 GB', type: 'Automatic', status: 'Completed' }
])

const archives = ref([
  { id: 1, name: 'Academic Year 2022-2023', year: '2022-2023', size: '15.6 GB' },
  { id: 2, name: 'Academic Year 2021-2022', year: '2021-2022', size: '12.3 GB' },
  { id: 3, name: 'Academic Year 2020-2021', year: '2020-2021', size: '10.8 GB' }
])

const accessLogs = ref([
  { id: 1, user: 'Maria Santos', action: 'Logged in', time: '2 min ago', ip: '192.168.1.1' },
  { id: 2, user: 'Juan dela Cruz', action: 'Viewed grades', time: '15 min ago', ip: '192.168.1.45' },
  { id: 3, user: 'Pedro Reyes', action: 'System config changed', time: '1 hour ago', ip: '192.168.1.1' },
  { id: 4, user: 'Maria Santos', action: 'Exported report', time: '3 hours ago', ip: '192.168.1.1' }
])

const lastBackupTime = ref('2 hours ago')
const totalBackupSize = ref('9.0 GB')

// Global Search
const globalSearch = ref('')

const superAdminSearchResults = computed(() => {
  if (!globalSearch.value) return []
  
  const query = globalSearch.value.toLowerCase()
  const results = []
  
  // Search through users
  users.value.forEach(user => {
    if (user.name.toLowerCase().includes(query) || user.email.toLowerCase().includes(query)) {
      results.push({
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        type: 'User',
        category: user.role,
        details: user.email
      })
    }
  })
  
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
  
  // Search through system logs
  systemLogs.value.forEach(log => {
    if (log.action.toLowerCase().includes(query) || log.description.toLowerCase().includes(query)) {
      results.push({
        name: log.action,
        email: '',
        avatar: '',
        type: 'Log',
        category: 'System',
        details: log.description
      })
    }
  })
  
  // Search through backups
  backups.value.forEach(backup => {
    if (backup.name.toLowerCase().includes(query)) {
      results.push({
        name: backup.name,
        email: '',
        avatar: '',
        type: 'Backup',
        category: backup.date,
        details: backup.size
      })
    }
  })
  
  return results.slice(0, 10) // Limit to 10 results
})

const handleSuperAdminSearchResultClick = (result) => {
  globalSearch.value = ''
  if (result.type === 'User') {
    activeTab.value = 'users'
  } else if (result.type === 'Student' || result.type === 'Section') {
    activeTab.value = 'myclasses'
  } else if (result.type === 'Log') {
    activeTab.value = 'logs'
  } else if (result.type === 'Backup') {
    activeTab.value = 'backup'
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

const showAddSectionModal = ref(false)

const viewStudentDetails = (student) => {
  if (showToast) {
    showToast(`Viewing details for ${student.name}`, 'info')
  }
}

const messageStudent = (student) => {
  if (showToast) {
    showToast(`Message sent to ${student.name}`, 'success')
  }
}

const tabs = [
  { 
    id: 'users', 
    label: 'Users', 
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>' 
  },
  { 
    id: 'myclasses', 
    label: 'My Classes', 
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>' 
  },
  { 
    id: 'config', 
    label: 'Configuration', 
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>' 
  },
  { 
    id: 'backup', 
    label: 'Backup & Restore', 
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>' 
  },
  { 
    id: 'security', 
    label: 'Security', 
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>' 
  },
  { 
    id: 'logs', 
    label: 'System Logs', 
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>' 
  }
]

const systemLogs = [
  { action: 'User Login', description: 'Maria Santos logged in from 192.168.1.1', time: '2 minutes ago' },
  { action: 'Data Export', description: 'Attendance report exported by Maria Santos', time: '1 hour ago' },
  { action: 'Schedule Updated', description: 'New class added to Monday timetable', time: '3 hours ago' },
  { action: 'User Created', description: 'New student account created: Juan dela Cruz', time: 'Yesterday' },
  { action: 'System Backup', description: 'Automatic daily backup completed', time: 'Yesterday' },
  { action: 'Config Changed', description: 'Maintenance mode enabled', time: '2 days ago' }
]

const filteredUsers = computed(() => {
  let result = users.value
  if (userSearch.value) {
    result = result.filter(u => u.name.toLowerCase().includes(userSearch.value.toLowerCase()) || 
                               u.email.toLowerCase().includes(userSearch.value.toLowerCase()))
  }
  if (roleFilter.value) {
    result = result.filter(u => u.role === roleFilter.value)
  }
  return result
})

const addUser = () => {
  const user = {
    id: Date.now(),
    name: newUser.value.name,
    email: newUser.value.email,
    password: newUser.value.password || '123',
    role: newUser.value.role,
    avatar: `https://images.unsplash.com/photo-${newUser.value.role === 'student' ? '1507003211169-0a1dd7228f2d' : '1472099645785-5658abf4ff4e'}?w=100&h=100&fit=crop`
  }
  users.value.push(user)
  showAddUserModal.value = false
  newUser.value = { name: '', email: '', role: 'student', password: '' }
  showToast('User added successfully', 'success')
}

const updateUserRole = (user) => {
  showToast(`User role updated to ${user.role}`, 'success')
}

const deleteUser = (user) => {
  const index = users.value.findIndex(u => u.id === user.id)
  if (index > -1) {
    users.value.splice(index, 1)
    showToast('User deleted', 'success')
  }
}

const impersonateUser = (user) => {
  if (confirm(`Log in as ${user.name}? This will temporarily switch your account.`)) {
    showToast(`Now viewing portal as ${user.name}`, 'success')
    // In a real app, this would switch the current user context
  }
}

const createBackup = () => {
  backupInProgress.value = true
  setTimeout(() => {
    backupInProgress.value = false
    const newBackup = {
      id: Date.now(),
      name: `Manual_Backup_${new Date().toISOString().split('T')[0]}`,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      size: '2.4 GB',
      type: 'Manual',
      status: 'Completed'
    }
    backups.value.unshift(newBackup)
    lastBackupTime.value = 'Just now'
    showToast('Backup created successfully', 'success')
  }, 2000)
}

const downloadBackup = (backup) => {
  showToast(`Downloading ${backup.name}...`, 'success')
}

const restoreBackup = (backup) => {
  if (confirm(`Are you sure you want to restore from ${backup.name}? Current data will be overwritten.`)) {
    showToast('Restore in progress...', 'success')
  }
}

const deleteBackup = (backup) => {
  if (confirm(`Delete ${backup.name}?`)) {
    const index = backups.value.findIndex(b => b.id === backup.id)
    if (index > -1) {
      backups.value.splice(index, 1)
      showToast('Backup deleted', 'success')
    }
  }
}

const restoreArchive = (archive) => {
  if (confirm(`Restore archive from ${archive.year}? This will create a new backup first.`)) {
    showToast('Archive restore initiated', 'success')
  }
}

const downloadArchive = (archive) => {
  showToast(`Downloading ${archive.name}...`, 'success')
}

const delegateAuthority = () => {
  showToast('Authority delegated successfully', 'success')
  showDelegateModal.value = false
}

const saveConfig = () => {
  showToast('Configuration saved successfully', 'success')
}

const exportLogs = () => {
  showToast('Logs exported successfully', 'success')
}
</script>

<style scoped>
/* Component-specific styles */
</style>
