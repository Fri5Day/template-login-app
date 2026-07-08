<template>
  <div class="default-layout">
    <div class="default-shell">
      <v-navigation-drawer
        class="app-sidebar"
        :rail="!isPinned"
        :rail-width="70"
        :width="265"
        :expand-on-hover="!isPinned"
        permanent
        @mouseenter="isHovered = true"
        @mouseleave="isHovered = false"
      >
        <div class="sidebar-header">
          <v-list-item
            prepend-avatar="https://homepage.teksystem.com.br/wp-content/uploads/2025/05/cropped-favicon2024-tek-system.png"
            title="Nome do Sistema"
          />

          <v-btn
            v-show="showPinButton"
            class="pin-button"
            :icon="pinIcon"
            size="small"
            variant="text"
            @click.stop="togglePin"
          />
        </div>

        <v-divider />

        <v-list density="compact" nav>
          <v-list-item
            v-for="item in menuItems"
            :key="item.value"
            :prepend-icon="item.icon"
            :title="item.title"
            :value="item.value"
            :to="item.to"
            :active="isItemActive(item)"
            active-class="active-menu-item"
          />
        </v-list>
      </v-navigation-drawer>

      <div class="default-content">
        <TopBarLayout />

        <v-main class="app-main">
          <router-view />
        </v-main>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import TopBarLayout from './TopBarLayout.vue'

const route = useRoute()
const isPinned = ref(false)
const isHovered = ref(false)

const menuItems = [
  {
    title: 'Home',
    value: 'home',
    icon: 'mdi-home',
    to: { name: 'home' },
    routeName: 'home',
  },
  {
    title: 'Usuários',
    value: 'usuarios',
    icon: 'mdi-account',
    to: { name: 'usuarios' },
    routeName: 'usuarios',
  },
]

const pinIcon = computed(() => (isPinned.value ? 'mdi-pin-off' : 'mdi-pin'))
const showPinButton = computed(() => isPinned.value || isHovered.value)

function isItemActive(item: (typeof menuItems)[number]) {
  return route.name === item.routeName
}

function togglePin() {
  isPinned.value = !isPinned.value
}
</script>

<style scoped>
.default-layout {
  min-height: 100vh;
  background: rgb(var(--v-theme-surface));
}

.default-shell {
  display: flex;
  min-height: 100vh;
}

.default-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.app-sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  z-index: 1000;
  border-right: 1px solid rgba(var(--v-border-color), 0.12);
}

.sidebar-header {
  position: relative;
  padding-right: 32px;
}

.app-sidebar :deep(.v-avatar) {
  width: 40px;
  height: 40px;
}

.app-sidebar :deep(.v-list-item__prepend > .v-icon) {
  font-size: 28px;
}

.pin-button {
  position: absolute;
  top: 10px;
  right: 8px;
  width: 28px;
  height: 28px;
  min-width: 28px;
  opacity: 0.65;
  transition:
    opacity 0.2s ease,
    transform 0.2s ease,
    background-color 0.2s ease;
}

.pin-button:hover {
  opacity: 1;
  transform: scale(1.08);
}

.active-menu-item {
  background-color: rgba(var(--v-theme-primary), 0.16);
  color: rgb(var(--v-theme-primary));
}

.app-main {
  min-height: 100vh;
  background: rgb(var(--v-theme-surface));
}
</style>
