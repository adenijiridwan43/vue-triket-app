<template>
  <div class="card-creative flex items-center justify-between gap-4">
    <div :class="badgeClasses">
      <span class="text-lg font-bold"><!-- icon slot or value badge --></span>
    </div>
    <div class="flex-1 min-w-0">
      <div class="flex items-baseline justify-between gap-2">
        <h3 :class="`text-sm font-semibold ${cfg.text}`">{{ label }}</h3>
        <div class="text-xl font-extrabold text-white">{{ value }}</div>
      </div>
      <p class="text-xs text-muted mt-1">overview</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  value: {
    type: Number,
    default: 0
  },
  color: {
    type: String,
    default: 'indigo',
    validator: (value) => ['indigo', 'green', 'amber', 'gray'].includes(value)
  }
})

const colorMap = {
  indigo: { from: 'from-indigo-500', to: 'to-violet-600', text: 'text-indigo-600' },
  green: { from: 'from-emerald-400', to: 'to-green-600', text: 'text-emerald-600' },
  amber: { from: 'from-amber-400', to: 'to-amber-600', text: 'text-amber-600' },
  gray: { from: 'from-slate-400', to: 'to-slate-600', text: 'text-slate-600' },
}

const cfg = computed(() => colorMap[props.color] || colorMap.indigo)

const badgeClasses = computed(() => {
  return `shrink-0 rounded-lg p-3 bg-linear-to-br ${cfg.value.from} ${cfg.value.to} shadow-md`
})
</script>