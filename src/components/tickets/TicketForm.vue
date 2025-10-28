<template>
  <form @submit.prevent="handleSubmit" class="space-y-5">
    <!-- Title -->
    <BaseInput
      label="Title"
      name="title"
      v-model="formData.title"
      placeholder="Enter ticket title"
      :error="store.formErrors.title"
      :disabled="store.loading"
      required
    />

    <!-- Description -->
    <TextArea
      label="Description"
      v-model="formData.description"
      placeholder="Describe the issue..."
      :rows="4"
      :maxLength="500"
      :showCharCount="true"
      :error="store.formErrors.description"
      :disabled="store.loading"
    />

    <!-- Status -->
    <BaseSelect
      label="Status"
      v-model="formData.status"
      :options="statusOptions"
      :error="store.formErrors.status"
      :disabled="store.loading"
      required
    />

    <!-- Priority -->
    <BaseSelect
      label="Priority"
      v-model="formData.priority"
      :options="priorityOptions"
      :error="store.formErrors.priority"
      :disabled="store.loading"
    />

    <!-- Actions -->
    <div class="flex gap-3 pt-4">
      <BaseButton
        type="submit"
        :loading="store.loading"
        full-width
      >
        {{ isEditing ? 'Update Ticket' : 'Create Ticket' }}
      </BaseButton>
      
      <BaseButton
        type="button"
        variant="ghost"
        @click="emit('cancel')"
        :disabled="store.loading"
      >
        Cancel
      </BaseButton>
    </div>
  </form>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useTicketStore } from '@/store'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import TextArea from '@/components/ui/TextArea.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const props = defineProps({
  ticket: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['success', 'cancel'])
const store = useTicketStore()

const isEditing = ref(!!props.ticket?.id)

const formData = ref({
  title: '',
  description: '',
  status: 'open',
  priority: 'medium'
})

const statusOptions = [
  { value: 'open', label: 'Open' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'closed', label: 'Closed' }
]

const priorityOptions = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' }
]

// Initialize form data when ticket prop changes
watch(() => props.ticket, (ticket) => {
  if (ticket) {
    formData.value = {
      title: ticket.title || '',
      description: ticket.description || '',
      status: ticket.status || 'open',
      priority: ticket.priority || 'medium'
    }
    isEditing.value = !!ticket.id
  } else {
    formData.value = {
      title: '',
      description: '',
      status: 'open',
      priority: 'medium'
    }
    isEditing.value = false
  }
}, { immediate: true })

const handleSubmit = async () => {
  let success

  if (isEditing.value && props.ticket?.id) {
    success = await store.updateTicket(props.ticket.id, formData.value)
  } else {
    success = await store.createTicket(formData.value)
  }

  if (success) {
    emit('success')
  }
}
</script>