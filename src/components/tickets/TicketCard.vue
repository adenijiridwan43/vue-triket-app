<template>
  <div class="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-indigo-500 hover:shadow-xl transition-all duration-300">
    <!-- Header -->
    <div class="flex items-start justify-between mb-4">
      <div class="flex-1 min-w-0">
        <h3 class="text-lg font-bold text-gray-900 mb-2 truncate">
          {{ ticket.title }}
        </h3>
        <StatusBadge :status="ticket.status" />
      </div>
      
      <!-- Actions -->
      <div class="flex items-center gap-2 ml-4">
        <button
          @click="emit('edit', ticket)"
          class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
          title="Edit ticket"
        >
          <Edit2 :size="18" />
        </button>
        <button
          @click="emit('delete', ticket.id)"
          class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
          title="Delete ticket"
        >
          <Trash2 :size="18" />
        </button>
      </div>
    </div>

    <!-- Description -->
    <p class="text-sm text-gray-600 mb-4 line-clamp-3">
      {{ ticket.description || 'No description provided.' }}
    </p>

    <!-- Footer -->
    <div class="flex items-center justify-between pt-4 border-t border-gray-100">
      <div class="flex items-center gap-2 text-xs text-gray-500">
        <Calendar :size="14" />
        <span>{{ formattedDate }}</span>
      </div>
      
      <span 
        v-if="ticket.priority" 
        :class="priorityClasses"
        class="px-2 py-1 rounded text-xs font-medium"
      >
        {{ ticket.priority }}
      </span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Edit2, Trash2, Calendar } from 'lucide-vue-next'
import StatusBadge from './StatusBadge.vue'

const props = defineProps({
  ticket: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['edit', 'delete'])

const formattedDate = computed(() => {
  if (!props.ticket.createdAt) return 'No date'
  const date = new Date(props.ticket.createdAt)
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  })
})

const priorityClasses = computed(() => {
  const priorityMap = {
    high: 'bg-red-100 text-red-800',
    High: 'bg-red-100 text-red-800',
    medium: 'bg-yellow-100 text-yellow-800',
    Medium: 'bg-yellow-100 text-yellow-800',
    low: 'bg-green-100 text-green-800',
    Low: 'bg-green-100 text-green-800',
  }
  return priorityMap[props.ticket.priority] || 'bg-gray-100 text-gray-800'
})
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>