<template>
  <div class="min-h-screen bg-white">
    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-4xl md:text-5xl font-bold mb-4">About St. Tomas National High School</h1>
        <p class="text-xl text-primary-100 max-w-2xl">Discover our rich history, mission, and commitment to educational excellence</p>
      </div>
    </section>

    <!-- Navigation Breadcrumb -->
    <div class="bg-gray-50 border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div class="flex items-center space-x-2 text-sm">
          <router-link to="/" class="text-gray-500 hover:text-primary-600">Home</router-link>
          <span class="text-gray-400">/</span>
          <span class="text-gray-800 font-medium">About</span>
        </div>
      </div>
    </div>

    <!-- History Section -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-3xl font-bold text-gray-800 mb-6">Our History</h2>
            <div class="space-y-4 text-gray-600 leading-relaxed">
              <p>
                St. Tomas National High School was founded in 1979 with a vision to provide quality education that empowers students to reach their full potential. What started as a small institution with just 50 students has grown into one of the most respected educational institutions in the region.
              </p>
              <p>
                Over the past four decades, we have maintained our commitment to academic excellence while continuously adapting to the changing educational landscape. Our alumni have gone on to become leaders in various fields, from science and technology to arts and public service.
              </p>
              <p>
                Today, St. Tomas National High School serves over 1,200 students from diverse backgrounds, offering a comprehensive curriculum that prepares them for the challenges of higher education and the global workforce.
              </p>
            </div>
          </div>
          <div class="relative">
            <div class="absolute -inset-4 bg-gradient-to-r from-primary-400 to-primary-600 rounded-3xl blur-2xl opacity-20"></div>
            <img src="https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop" 
                 alt="School history" 
                 class="relative rounded-2xl shadow-2xl w-full h-80 object-cover">
          </div>
        </div>
      </div>
    </section>

    <!-- Mission & Vision -->
    <section class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-2 gap-8">
          <div class="bg-white rounded-2xl p-8 shadow-lg">
            <div class="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
              <svg class="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
            <p class="text-gray-600 leading-relaxed">
              To provide accessible, quality education that develops confident, creative, and compassionate individuals who are prepared to contribute meaningfully to society. We strive to nurture critical thinking, foster innovation, and instill lifelong learning values in every student.
            </p>
          </div>
          <div class="bg-white rounded-2xl p-8 shadow-lg">
            <div class="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
              <svg class="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
            <p class="text-gray-600 leading-relaxed">
              To be a center of educational excellence that transforms students into holistic individuals equipped with the knowledge, skills, and values to thrive in an ever-changing global community. We envision producing leaders who will shape the future with integrity and innovation.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Values -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Core Values</h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">The principles that guide everything we do</p>
        </div>
        <div class="grid md:grid-cols-4 gap-6">
          <div v-for="(value, index) in coreValues" :key="index" 
               class="text-center">
            <div class="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4" :class="value.bgColor">
              <span v-html="value.icon" class="w-10 h-10" :class="value.iconColor"></span>
            </div>
            <h3 class="text-lg font-bold text-gray-800 mb-2">{{ value.title }}</h3>
            <p class="text-gray-600 text-sm">{{ value.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Achievements -->
    <section class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Achievements</h2>
          <p class="text-xl text-gray-600">Recognition and accomplishments over the years</p>
        </div>
        <div class="grid md:grid-cols-3 gap-6">
          <div v-for="(achievement, index) in achievements" :key="index" 
               class="bg-white rounded-2xl p-6 shadow-lg card-hover">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center mb-4" :class="achievement.bgColor">
              <span v-html="achievement.icon" class="w-6 h-6" :class="achievement.iconColor"></span>
            </div>
            <h3 class="text-lg font-bold text-gray-800 mb-2">{{ achievement.title }}</h3>
            <p class="text-gray-600">{{ achievement.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Leadership Team -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Leadership</h2>
          <p class="text-xl text-gray-600">Meet the team driving our vision forward</p>
        </div>
        <div class="grid md:grid-cols-3 gap-8">
          <div v-for="(leader, index) in leadership" :key="index" 
               class="bg-white rounded-2xl p-6 shadow-lg text-center card-hover">
            <img :src="leader.image" 
                 :alt="leader.name" 
                 class="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-primary-100">
            <h3 class="text-xl font-bold text-gray-800">{{ leader.name }}</h3>
            <p class="text-primary-600 font-medium mb-2">{{ leader.position }}</p>
            <p class="text-gray-500 text-sm">{{ leader.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16 bg-gradient-to-r from-primary-600 to-primary-800">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">Join Our Community</h2>
        <p class="text-xl text-primary-100 mb-8">Be part of a tradition of excellence</p>
        <div class="flex flex-wrap justify-center gap-4">
          <router-link to="/strands" class="px-8 py-4 bg-white text-primary-700 font-semibold rounded-xl hover:bg-primary-50 transition-all duration-200">
            Explore Programs
          </router-link>
          <router-link to="/contact" class="px-8 py-4 bg-primary-500 text-white font-semibold rounded-xl hover:bg-primary-400 transition-all duration-200 border border-primary-400">
            Get in Touch
          </router-link>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
        <p>&copy; 2024 St. Tomas National High School. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
const coreValues = [
  {
    title: 'Integrity',
    description: 'Building character through honest and ethical behavior',
    bgColor: 'bg-blue-100',
    iconColor: 'text-blue-600',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
  },
  {
    title: 'Excellence',
    description: 'Striving for the highest standards in everything we do',
    bgColor: 'bg-green-100',
    iconColor: 'text-green-600',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>'
  },
  {
    title: 'Innovation',
    description: 'Embracing creativity and new ideas',
    bgColor: 'bg-purple-100',
    iconColor: 'text-purple-600',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>'
  },
  {
    title: 'Service',
    description: 'Making a positive impact in our community',
    bgColor: 'bg-orange-100',
    iconColor: 'text-orange-600',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>'
  }
]

const achievements = [
  {
    title: 'Top Performing School',
    description: 'Consistently ranked among the top 10 schools in the region for academic excellence',
    bgColor: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>'
  },
  {
    title: '100% Passing Rate',
    description: 'Maintained a 100% passing rate in national standardized examinations for 5 consecutive years',
    bgColor: 'bg-green-100',
    iconColor: 'text-green-600',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
  },
  {
    title: 'International Recognition',
    description: 'Awarded as a Center of Excellence by international educational organizations',
    bgColor: 'bg-blue-100',
    iconColor: 'text-blue-600',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z"/></svg>'
  }
]

const leadership = [
  {
    name: 'Dr. Robert Mitchell',
    position: 'Principal',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
    description: 'Leading with vision and dedication for over 5 years'
  },
  {
    name: 'Mrs. Sarah Johnson',
    position: 'Vice Principal - Academics',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop',
    description: 'Expert in curriculum development and student achievement'
  },
  {
    name: 'Mr. Michael Chen',
    position: 'Vice Principal - Administration',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    description: 'Ensuring smooth operations and student welfare'
  }
]
</script>

<style scoped>
/* Component-specific styles */
</style>
