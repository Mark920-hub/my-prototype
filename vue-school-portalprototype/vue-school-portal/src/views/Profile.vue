<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Profile Header -->
    <div class="relative">
      <!-- Cover Photo -->
      <div class="h-64 md:h-80 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-700 overflow-hidden">
        <img v-if="profile.coverPhoto" :src="profile.coverPhoto" class="w-full h-full object-cover" alt="Cover">
        <div v-else class="w-full h-full flex items-center justify-center">
          <svg class="w-24 h-24 text-primary-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
          </svg>
        </div>
        
        <!-- Cover Photo Edit Button -->
        <button v-if="isOwnProfile" 
                @click="showCoverPhotoModal = true"
                class="absolute bottom-4 right-4 px-4 py-2 bg-black/50 hover:bg-black/70 text-white rounded-lg flex items-center space-x-2 transition-colors backdrop-blur-sm">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/>
          </svg>
          <span>Edit Cover</span>
        </button>
      </div>

      <!-- Profile Photo -->
      <div class="absolute left-8 -bottom-16 md:left-16">
        <div class="relative">
          <img :src="profile.avatar" class="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-lg object-cover" alt="Profile">
          <button v-if="isOwnProfile"
                  @click="showAvatarModal = true"
                  class="absolute bottom-2 right-2 w-10 h-10 bg-primary-600 hover:bg-primary-700 rounded-full flex items-center justify-center text-white shadow-md transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Profile Info -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 md:pt-24">
      <div class="flex flex-col md:flex-row md:items-start md:justify-between">
        <div class="mb-6 md:mb-0">
          <div class="flex items-center space-x-3">
            <h1 class="text-3xl font-bold text-gray-900">{{ profile.name }}</h1>
            <span class="px-3 py-1 rounded-full text-sm font-medium" :class="roleBadgeClass">
              {{ profile.role }}
            </span>
          </div>
          <p class="text-gray-600 mt-1">{{ profile.headline || 'No headline yet' }}</p>
          <div class="flex items-center space-x-4 mt-3 text-sm text-gray-500">
            <span v-if="profile.location" class="flex items-center space-x-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              <span>{{ profile.location }}</span>
            </span>
            <span v-if="profile.email" class="flex items-center space-x-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              <span>{{ profile.email }}</span>
            </span>
            <span v-if="profile.birthday" class="flex items-center space-x-1">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z"/>
              </svg>
              <span>{{ profile.birthday }}</span>
            </span>
          </div>
        </div>
        
        <div v-if="isOwnProfile" class="flex space-x-3">
          <button @click="openEditProfile" 
                  class="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors flex items-center space-x-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
            </svg>
            <span>Edit Profile</span>
          </button>
          <button @click="openSettings"
                  class="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium transition-colors flex items-center space-x-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            <span>Settings</span>
          </button>
        </div>
      </div>

      <!-- Tabs -->
      <div class="mt-8 border-b border-gray-200">
        <nav class="flex space-x-8">
          <button v-for="tab in tabs" :key="tab.id"
                  @click="activeTab = tab.id"
                  class="py-4 px-1 border-b-2 font-medium text-sm transition-colors"
                  :class="activeTab === tab.id 
                    ? 'border-primary-500 text-primary-600' 
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'">
            {{ tab.label }}
          </button>
        </nav>
      </div>

      <!-- Tab Content -->
      <div class="py-8">
        <!-- About Tab -->
        <div v-if="activeTab === 'about'" class="grid md:grid-cols-3 gap-6">
          <!-- Bio Card -->
          <div class="md:col-span-2 bg-white rounded-xl shadow-md p-6">
            <h3 class="text-lg font-bold text-gray-900 mb-4">About</h3>
            <p class="text-gray-600 whitespace-pre-line">{{ profile.bio || 'No bio added yet. Click edit to add information about yourself.' }}</p>
          </div>
          
          <!-- Basic Info Card -->
          <div class="bg-white rounded-xl shadow-md p-6">
            <h3 class="text-lg font-bold text-gray-900 mb-4">Basic Information</h3>
            <div class="space-y-4">
              <div v-if="profile.work">
                <p class="text-sm text-gray-500">Work</p>
                <p class="font-medium text-gray-800">{{ profile.work }}</p>
              </div>
              <div v-if="profile.education">
                <p class="text-sm text-gray-500">Education</p>
                <p class="font-medium text-gray-800">{{ profile.education }}</p>
              </div>
              <div v-if="profile.website">
                <p class="text-sm text-gray-500">Website</p>
                <a :href="profile.website" target="_blank" class="font-medium text-primary-600 hover:underline">{{ profile.website }}</a>
              </div>
              <div v-if="profile.phone">
                <p class="text-sm text-gray-500">Phone</p>
                <p class="font-medium text-gray-800">{{ profile.phone }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Activity Tab -->
        <div v-if="activeTab === 'activity'" class="space-y-4">
          <div v-for="activity in activities" :key="activity.id" class="bg-white rounded-xl shadow-md p-6">
            <div class="flex items-start space-x-4">
              <img :src="profile.avatar" class="w-10 h-10 rounded-full" alt="">
              <div class="flex-1">
                <p class="font-medium text-gray-900">{{ activity.title }}</p>
                <p class="text-sm text-gray-500">{{ activity.description }}</p>
                <p class="text-xs text-gray-400 mt-2">{{ activity.time }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Photos Tab -->
        <div v-if="activeTab === 'photos'" class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div v-for="photo in photos" :key="photo.id" class="aspect-square bg-gray-200 rounded-xl overflow-hidden cursor-pointer hover:opacity-90 transition-opacity">
            <img :src="photo.url" class="w-full h-full object-cover" alt="">
          </div>
        </div>
      </div>
    </div>

    <!-- Edit Profile Modal -->
    <div v-if="showEditModal" class="fixed inset-0 z-50 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
        <div class="fixed inset-0 bg-black/50 transition-opacity" @click="closeEditModal"></div>
        
        <div class="relative bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
            <h2 class="text-xl font-bold text-gray-900">Edit Profile</h2>
            <button @click="closeEditModal" class="text-gray-400 hover:text-gray-600">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          
          <div class="p-6 space-y-6">
            <!-- Basic Info Section -->
            <div>
              <h3 class="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Basic Info</h3>
              <div class="grid gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input v-model="editForm.name" type="text" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Headline</label>
                  <input v-model="editForm.headline" type="text" placeholder="e.g., Student at ABC High School" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                  <textarea v-model="editForm.bio" rows="4" maxlength="250" placeholder="Tell us about yourself..." class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"></textarea>
                  <p class="text-xs text-gray-500 mt-1">{{ editForm.bio?.length || 0 }}/250</p>
                </div>
              </div>
            </div>

            <!-- Contact Info Section -->
            <div>
              <h3 class="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Contact Info</h3>
              <div class="grid gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input v-model="editForm.location" type="text" placeholder="City, Country" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input v-model="editForm.phone" type="tel" placeholder="+1 (555) 000-0000" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Website</label>
                  <input v-model="editForm.website" type="url" placeholder="https://example.com" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                </div>
              </div>
            </div>

            <!-- Work & Education Section -->
            <div>
              <h3 class="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Work & Education</h3>
              <div class="grid gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Work</label>
                  <input v-model="editForm.work" type="text" placeholder="Company or Job Title" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Education</label>
                  <input v-model="editForm.education" type="text" placeholder="School or University" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                </div>
              </div>
            </div>

            <!-- Personal Info Section -->
            <div>
              <h3 class="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Personal Info</h3>
              <div class="grid gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Birthday</label>
                  <input v-model="editForm.birthday" type="date" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                  <select v-model="editForm.gender" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                    <option value="prefer_not_to_say">Prefer not to say</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
          
          <div class="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex items-center justify-end space-x-3">
            <button @click="closeEditModal" class="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 font-medium transition-colors">
              Cancel
            </button>
            <button @click="saveProfile" class="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Avatar Upload Modal -->
    <div v-if="showAvatarModal" class="fixed inset-0 z-50 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen px-4">
        <div class="fixed inset-0 bg-black/50" @click="showAvatarModal = false"></div>
        <div class="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
          <h3 class="text-lg font-bold text-gray-900 mb-4">Update Profile Picture</h3>
          <div class="space-y-4">
            <div class="flex items-center justify-center w-full">
              <label class="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                <div class="flex flex-col items-center justify-center pt-5 pb-6">
                  <svg class="w-12 h-12 text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
                  </svg>
                  <p class="mb-2 text-sm text-gray-500"><span class="font-semibold">Click to upload</span> or drag and drop</p>
                  <p class="text-xs text-gray-500">PNG, JPG or GIF (max. 5MB)</p>
                </div>
                <input type="file" class="hidden" accept="image/*" @change="handleAvatarUpload">
              </label>
            </div>
            <div v-if="avatarPreview" class="flex justify-center">
              <img :src="avatarPreview" class="w-32 h-32 rounded-full object-cover border-4 border-primary-200">
            </div>
          </div>
          <div class="flex justify-end space-x-3 mt-6">
            <button @click="showAvatarModal = false" class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100">Cancel</button>
            <button @click="saveAvatar" :disabled="!avatarPreview" class="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg disabled:opacity-50">Save</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Cover Photo Upload Modal -->
    <div v-if="showCoverPhotoModal" class="fixed inset-0 z-50 overflow-y-auto">
      <div class="flex items-center justify-center min-h-screen px-4">
        <div class="fixed inset-0 bg-black/50" @click="showCoverPhotoModal = false"></div>
        <div class="relative bg-white rounded-2xl shadow-xl max-w-2xl w-full p-6">
          <h3 class="text-lg font-bold text-gray-900 mb-4">Update Cover Photo</h3>
          <div class="space-y-4">
            <div class="flex items-center justify-center w-full">
              <label class="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-xl cursor-pointer hover:bg-gray-50 transition-colors">
                <div class="flex flex-col items-center justify-center pt-5 pb-6">
                  <svg class="w-12 h-12 text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
                  </svg>
                  <p class="mb-2 text-sm text-gray-500"><span class="font-semibold">Click to upload</span> or drag and drop</p>
                  <p class="text-xs text-gray-500">PNG, JPG or GIF (max. 10MB)</p>
                </div>
                <input type="file" class="hidden" accept="image/*" @change="handleCoverUpload">
              </label>
            </div>
            <div v-if="coverPreview" class="flex justify-center">
              <img :src="coverPreview" class="w-full h-48 rounded-xl object-cover border-4 border-primary-200">
            </div>
          </div>
          <div class="flex justify-end space-x-3 mt-6">
            <button @click="showCoverPhotoModal = false" class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100">Cancel</button>
            <button @click="saveCoverPhoto" :disabled="!coverPreview" class="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg disabled:opacity-50">Save</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const currentUser = JSON.parse(localStorage.getItem('currentUser'))

const profileId = computed(() => route.params.id)
const isOwnProfile = computed(() => !profileId.value || profileId.value == currentUser?.id)

const activeTab = ref('about')
const showEditModal = ref(false)
const showAvatarModal = ref(false)
const showCoverPhotoModal = ref(false)
const avatarPreview = ref(null)
const coverPreview = ref(null)

const profile = ref({
  id: 1,
  name: 'Juan dela Cruz',
  email: 'student@school.com',
  role: 'student',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
  coverPhoto: null,
  headline: 'Student | Computer Science Enthusiast',
  bio: 'Hi! I am a passionate student eager to learn and explore new technologies. Currently studying at ABC High School and looking forward to a career in software development.',
  location: 'San Francisco, CA',
  phone: '+1 (555) 123-4567',
  website: 'https://johndoe.dev',
  work: '',
  education: 'ABC High School',
  birthday: '2005-06-15',
  gender: 'male'
})

const editForm = ref({ ...profile.value })

const tabs = [
  { id: 'about', label: 'About' },
  { id: 'activity', label: 'Activity' },
  { id: 'photos', label: 'Photos' }
]

const activities = ref([
  { id: 1, title: 'Updated profile picture', description: 'Changed profile photo', time: '2 hours ago' },
  { id: 2, title: 'Posted a new grade', description: 'Mathematics: A (95%)', time: '1 day ago' },
  { id: 3, title: 'Completed attendance', description: 'Checked in at Main Gate', time: '2 days ago' }
])

const photos = ref([
  { id: 1, url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=400&fit=crop' },
  { id: 2, url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=400&fit=crop' },
  { id: 3, url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=400&fit=crop' },
  { id: 4, url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=400&fit=crop' }
])

const roleBadgeClass = computed(() => {
  const classes = {
    student: 'bg-blue-100 text-blue-700',
    admin: 'bg-purple-100 text-purple-700',
    superadmin: 'bg-yellow-100 text-yellow-700'
  }
  return classes[profile.value.role] || classes.student
})

function openEditProfile() {
  editForm.value = { ...profile.value }
  showEditModal.value = true
}

function closeEditModal() {
  showEditModal.value = false
  editForm.value = { ...profile.value }
}

function saveProfile() {
  profile.value = { ...editForm.value }
  showEditModal.value = false
  emit('showToast', 'Profile updated successfully!', 'success')
}

function openSettings() {
  router.push('/settings')
}

function handleAvatarUpload(event) {
  const file = event.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      avatarPreview.value = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

function saveAvatar() {
  if (avatarPreview.value) {
    profile.value.avatar = avatarPreview.value
    showAvatarModal.value = false
    avatarPreview.value = null
    emit('showToast', 'Profile picture updated!', 'success')
  }
}

function handleCoverUpload(event) {
  const file = event.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      coverPreview.value = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

function saveCoverPhoto() {
  if (coverPreview.value) {
    profile.value.coverPhoto = coverPreview.value
    showCoverPhotoModal.value = false
    coverPreview.value = null
    emit('showToast', 'Cover photo updated!', 'success')
  }
}

// Load user profile data
onMounted(() => {
  if (profileId.value) {
    // In a real app, fetch user data from API
    // For demo, we use the current user's data
    if (currentUser) {
      profile.value = {
        ...profile.value,
        id: currentUser.id,
        name: currentUser.name,
        email: currentUser.email,
        role: currentUser.role,
        avatar: currentUser.avatar || profile.value.avatar
      }
    }
  }
})

// Emit events to parent
const emit = defineEmits(['showToast'])
</script>
