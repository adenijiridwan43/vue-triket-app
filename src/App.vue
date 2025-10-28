<template>
  <div class="flex flex-col min-h-screen w-full bg-black">
    <!-- Header -->
    <AppHeader />

    <!-- Main Content -->
    <main class="flex-1 w-full">
      <RouterView />
    </main>

    <!-- Footer -->
    <AppFooter />

    <!-- Global Toast Notifications -->
    <ToastNotification />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useTicketStore } from '@/store/index'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import ToastNotification from '@/components/ui/ToastNotification.vue'

const store = useTicketStore()

onMounted(() => {
  store.restoreSession()
})
</script>