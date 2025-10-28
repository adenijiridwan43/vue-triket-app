<template>
  <div :class="containerClasses">
    <slot></slot>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  maxWidth: {
    type: String,
    default: '7xl',
    validator: (value) => ['7xl', '6xl', '5xl', 'full'].includes(value)
  },
  noPadding: {
    type: Boolean,
    default: false
  },
  className: {
    type: String,
    default: ''
  }
})

const maxWidths = {
  '7xl': 'max-w-[1440px]',
  '6xl': 'max-w-[1280px]',
  '5xl': 'max-w-[1024px]',
  'full': 'max-w-full'
}

const containerClasses = computed(() => {
  return [
    maxWidths[props.maxWidth],
    'w-full',
    'mx-auto',
    props.noPadding ? '' : 'px-4 sm:px-6 lg:px-8',
    props.className
  ].filter(Boolean).join(' ')
})
</script>