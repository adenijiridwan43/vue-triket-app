<template>
  <Container class="py-8">
    <!-- Page Header -->
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-3xl font-bold text-gray-900">Tickets</h1>
        <p class="text-gray-600 mt-1">Manage your tickets</p>
      </div>
      <BaseButton @click="handleCreateClick">
        <Plus :size="20" />
        Create Ticket
      </BaseButton>
    </div>

    <!-- Tickets Grid -->
    <div v-if="store.tickets.length === 0" class="text-center py-16">
      <div class="inline-block p-8 bg-gray-100 rounded-full mb-4">
        <svg class="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" :stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      <h3 class="text-xl font-semibold text-gray-900 mb-2">No tickets yet</h3>
      <p class="text-gray-600 mb-6">Create your first ticket to get started</p>
      <BaseButton @click="handleCreateClick">
        <Plus :size="20" />
        Create Your First Ticket
      </BaseButton>
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      <TicketCard
        v-for="ticket in store.tickets"
        :key="ticket.id"
        :ticket="ticket"
        @edit="handleEditClick"
        @delete="handleDeleteClick"
      />
    </div>

    <!-- Create/Edit Modal -->
    <Modal
      :is-open="isModalOpen"
      :title="isEditing ? 'Edit Ticket' : 'Create New Ticket'"
      @close="closeModal"
    >
      <TicketForm
        :ticket="store.currentTicket"
        @success="handleFormSuccess"
        @cancel="closeModal"
      />
    </Modal>
  </Container>
</template>

<script setup>
import { ref, watch } from 'vue'
import { Plus } from 'lucide-vue-next'
import { useTicketStore } from '@/store'
import Container from '@/components/layout/Container.vue'
import TicketCard from '@/components/tickets/TicketCard.vue'
import Modal from '@/components/ui/Modal.vue'
import TicketForm from '@/components/tickets/TicketForm.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const store = useTicketStore()
const isModalOpen = ref(false)
const isEditing = ref(false)

// Auto-open modal when currentTicket is set externally (QuickActions)
watch(() => store.currentTicket, (ticket) => {
  if (ticket) {
    isEditing.value = Boolean(ticket && ticket.id)
    isModalOpen.value = true
  }
})

const handleCreateClick = () => {
  store.setCurrentTicket(null)
  isEditing.value = false
  isModalOpen.value = true
}

const handleEditClick = (ticket) => {
  store.setCurrentTicket(ticket)
  isEditing.value = true
  isModalOpen.value = true
}

const handleDeleteClick = async (ticketId) => {
  if (window.confirm('Are you sure you want to delete this ticket?')) {
    await store.deleteTicket(ticketId)
  }
}

const handleFormSuccess = () => {
  closeModal()
}

const closeModal = () => {
  isModalOpen.value = false
  store.setCurrentTicket(null)
}
</script>