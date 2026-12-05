<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  editing: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:modelValue', 'start-editing', 'finish-editing'])

const formattedValue = computed(() => {
  if (!props.modelValue) return ''

  return props.modelValue.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
})

function handleInput(event) {
  const value = event.target.value.replace(/\D/g, '').slice(0, 10)
  const normalizedValue = value.replace(/^0+(?=\d)/, '')

  emit('update:modelValue', normalizedValue)
}

function startEditing() {
  emit('start-editing')
}

function finishEditing() {
  emit('finish-editing')
}
</script>

<template>
  <input
    v-if="editing"
    :value="formattedValue"
    type="text"
    inputmode="numeric"
    autocomplete="off"
    class="number-display number-display--editing"
    placeholder="Введите число"
    autofocus
    @input="handleInput"
    @blur="finishEditing"
  />

  <div v-else class="number-display" @click="startEditing">
    {{ formattedValue }}
  </div>
</template>
