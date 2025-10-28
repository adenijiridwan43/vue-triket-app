<template>
  <header class="sticky top-0 z-40 bg-transparent">
    <Container>
      <div class="flex items-center justify-between h-16">
        <RouterLink to="/" class="text-xl md:text-2xl font-bold text-indigo-400">
          Triket
        </RouterLink>

        <button
          class="md:hidden p-2 text-gray-200 hover:text-white"
          @click="toggleMenu"
          aria-label="Toggle menu"
        >
          <X v-if="isMenuOpen" :size="24" />
          <Menu v-else :size="24" />
        </button>

        <nav class="hidden md:flex items-center gap-6">
          <template v-if="store.isAuthenticated">
            <RouterLink 
              to="/dashboard" 
              class="text-white hover:text-indigo-600 transition"
            >
              Dashboard
            </RouterLink>
            <RouterLink 
              to="/tickets" 
              class="text-white hover:text-indigo-600 transition"
            >
              Tickets
            </RouterLink>
            <span class="text-sm text-white">Hi, {{ store.user?.name }}!</span>
            <button
              @click="handleLogout"
              class="flex items-center gap-2 text-red-600 hover:text-red-700 transition"
            >
              <LogOut :size="18" />
              Logout
            </button>
          </template>
          <template v-else>
            <RouterLink 
              to="/auth/login" 
              class="text-white hover:text-indigo-600 transition"
            >
              Login
            </RouterLink>
            <RouterLink
              to="/auth/signup"
              class="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Sign Up
            </RouterLink>
          </template>
        </nav>
      </div>

      <div v-if="isMenuOpen" class="md:hidden py-4 border-t border-white/10">
        <nav class="flex flex-col items-start gap-4">
          <template v-if="store.isAuthenticated">
            <RouterLink 
              to="/dashboard" 
              class="text-white hover:text-indigo-600 transition"
              @click="closeMenu"
            >
              Dashboard
            </RouterLink>
            <RouterLink 
              to="/tickets" 
              class="text-white hover:text-indigo-600 transition"
              @click="closeMenu"
            >
              Tickets
            </RouterLink>
            <span class="text-sm text-white">Hi, {{ store.user?.name }}!</span>
            <button
              @click="handleLogout"
              class="flex items-center gap-2 text-red-600 hover:text-red-700 transition"
            >
              <LogOut :size="18" />
              Logout
            </button>
          </template>
          <template v-else>
            <RouterLink 
              to="/auth/login" 
              class="text-white hover:text-indigo-600 transition"
              @click="closeMenu"
            >
              Login
            </RouterLink>
            <RouterLink
              to="/auth/signup"
              class="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
              @click="closeMenu"
            >
              Sign Up
            </RouterLink>
          </template>
        </nav>
      </div>
    </Container>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTicketStore } from '@/store/index'
import { LogOut, Menu, X } from 'lucide-vue-next'
import Container from './Container.vue'

const store = useTicketStore()
const router = useRouter()
const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}

const handleLogout = () => {
  store.logout()
  router.push('/')
  closeMenu()
}
</script>