<template>
  <v-dialog v-model="isOpen" max-width="480" persistent>
    <v-card rounded="xl">
      <v-card-title class="dialog-header">
        <v-icon color="error" size="28">mdi-alert-circle-outline</v-icon>
        <span class="title">{{ title }}</span>
      </v-card-title>

      <v-card-text class="dialog-body">
        <p class="message">
          {{ message }}
        </p>
      </v-card-text>

      <v-divider />

      <v-card-actions class="dialog-actions">
        <v-btn variant="text" @click="cancel"> Cancelar </v-btn>

        <v-btn
          color="error"
          variant="flat"
          prepend-icon="mdi-delete-outline"
          :loading="loading"
          @click="confirm"
        >
          Excluir
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  open: boolean
  title?: string
  message?: string
  loading?: boolean
}>()

const emit = defineEmits<{
  'update:open': [value: boolean]
  confirm: []
  cancel: []
}>()

const isOpen = computed({
  get: () => props.open,
  set: (value) => emit('update:open', value),
})

function cancel() {
  emit('cancel')
  isOpen.value = false
}

function confirm() {
  emit('confirm')
}
</script>

<style scoped>
.dialog-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px 24px;
}

.title {
  font-size: 1.1rem;
  font-weight: 600;
}

.dialog-body {
  padding: 16px 24px;
}

.message {
  color: #475569;
  font-size: 0.95rem;
}

.dialog-actions {
  padding: 16px 24px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
</style>
