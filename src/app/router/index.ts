import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/modules/auth/application/auth.store'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('../layouts/DefaultLayout.vue'),
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'home',
          component: () =>
            import('../../shared/presentation/views/HomeView.vue'),
        },
        {
          path: 'usuarios',
          name: 'usuarios',
          component: () =>
            import('../../modules/users/presentation/views/UsersView.vue'),
        },
      ],
    },
    {
      path: '/login',
      name: 'login',
      component: () =>
        import('../../modules/auth/presentation/views/LoginView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () =>
        import('../../shared/presentation/views/NotFoundView.vue'),
    },
  ],
})

router.beforeEach(async (to) => {
  const authStore = useAuthStore()

  if (!authStore.authChecked) {
    await authStore.checkAuth()
  }

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { name: 'login' }
  }

  if (to.name === 'login' && authStore.isAuthenticated) {
    return { name: 'home' }
  }
})

export default router
