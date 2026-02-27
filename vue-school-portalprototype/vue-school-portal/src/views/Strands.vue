<template>
  <div class="min-h-screen bg-white">
    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-4xl md:text-5xl font-bold mb-4">Academic Programs</h1>
        <p class="text-xl text-primary-100 max-w-2xl">Explore our diverse range of academic strands designed to prepare you for your chosen career path.</p>
      </div>
    </section>

    <!-- Navigation Breadcrumb -->
    <div class="bg-gray-50 border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div class="flex items-center space-x-2 text-sm">
          <router-link to="/" class="text-gray-500 hover:text-primary-600">Home</router-link>
          <span class="text-gray-400">/</span>
          <span class="text-gray-800 font-medium">Programs</span>
        </div>
      </div>
    </div>

    <!-- Introduction -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Choose Your Path</h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Our academic programs are designed to provide specialized knowledge and skills in various fields, preparing students for higher education and their chosen careers.
          </p>
        </div>
        
        <!-- Program Stats -->
        <div class="grid md:grid-cols-4 gap-6 mb-12">
          <div class="bg-primary-50 rounded-2xl p-6 text-center">
            <p class="text-3xl font-bold text-primary-600">4</p>
            <p class="text-gray-600">Academic Tracks</p>
          </div>
          <div class="bg-green-50 rounded-2xl p-6 text-center">
            <p class="text-3xl font-bold text-green-600">50+</p>
            <p class="text-gray-600">Expert Teachers</p>
          </div>
          <div class="bg-purple-50 rounded-2xl p-6 text-center">
            <p class="text-3xl font-bold text-purple-600">95%</p>
            <p class="text-gray-600">College Acceptance</p>
          </div>
          <div class="bg-orange-50 rounded-2xl p-6 text-center">
            <p class="text-3xl font-bold text-orange-600">100%</p>
            <p class="text-gray-600">Pass Rate</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Academic Strands -->
    <section class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="space-y-8">
          <div v-for="(strand, index) in strands" :key="index" 
               class="bg-white rounded-2xl shadow-lg overflow-hidden card-hover">
            <div class="grid lg:grid-cols-2">
              <!-- Image -->
              <div class="relative h-64 lg:h-auto">
                <img :src="strand.image" 
                     :alt="strand.name" 
                     class="absolute inset-0 w-full h-full object-cover">
                <div class="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent lg:from-transparent lg:to-black/50"></div>
              </div>
              
              <!-- Content -->
              <div class="p-8">
                <div class="flex items-center space-x-3 mb-4">
                  <div class="w-12 h-12 rounded-xl flex items-center justify-center" :class="strand.bgColor">
                    <span v-html="strand.icon" class="w-6 h-6" :class="strand.iconColor"></span>
                  </div>
                  <h3 class="text-2xl font-bold text-gray-800">{{ strand.name }}</h3>
                </div>
                
                <p class="text-gray-600 mb-6">{{ strand.description }}</p>
                
                <!-- Subjects -->
                <div class="mb-6">
                  <h4 class="font-semibold text-gray-800 mb-3">Core Subjects</h4>
                  <div class="flex flex-wrap gap-2">
                    <span v-for="subject in strand.subjects" :key="subject" 
                          class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                      {{ subject }}
                    </span>
                  </div>
                </div>
                
                <!-- Career Paths -->
                <div class="mb-6">
                  <h4 class="font-semibold text-gray-800 mb-3">Career Opportunities</h4>
                  <ul class="space-y-2">
                    <li v-for="career in strand.careers" :key="career" 
                        class="flex items-center space-x-2 text-gray-600">
                      <svg class="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                      </svg>
                      <span>{{ career }}</span>
                    </li>
                  </ul>
                </div>
                
                <router-link to="/contact" 
                             class="inline-flex items-center space-x-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors">
                  <span>Learn More</span>
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Our Programs -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Why Choose Our Programs?</h2>
          <p class="text-xl text-gray-600">What sets St. Tomas National High School apart</p>
        </div>
        
        <div class="grid md:grid-cols-3 gap-8">
          <div v-for="(feature, index) in features" :key="index" 
               class="text-center">
            <div class="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" :class="feature.bgColor">
              <span v-html="feature.icon" class="w-10 h-10" :class="feature.iconColor"></span>
            </div>
            <h3 class="text-xl font-bold text-gray-800 mb-3">{{ feature.title }}</h3>
            <p class="text-gray-600">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="py-16 bg-gradient-to-r from-primary-600 to-primary-800">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Enroll?</h2>
        <p class="text-xl text-primary-100 mb-8">Take the first step towards your future</p>
        <div class="flex flex-wrap justify-center gap-4">
          <router-link to="/contact" class="px-8 py-4 bg-white text-primary-700 font-semibold rounded-xl hover:bg-primary-50 transition-all duration-200 shadow-xl">
            Contact Admissions
          </router-link>
          <router-link to="/login" class="px-8 py-4 bg-primary-500 text-white font-semibold rounded-xl hover:bg-primary-400 transition-all duration-200 border border-primary-400">
            Student Portal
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
const strands = [
  {
    name: 'STEM (Science, Technology, Engineering, Mathematics)',
    description: 'The STEM strand prepares students for careers in science, technology, engineering, and mathematics. This program emphasizes critical thinking, problem-solving, and innovation.',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop',
    bgColor: 'bg-blue-100',
    iconColor: 'text-blue-600',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/></svg>',
    subjects: ['Calculus', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'Statistics'],
    careers: [
      'Software Developer',
      'Data Scientist',
      'Engineer (Civil, Mechanical, Electrical)',
      'Medical Professional',
      'Research Scientist',
      'IT Specialist'
    ]
  },
  {
    name: 'ABM (Accountancy, Business, Management)',
    description: 'The ABM strand focuses on business, accounting, and management education. This track is ideal for students aspiring to become entrepreneurs or business leaders.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
    bgColor: 'bg-green-100',
    iconColor: 'text-green-600',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
    subjects: ['Business Mathematics', 'Accounting', 'Economics', 'Business Ethics', 'Marketing', 'Entrepreneurship'],
    careers: [
      'Accountant',
      'Business Manager',
      'Marketing Director',
      'Entrepreneur',
      'Financial Analyst',
      'HR Specialist'
    ]
  },
  {
    name: 'HUMSS (Humanities and Social Sciences)',
    description: 'The HUMSS strand is designed for students interested in arts, communication, and social sciences. This program nurtures creativity and critical analysis of society.',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&h=400&fit=crop',
    bgColor: 'bg-purple-100',
    iconColor: 'text-purple-600',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>',
    subjects: ['Philippine Politics', 'World Religions', 'Sociology', 'Psychology', 'Literature', 'Communication Arts'],
    careers: [
      'Teacher/Professor',
      'Psychologist',
      'Journalist',
      'Lawyer',
      'Social Worker',
      'Public Relations Officer'
    ]
  },
  {
    name: 'TVL (Technical-Vocational-Livelihood)',
    description: 'The TVL strand provides hands-on training in technical and vocational skills. This track prepares students for immediate employment or entrepreneurship.',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=400&fit=crop',
    bgColor: 'bg-orange-100',
    iconColor: 'text-orange-600',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',
    subjects: ['Automotive', 'Electrical', 'Electronics', 'Food and Beverage', 'Home Economics', 'Information Technology'],
    careers: [
      'Automotive Technician',
      'Electrician',
      'IT Support Specialist',
      'Chef',
      'Hotel and Restaurant Manager',
      'Entrepreneur'
    ]
  }
]

const features = [
  {
    title: 'Expert Faculty',
    description: 'Learn from experienced teachers with advanced degrees and industry experience.',
    bgColor: 'bg-blue-100',
    iconColor: 'text-blue-600',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>'
  },
  {
    title: 'Modern Facilities',
    description: 'Access state-of-the-art laboratories, workshops, and learning resources.',
    bgColor: 'bg-green-100',
    iconColor: 'text-green-600',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>'
  },
  {
    title: 'Industry Partnerships',
    description: 'Benefit from internships and connections with leading companies and organizations.',
    bgColor: 'bg-purple-100',
    iconColor: 'text-purple-600',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>'
  }
]
</script>

<style scoped>
/* Component-specific styles */
</style>
