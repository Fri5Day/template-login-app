<template>
  <v-dialog v-model="isOpen" persistent>
    <v-sheet
      class="pa-4 text-center mx-auto"
      elevation="12"
      max-width="500"
      rounded="lg"
      width="100%"
    >
      <v-icon
        class="mb-5"
        color="error"
        icon="mdi-close-circle"
        size="112"
      ></v-icon>

      <v-divider class="mb-4"></v-divider>

      <div class="mt-5">
        <h3 class="mb-2">Status {{ statusCode }}</h3>
        <p class="mb-4 text-medium-emphasis text-body-2">
          {{ message }}
        </p>
      </div>

      <v-divider class="mb-4"></v-divider>

      <div class="text-end">
        <v-btn color="red" variant="text" @click="emitClose"> Fechar </v-btn>
      </div>
    </v-sheet>
  </v-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps({
  statusCode: {
    type: Number,
    default: 500,
    required: false,
  },
  message: {
    type: String,
    required: true,
  },
  open: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const isOpen = computed({
  get: () => props.open,
  set: (value: boolean) => emit('update:open', value),
})

function emitClose() {
  isOpen.value = false
}
</script>
