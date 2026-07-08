<template>
  <div>
    <v-container>
      <v-card-title class="d-flex align-center justify-space-between">
        <div>
          <div class="text-h4">Usuários</div>
        </div>
        <v-btn
          prepend-icon="mdi-plus"
          color="primary"
          class="addButton"
          @click="showCreateUser = true"
        >
          Novo Usuário
        </v-btn>
      </v-card-title>
      <v-card-subtitle
        >Gerencie os usuários e permissões de acesso ao
        sistema.</v-card-subtitle
      >

      <v-divider class="my-4" />

      <UserCardComponent @edit="openEditUser" />
    </v-container>
  </div>

  <UserFormDialog v-model:open="showCreateUser" mode="create" />
  <UserFormDialog
    v-model:open="showEditUser"
    mode="edit"
    :user="selectedUser"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import UserCardComponent from '@/modules/users/presentation/components/UserCardComponent.vue'
import UserFormDialog from '@/modules/users/presentation/components/UserFormDialog.vue'
import type { UsersInterface } from '@/modules/users/domain/types/user.types'

const showCreateUser = ref(false)
const showEditUser = ref(false)
const selectedUser = ref<UsersInterface | null>(null)

function openEditUser(user: UsersInterface) {
  selectedUser.value = user
  showEditUser.value = true
}
</script>

<style scoped>
.text-h4 {
  font-weight: bold;
}

.addButton {
  border-radius: 7px;
}
</style>
