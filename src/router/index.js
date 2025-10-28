import { createRouter, createWebHistory } from 'vue-router'
import { useTicketStore } from './../store/index'

const routes = [
  {
    path: '/',
    name: 'landing',
    component: () => import('./../views/LandingPage.vue'),
  },
  {
    path: '/auth/login',
    name: 'login',
    component: () => import('./../views/LoginPage.vue'),
  },
  {
    path: '/auth/signup',
    name: 'signup',
    component: () => import('./../views/SignupPage.vue'),
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('./../views/Dashboard.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/tickets',
    name: 'tickets',
    component: () => import('./../views/TicketsPage.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('./../views/NotFound.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Navigation guard for protected routes
router.beforeEach((to, from, next) => {
  const store = useTicketStore()
  
  // Try to restore session
  if (!store.isAuthenticated) {
    store.restoreSession()
  }

  if (to.meta.requiresAuth && !store.isAuthenticated) {
    next({ name: 'login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router