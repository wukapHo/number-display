<script setup>
import NumberDisplay from '../components/NumberDisplay.vue'
import DesignLogo from '../components/DesignLogo.vue'

defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  editing: {
    type: Boolean,
    default: false,
  },
  logo: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue', 'start-editing', 'finish-editing', 'next-design'])
</script>

<template>
  <main class="design design--classic">
    <NumberDisplay
      :model-value="modelValue"
      :editing="editing"
      @update:model-value="emit('update:modelValue', $event)"
      @start-editing="emit('start-editing')"
      @finish-editing="emit('finish-editing')"
    />

    <DesignLogo :src="logo" @click="emit('next-design')" />
  </main>
</template>
