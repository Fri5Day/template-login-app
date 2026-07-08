<template>
  <v-row v-if="loading" class="pa-4">
    <v-col v-for="n in 6" :key="n" cols="12" md="6" lg="4">
      <v-skeleton-loader type="card" />
    </v-col>
  </v-row>

  <v-row class="pa-4" v-else-if="users.length !== 0">
    <v-col v-for="user in users" :key="user.id" cols="12" md="6" lg="4">
      <v-card class="user-card" elevation="1" hover>
        <div class="card-header">
          <div class="header-left">
            <v-avatar size="44" class="user-avatar">
              <v-icon color="white">mdi-account</v-icon>
            </v-avatar>
            <div>
              <div class="user-name">{{ user.name }}</div>
              <div class="user-email">{{ user.email }}</div>
            </div>
          </div>

          <div class="header-right">
            <v-menu location="bottom right">
              <template #activator="{ props }">
                <v-btn icon variant="text" size="small" v-bind="props">
                  <v-icon>mdi-dots-vertical</v-icon>
                </v-btn>
              </template>
              <v-list density="compact">
                <v-list-item
                  prepend-icon="mdi-pencil"
                  title="Editar"
                  @click="emit('edit', user)"
                />
                <v-divider />
                <v-list-item
                  prepend-icon="mdi-delete"
                  title="Remover"
                  @click="openDeleteDialog(user.id)"
                />
              </v-list>
            </v-menu>
          </div>
        </div>

        <v-divider />
      </v-card>
    </v-col>
  </v-row>

  <v-row v-else class="pa-4">
    <v-col cols="12" class="text-center">
      <v-icon size="64" color="grey-lighten-1">mdi-account-off</v-icon>
      <div class="text-h6 mt-2">Nenhum usuário cadastrado</div>
      <div class="text-body-2 text-medium-emphasis mt-1">
        Cadastre usuários para gerenciar o acesso ao sistema
      </div>
    </v-col>
  </v-row>

  <DeleteConfirmComponent
    v-model:open="showDeleteDialog"
    title="Excluir usuário"
    message="Essa ação não pode ser desfeita. O usuário será removido permanentemente."
    :loading="loading"
    @confirm="confirmDelete"
  />

  <ErrorComponent
    v-model:open="showError"
    :statusCode="statusCode"
    :message="errorMessage"
  />
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { AxiosError } from 'axios'
import { useUsersStore } from '@/modules/users/application/user.store'
import type { UsersInterface } from '@/modules/users/domain/types/user.types'
import DeleteConfirmComponent from '@/shared/presentation/components/feedback/DeleteConfirmComponent.vue'
import ErrorComponent from '@/shared/presentation/components/feedback/ErrorComponent.vue'

const emit = defineEmits<{ edit: [user: UsersInterface] }>()

const usersStore = useUsersStore()
const { loading, users } = storeToRefs(usersStore)

const showDeleteDialog = ref(false)
const userToDeleteId = ref<string | null>(null)
const showError = ref(false)
const errorMessage = ref('')
const statusCode = ref<number | undefined>()

onMounted(() => {
  if (!users.value.length) usersStore.fetchUsers()
})

function openDeleteDialog(userId: string) {
  userToDeleteId.value = userId
  showDeleteDialog.value = true
}

async function confirmDelete() {
  if (!userToDeleteId.value) return
  try {
    await usersStore.deleteUser(userToDeleteId.value)
    showDeleteDialog.value = false
    userToDeleteId.value = null
  } catch (error) {
    showDeleteDialog.value = false
    if (error instanceof AxiosError) {
      statusCode.value = error.response?.status
      errorMessage.value = error.response?.data.message
      showError.value = true
    }
  }
}
</script>

<style scoped>
.user-card {
  border-radius: 14px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  transition: all 0.2s ease;
}

.user-card:hover {
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08) !important;
  transform: translateY(-1px);
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background: linear-gradient(
    90deg,
    rgba(99, 102, 241, 0.06),
    rgba(99, 102, 241, 0.02)
  );
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-right {
  display: flex;
  align-items: center;
}

.user-avatar {
  background: linear-gradient(135deg, #6366f1, #4f46e5);
  flex-shrink: 0;
}

.user-name {
  font-weight: 700;
  font-size: 0.95rem;
  color: #0f172a;
  line-height: 1.3;
}

.user-email {
  font-size: 0.78rem;
  color: #64748b;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 160px;
}

.card-body {
  display: flex;
  gap: 24px;
  padding: 14px 16px;
}

.info-block {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.info-icon {
  opacity: 0.8;
  flex-shrink: 0;
}

.label {
  font-size: 0.7rem;
  color: rgba(0, 0, 0, 0.5);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  line-height: 1;
  margin-bottom: 3px;
}

.value {
  font-size: 0.875rem;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.87);
  line-height: 1.2;
}
</style>
