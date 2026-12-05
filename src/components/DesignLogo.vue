<script setup>
defineProps({
  src: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['click'])
</script>

<template>
  <img :src="src" alt="Логотип дизайна" class="design-logo" @click="emit('click')" />
</template>
