<template>
  <Container class="py-10 w-full">
    <!-- Welcome Section -->
    <div class="mb-8">
      <h1 class="text-xl sm:text-xl md:text-2xl font-extrabold text-white mb-2">
        Welcome back, <span class="text-gradient">{{ store.user?.name }}</span> 👋
      </h1>
      <p class="text-sm sm:text-base text-muted max-w-xl">
        Quick summary of your tickets and actions to help you stay on top of your work.
      </p>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
      <StatCard label="Total Tickets" :value="stats.total" color="indigo" />
      <StatCard label="Open Tickets" :value="stats.open" color="green" />
      <StatCard label="In Progress" :value="stats.inProgress" color="amber" />
      <StatCard label="Closed Tickets" :value="stats.closed" color="gray" />
    </div>

    <!-- Quick actions -->
    <QuickActions />

    <!-- Recent Activity -->
    <div class="mt-8 sm:mt-12">
      <h2 class="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">Recent Activity</h2>
      <div class="bg-white/3 rounded-lg p-4 sm:p-6">
        <p v-if="stats.total === 0" class="text-muted text-center py-6 sm:py-8">
          No tickets yet. Create one to get started!
        </p>
        <p v-else class="text-muted">
          You have {{ stats.open }} open tickets that need attention.
        </p>
      </div>
    </div>
  </Container>
</template>

<script setup>
import { computed } from 'vue'
import { useTicketStore } from '@/store'
import Container from '@/components/layout/Container.vue'
import StatCard from '@/components/dashboard/StatCard.vue'
import QuickActions from '@/components/dashboard/QuickActions.vue'

const store = useTicketStore()

const stats = computed(() => store.getStats)
</script>