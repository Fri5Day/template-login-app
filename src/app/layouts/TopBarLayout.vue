<template>
  <v-app-bar elevation="1" height="50">
    <v-spacer></v-spacer>
    <v-menu>
      <template v-slot:activator="{ props }">
        <v-btn v-bind="props" variant="text" class="user-menu">
          <v-avatar size="32" class="mr-2">
            <v-img src="https://randomuser.me/api/portraits/men/32.jpg"></v-img>
          </v-avatar>
          <span class="user-name">{{ userName }}</span>
          <v-icon>mdi-chevron-down</v-icon>
        </v-btn>
      </template>

      <v-list>
        <v-list-item prepend-icon="mdi-account" title="Perfil"></v-list-item>
        <v-divider></v-divider>
        <v-list-item
          prepend-icon="mdi-logout"
          class="logout"
          @click="logout"
          title="Sair"
        ></v-list-item>
      </v-list>
    </v-menu>
  </v-app-bar>

  <LogoutComponent :open="showLogout" />
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAuthStore } from '@/modules/auth/application/auth.store'
import { useRouter } from 'vue-router'
import type { UsersInterface } from '@/modules/users/domain/types/user.types'

const showLogout = ref(false)
const authStore = useAuthStore()
const router = useRouter()

const userName = computed(() => {
  return (authStore.user as UsersInterface | null)?.name ?? ''
})

async function logout() {
  try {
    showLogout.value = true
    await authStore.logout()
    router.push({ name: 'login' })
  } catch (error) {
    console.error(error)
  } finally {
    showLogout.value = false
  }
}
</script>

<style>
.user-name {
  text-transform: capitalize;
  margin-right: 0.5rem;
  margin-left: 0.5rem;
}

.logout {
  color: #c33b3c;
  border-radius: 8px;
  transition: all 0.2s ease;
}
</style>
