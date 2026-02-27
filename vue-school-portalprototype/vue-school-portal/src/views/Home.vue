<template>
  <div class="min-h-screen bg-white">
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 overflow-hidden">
      <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50"></div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Shape Your Future at
              <span class="block text-primary-200">St. Tomas National High School</span>
            </h1>
            <p class="text-xl text-primary-100 mb-8 leading-relaxed">
              Empowering students with excellence in education, fostering innovation, and building tomorrow's leaders through comprehensive learning experiences.
            </p>
            <div class="flex flex-wrap gap-4">
              <router-link to="/strands" class="px-8 py-4 bg-white text-primary-700 font-semibold rounded-xl hover:bg-primary-50 transition-all duration-200 shadow-xl">
                Explore Programs
              </router-link>
              <router-link to="/about" class="px-8 py-4 bg-primary-500 text-white font-semibold rounded-xl hover:bg-primary-400 transition-all duration-200 border border-primary-400">
                Learn More
              </router-link>
            </div>
          </div>
          <div class="hidden lg:block">
            <div class="relative">
              <div class="absolute -inset-4 bg-gradient-to-r from-primary-400 to-primary-600 rounded-3xl blur-2xl opacity-30"></div>
              <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop" 
                   alt="School campus" 
                   class="relative rounded-2xl shadow-2xl w-full h-80 object-cover">
            </div>
          </div>
        </div>
      </div>
      <div class="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 to-transparent"></div>
    </section>

    <!-- Stats Section -->
    <section class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-4 gap-6">
          <div v-for="(stat, index) in stats" :key="index" 
               class="bg-white rounded-2xl p-6 shadow-lg card-hover">
            <div class="flex items-center justify-between mb-4">
              <div class="w-12 h-12 rounded-xl flex items-center justify-center" :class="stat.bgColor">
                <span v-html="stat.icon" class="w-6 h-6" :class="stat.iconColor"></span>
              </div>
            </div>
            <p class="text-3xl font-bold text-gray-800 mb-1">{{ stat.value }}</p>
            <p class="text-gray-500 font-medium">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Why Choose St. Tomas National High School?</h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">We provide comprehensive education that prepares students for the challenges of tomorrow</p>
        </div>
        <div class="grid md:grid-cols-3 gap-8">
          <div v-for="(feature, index) in features" :key="index" 
               class="bg-white rounded-2xl p-8 shadow-lg card-hover">
            <div class="w-14 h-14 rounded-2xl flex items-center justify-center mb-6" :class="feature.bgColor">
              <span v-html="feature.icon" class="w-7 h-7" :class="feature.iconColor"></span>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-3">{{ feature.title }}</h3>
            <p class="text-gray-600 leading-relaxed">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="py-16 bg-gradient-to-r from-primary-600 to-primary-800">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Start Your Journey?</h2>
        <p class="text-xl text-primary-100 mb-8">Join thousands of students who have successfully completed their education at St. Tomas National High School</p>
        <div class="flex flex-wrap justify-center gap-4">
          <router-link to="/strands" class="px-8 py-4 bg-white text-primary-700 font-semibold rounded-xl hover:bg-primary-50 transition-all duration-200 shadow-xl">
            View Programs
          </router-link>
          <router-link to="/contact" class="px-8 py-4 bg-primary-500 text-white font-semibold rounded-xl hover:bg-primary-400 transition-all duration-200 border border-primary-400">
            Contact Us
          </router-link>
          <router-link to="/login" class="px-8 py-4 bg-yellow-500 text-white font-semibold rounded-xl hover:bg-yellow-400 transition-all duration-200">
            Student Portal
          </router-link>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-3 gap-8">
          <div>
            <div class="flex items-center space-x-3 mb-4">
              <div class="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                </svg>
              </div>
              <span class="text-xl font-bold">EduPortal</span>
            </div>
            <p class="text-gray-400">Empowering education through technology and innovation.</p>
          </div>
          <div>
            <h4 class="font-semibold mb-4">Quick Links</h4>
            <div class="space-y-2">
              <router-link to="/" class="block text-gray-400 hover:text-white transition-colors">Home</router-link>
              <router-link to="/about" class="block text-gray-400 hover:text-white transition-colors">About</router-link>
              <router-link to="/strands" class="block text-gray-400 hover:text-white transition-colors">Programs</router-link>
              <router-link to="/contact" class="block text-gray-400 hover:text-white transition-colors">Contact</router-link>
            </div>
          </div>
          <div>
            <h4 class="font-semibold mb-4">Contact Info</h4>
            <div class="space-y-2 text-gray-400">
              <p>123 Education Lane</p>
              <p>Academic City, ST 12345</p>
              <p>(555) 123-4567</p>
              <p>info@greenfield.edu</p>
            </div>
          </div>
        </div>
        <div class="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 St. Tomas National High School. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
const stats = [
  { 
    value: '1,247', 
    label: 'Total Students', 
    bgColor: 'bg-blue-100', 
    iconColor: 'text-blue-600', 
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>' 
  },
  { 
    value: '82', 
    label: 'Expert Teachers', 
    bgColor: 'bg-green-100', 
    iconColor: 'text-green-600', 
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>' 
  },
  { 
    value: '45', 
    label: 'Years of Excellence', 
    bgColor: 'bg-purple-100', 
    iconColor: 'text-purple-600', 
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>' 
  },
  { 
    value: '98%', 
    label: 'Pass Rate', 
    bgColor: 'bg-orange-100', 
    iconColor: 'text-orange-600', 
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>' 
  }
]

const features = [
  {
    title: 'Quality Education',
    description: 'Our curriculum is designed to provide comprehensive knowledge and skills that prepare students for higher education and careers.',
    bgColor: 'bg-blue-100',
    iconColor: 'text-blue-600',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>'
  },
  {
    title: 'Expert Faculty',
    description: 'Learn from experienced educators who are passionate about teaching and dedicated to student success.',
    bgColor: 'bg-green-100',
    iconColor: 'text-green-600',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>'
  },
  {
    title: 'Modern Facilities',
    description: 'State-of-the-art facilities including well-equipped laboratories, libraries, and sports amenities.',
    bgColor: 'bg-purple-100',
    iconColor: 'text-purple-600',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>'
  }
]
</script>

<style scoped>
/* Component-specific styles */
</style>
