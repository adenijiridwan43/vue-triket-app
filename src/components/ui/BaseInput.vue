<template>
  <div :class="['flex flex-col', className]">
    <label 
      v-if="label" 
      :for="id || name" 
      class="text-sm font-medium text-[#0f1724] mb-2"
    >
      {{ label }}
    </label>
    <input
      :id="id || name"
      :name="name"
      :type="type"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="inputClasses"
      v-bind="$attrs"
    />
    <p v-if="error" class="text-xs mt-2 text-rose-600">{{ error }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  id: String,
  label: String,
  name: String,
  type: {
    type: String,
    default: 'text'
  },
  modelValue: [String, Number],
  placeholder: {
    type: String,
    default: ''
  },
  error: String,
  disabled: {
    type: Boolean,
    default: false
  },
  className: {
    type: String,
    default: ''
  }
})

defineEmits(['update:modelValue'])

const base = 'w-full px-4 py-3 rounded-lg border transition focus:outline-none focus:ring-2'
const normal = 'bg-white text-[#0f1724] placeholder-gray-400 border-gray-200 focus:ring-indigo-500'
const errorCls = 'border-rose-500 bg-rose-50 text-[#0f1724] focus:ring-rose-400'

const inputClasses = computed(() => {
  return `${base} ${props.error ? errorCls : normal}`
})
</script>