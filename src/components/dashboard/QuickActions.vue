<template>
  <Container class="mt-6">
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <button
        @click="createQuickTicket"
        class="group flex flex-col items-start gap-3 p-4 rounded-xl bg-linear-to-br from-indigo-600 to-violet-600 text-white shadow-lg hover:scale-[1.02] transition"
        aria-label="Create new ticket"
      >
        <div class="p-2 bg-white/10 rounded-md">
          <Plus :size="20" />
        </div>
        <div>
          <h3 class="text-base font-semibold">Create Ticket</h3>
          <p class="text-sm opacity-85">Create a new ticket instantly</p>
        </div>
      </button>

      <button
        @click="router.push('/tickets')"
        class="group flex flex-col items-start gap-3 p-4 rounded-xl bg-white/5 text-white border border-white/5 hover:bg-white/10 transition"
        aria-label="View tickets"
      >
        <div class="p-2 bg-white/5 rounded-md">
          <BarChart2 :size="20" />
        </div>
        <div>
          <h3 class="text-base font-semibold">All Tickets</h3>
          <p class="text-sm opacity-85">Browse and manage tickets</p>
        </div>
      </button>

      <button
        @click="addDemoTicket"
        class="group flex flex-col items-start gap-3 p-4 rounded-xl bg-emerald-600 text-white shadow hover:bg-emerald-700 transition"
        aria-label="Add demo ticket"
      >
        <div class="p-2 bg-white/10 rounded-md">
          <Zap :size="20" />
        </div>
        <div>
          <h3 class="text-base font-semibold">Add Demo</h3>
          <p class="text-sm opacity-85">Create a quick demo ticket</p>
        </div>
      </button>

      <button
        @click="exportDemo"
        class="group flex flex-col items-start gap-3 p-4 rounded-xl bg-slate-800 text-white border border-white/5 hover:bg-slate-700 transition"
        aria-label="Export demo tickets"
      >
        <div class="p-2 bg-white/5 rounded-md">
          <DownloadCloud :size="20" />
        </div>
        <div>
          <h3 class="text-base font-semibold">Export Demo</h3>
          <p class="text-sm opacity-85">Download demo tickets CSV</p>
        </div>
      </button>
    </div>

    <!-- decorative circles -->
    <div aria-hidden class="pointer-events-none">
      <div class="absolute -z-10 right-8 top-20 w-40 h-40 bg-indigo-600/20 rounded-full blur-3xl" />
      <div class="absolute -z-10 left-8 top-48 w-28 h-28 bg-emerald-500/10 rounded-full blur-2xl" />
    </div>
  </Container>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { Plus, BarChart2, DownloadCloud, Zap } from 'lucide-vue-next'
import { useTicketStore } from '@/store'
import Container from '@/components/layout/Container.vue'

const router = useRouter()
const store = useTicketStore()

const addDemoTicket = async () => {
  try {
    const demo = {
      title: 'Demo: Urgent UI bug',
      description: 'Illustration ticket created from Quick Actions',
      status: 'open',
      priority: 'High',
      createdAt: new Date().toISOString(),
    }

    const created = await store.createTicket(demo)
    if (created) {
      store.setCurrentTicket(created)
    }

    router.push('/tickets')
  } catch (err) {
    console.error('Failed to add demo ticket', err)
  }
}

const createQuickTicket = async () => {
  try {
    const quick = {
      title: 'New ticket',
      description: '',
      status: 'open',
      priority: 'Medium',
      createdAt: new Date().toISOString(),
    }
    const created = await store.createTicket(quick)
    if (created) {
      store.setCurrentTicket(created)
    }
    router.push('/tickets')
  } catch (err) {
    console.error('Create quick ticket failed', err)
  }
}

const exportDemo = () => {
  const csv = 'id,title'
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'triket-demo-tickets.csv'
  a.click()
  URL.revokeObjectURL(url)
  
  store.toast = { type: 'success', message: 'Export started.' }
}
</script>