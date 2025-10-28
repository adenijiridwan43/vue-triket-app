<template>
  <div class="mb-5">
    <label v-if="label" class="block text-sm font-semibold text-gray-300 mb-2">
      {{ label }}
      <span v-if="required" class="text-red-500 ml-1">*</span>
    </label>
    
    <div class="relative">
      <textarea
        :rows="rows"
        :maxlength="maxLength"
        :value="modelValue"
        @input="handleInput"
        @focus="isFocused = true"
        @blur="isFocused = false"
        :placeholder="placeholder"
        :class="textareaClasses"
        v-bind="$attrs"
      />

      <div 
        v-if="showCharCount && maxLength" 
        class="absolute bottom-3 right-4 text-xs text-gray-500"
      >
        {{ charCount }}/{{ maxLength }}
      </div>
    </div>

    <div v-if="error" class="mt-2 flex items-start gap-2 text-red-400 text-sm animate-shake">
      <AlertCircle :size="16" class="shrink-0 mt-0.5" />
      <span>{{ error }}</span>
    </div>

    <p v-if="helperText && !error" class="mt-2 text-sm text-gray-500">
      {{ helperText }}
    </p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { AlertCircle } from 'lucide-vue-next'

const props = defineProps({
  label: String,
  error: String,
  placeholder: String,
  required: {
    type: Boolean,
    default: false
  },
  helperText: String,
  maxLength: Number,
  rows: {
    type: Number,
    default: 4
  },
  showCharCount: {
    type: Boolean,
    default: false
  },
  modelValue: [String, Number]
})

const emit = defineEmits(['update:modelValue'])

const isFocused = ref(false)
const charCount = ref(props.modelValue?.length || 0)

const handleInput = (e) => {
  charCount.value = e.target.value.length
  emit('update:modelValue', e.target.value)
}

const textareaClasses = computed(() => {
  return `
    w-full px-4 py-3.5 
    bg-gray-900 
    border-2 rounded-xl
    text-white placeholder-gray-500
    transition-all duration-300
    shadow-lg
    resize-none
    focus:outline-none focus:ring-4
    ${props.error 
      ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20 bg-red-950/20' 
      : isFocused.value 
        ? 'border-blue-500 focus:ring-blue-500/20' 
        : 'border-gray-800 hover:border-gray-700'
    }
    disabled:opacity-50 disabled:cursor-not-allowed
  `
})
</script>