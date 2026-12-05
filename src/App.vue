<script setup>
import { computed, ref } from 'vue'
import { designs } from './config/designs.js'

const number = ref('123456789')
const editing = ref(false)
const activeDesignIndex = ref(0)

const activeDesign = computed(() => designs[activeDesignIndex.value])

function nextDesign() {
  activeDesignIndex.value = (activeDesignIndex.value + 1) % designs.length
}

function startEditing() {
  editing.value = true
}

function finishEditing() {
  editing.value = false
}
</script>

<template>
  <component
    :is="activeDesign.component"
    v-model="number"
    :editing="editing"
    :logo="activeDesign.logo"
    @start-editing="startEditing"
    @finish-editing="finishEditing"
    @next-design="nextDesign"
  />
</template>
