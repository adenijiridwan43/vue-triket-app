<template>
  <span :class="badgeClasses">
    {{ statusText }}
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: {
    type: String,
    required: true,
    validator: (value) => ['open', 'in_progress', 'closed'].includes(value)
  }
})

const statusConfig = {
  open: {
    text: 'Open',
    classes: 'bg-green-100 text-green-800 border-green-200'
  },
  in_progress: {
    text: 'In Progress',
    classes: 'bg-amber-100 text-amber-800 border-amber-200'
  },
  closed: {
    text: 'Closed',
    classes: 'bg-gray-100 text-gray-800 border-gray-200'
  }
}

const statusText = computed(() => statusConfig[props.status]?.text || props.status)

const badgeClasses = computed(() => {
  const config = statusConfig[props.status] || statusConfig.open
  return `inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${config.classes}`
})
</script>