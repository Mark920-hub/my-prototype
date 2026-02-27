import { createRouter, createWebHistory } from 'vue-router'

// Lazy-loaded views
const Home = () => import('../views/Home.vue')
const About = () => import('../views/About.vue')
const Contact = () => import('../views/Contact.vue')
const Strands = () => import('../views/Strands.vue')
const Login = () => import('../views/Login.vue')
const Dashboard = () => import('../views/Dashboard.vue')
const StudentPortal = () => import('../views/StudentPortal.vue')
const AdminPortal = () => import('../views/AdminPortal.vue')
const SuperAdmin = () => import('../views/SuperAdmin.vue')
const Profile = () => import('../views/Profile.vue')

const routes = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    name: 'home',
    component: Home,
    meta: { requiresAuth: false }
  },
  {
    path: '/about',
    name: 'about',
    component: About,
    meta: { requiresAuth: false }
  },
  {
    path: '/contact',
    name: 'contact',
    component: Contact,
    meta: { requiresAuth: false }
  },
  {
    path: '/strands',
    name: 'strands',
    component: Strands,
    meta: { requiresAuth: false }
  },
  {
    path: '/login',
    name: 'login',
    component: Login,
    meta: { requiresAuth: false }
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: Dashboard,
    meta: { requiresAuth: true, roles: ['admin', 'superadmin'] }
  },
  {
    path: '/student',
    name: 'student',
    component: StudentPortal,
    meta: { requiresAuth: true, roles: ['student', 'admin', 'superadmin'] }
  },
  {
    path: '/admin',
    name: 'admin',
    component: AdminPortal,
    meta: { requiresAuth: true, roles: ['admin', 'superadmin'] }
  },
  {
    path: '/superadmin',
    name: 'superadmin',
    component: SuperAdmin,
    meta: { requiresAuth: true, roles: ['superadmin'] }
  },
  {
    path: '/profile',
    name: 'profile',
    component: Profile,
    meta: { requiresAuth: true }
  },
  {
    path: '/profile/:id',
    name: 'profile-view',
    component: Profile,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation guard
router.beforeEach((to, from, next) => {
  const currentUser = JSON.parse(localStorage.getItem('currentUser'))
  
  if (to.meta.requiresAuth && !currentUser) {
    next('/login')
  } else if (to.meta.roles && !to.meta.roles.includes(currentUser?.role)) {
    // Redirect based on role
    if (currentUser?.role === 'student') {
      next('/student')
    } else if (currentUser?.role === 'admin') {
      next('/admin')
    } else if (currentUser?.role === 'superadmin') {
      next('/superadmin')
    } else {
      next('/login')
    }
  } else {
    next()
  }
})

export default router
