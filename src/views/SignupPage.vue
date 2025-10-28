<template>
  <div class="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 to-indigo-900 px-4">
    <div class="max-w-md w-full">
      <!-- Logo / Header -->
      <div class="text-center mb-8">
        <h1 class="text-4xl font-bold text-indigo-400 mb-2">Triket</h1>
        <p class="text-gray-300">Create an account to start managing your tickets</p>
      </div>

      <!-- Signup Card -->
      <div class="bg-white rounded-2xl shadow-xl p-8">
        <h2 class="text-2xl font-semibold text-gray-800 mb-6">Create Account</h2>

        <form @submit.prevent="handleSubmit" class="space-y-5">
          <!-- Name -->
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700 mb-2">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              v-model="formData.name"
              :class="inputClass(store.formErrors.name)"
              placeholder="John Doe"
              :disabled="store.loading"
              required
            />
            <p v-if="store.formErrors.name" class="mt-2 text-sm text-red-600">{{ store.formErrors.name }}</p>
          </div>

          <!-- Email -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              v-model="formData.email"
              :class="inputClass(store.formErrors.email)"
              placeholder="you@example.com"
              :disabled="store.loading"
              required
            />
            <p v-if="store.formErrors.email" class="mt-2 text-sm text-red-600">{{ store.formErrors.email }}</p>
          </div>

          <!-- Password -->
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              v-model="formData.password"
              :class="inputClass(store.formErrors.password)"
              placeholder="••••••••"
              :disabled="store.loading"
              required
            />
            <p v-if="store.formErrors.password" class="mt-2 text-sm text-red-600">{{ store.formErrors.password }}</p>
          </div>

          <!-- Confirm Password -->
          <div>
            <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              v-model="formData.confirmPassword"
              class="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition border-gray-300"
              placeholder="••••••••"
              :disabled="store.loading"
              required
            />
            <p v-if="passwordMismatch" class="mt-2 text-sm text-red-600">Passwords do not match</p>
          </div>

          <!-- Submit -->
          <BaseButton type="submit" :loading="store.loading" full-width>
            {{ store.loading ? 'Creating account...' : 'Create Account' }}
          </BaseButton>
        </form>

        <!-- Sign-in link -->
        <p class="mt-6 text-center text-sm text-gray-600">
          Already have an account?
          <RouterLink to="/auth/login" class="font-medium text-indigo-600 hover:text-indigo-500">Sign in</RouterLink>
        </p>
      </div>

      <!-- Demo / Info -->
      <div class="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p class="text-sm text-blue-800 font-medium mb-1">💡 Demo</p>
        <p class="text-xs text-blue-700">This app uses mock auth — use unique credentials to sign up / sign in.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useTicketStore } from '@/store'
import BaseButton from '@/components/ui/BaseButton.vue'

const router = useRouter()
const store = useTicketStore()

const formData = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const passwordMismatch = computed(() => {
  return formData.value.password !== formData.value.confirmPassword && formData.value.confirmPassword.length > 0
})

// Redirect if already authenticated
watch(() => store.isAuthenticated, (isAuth) => {
  if (isAuth) {
    router.push('/dashboard')
  }
}, { immediate: true })

const inputClass = (error) => {
  return `w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition ${
    error ? 'border-red-500 bg-red-50' : 'border-gray-300'
  }`
}

const handleSubmit = async () => {
  if (formData.value.password !== formData.value.confirmPassword) {
    return
  }

  const success = await store.signup(formData.value.email, formData.value.password, formData.value.name)
  if (success) {
    router.push('/dashboard')
  }
}
</script>