<template>
  <div class="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 to-indigo-900 px-4">
    <div class="max-w-md w-full">
      <!-- Logo/Brand -->
      <div class="text-center mb-8">
        <h1 class="text-4xl font-bold text-indigo-400 mb-2">Triket</h1>
        <p class="text-gray-300">Sign in to manage your tickets</p>
      </div>

      <!-- Login Card -->
      <div class="bg-white rounded-2xl shadow-xl p-8">
        <h2 class="text-2xl font-semibold text-gray-800 mb-6">
          Welcome Back
        </h2>

        <form @submit.prevent="handleSubmit" class="space-y-5">
          <!-- Email Field -->
          <div>
            <label
              for="email"
              class="block text-sm font-medium text-gray-700 mb-2"
            >
              Email Address
            </label>
            <BaseInput
              type="email"
              id="email"
              name="email"
              v-model="formData.email"
              placeholder="you@example.com"
              :disabled="store.loading"
              :error="store.formErrors.email"
            />
          </div>

          <!-- Password Field -->
          <div>
            <label
              for="password"
              class="block text-sm font-medium text-gray-700 mb-2"
            >
              Password
            </label>
            <BaseInput
              type="password"
              id="password"
              name="password"
              v-model="formData.password"
              placeholder="••••••••"
              :disabled="store.loading"
              :error="store.formErrors.password"
            />
          </div>

          <!-- Submit Button -->
          <BaseButton
            type="submit"
            :loading="store.loading"
            full-width
            class="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Sign In
          </BaseButton>
        </form>

        <!-- Signup Link -->
        <p class="mt-6 text-center text-sm text-gray-600">
          Don't have an account?
          <RouterLink
            to="/auth/signup"
            class="font-medium text-indigo-600 hover:text-indigo-500"
          >
            Sign up
          </RouterLink>
        </p>
      </div>

      <!-- Demo Credentials -->
      <div class="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p class="text-sm text-blue-800 font-medium mb-1">
          💡 Demo Credentials
        </p>
        <p class="text-xs text-blue-700">
          Use unique email and password to login (mock authentication)
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useTicketStore } from '@/store'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const router = useRouter()
const store = useTicketStore()

const formData = ref({
  email: '',
  password: ''
})

// Redirect if already authenticated
watch(() => store.isAuthenticated, (isAuth) => {
  if (isAuth) {
    router.push('/dashboard')
  }
}, { immediate: true })

const handleSubmit = async () => {
  const success = await store.login(formData.value.email, formData.value.password)
  if (success) {
    router.push('/dashboard')
  }
}
</script>