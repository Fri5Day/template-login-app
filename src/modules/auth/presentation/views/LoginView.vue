<template>
  <div>
    <v-img
      class="mx-auto my-6"
      max-width="228"
      src="https://cdn.vuetifyjs.com/docs/images/logos/vuetify-logo-v3-slim-text-light.svg"
    ></v-img>

    <v-card
      class="mx-auto pa-12 pb-8"
      elevation="3"
      max-width="448"
      rounded="lg"
    >
      <v-form @submit.prevent="submit">
        <div class="text-body-large text-medium-emphasis">E-mail</div>

        <v-text-field
          v-model="email"
          :error-messages="errors.email"
          density="compact"
          placeholder="Email address"
          prepend-inner-icon="mdi-email-outline"
          variant="outlined"
        ></v-text-field>

        <div
          class="text-body-large text-medium-emphasis d-flex align-center justify-space-between"
        >
          Senha

          <a
            class="text-body-small text-decoration-none text-blue"
            href="#"
            rel="noopener noreferrer"
            target="_blank"
          >
            Esqueceu a senha?</a
          >
        </div>

        <v-text-field
          v-model="password"
          :error-messages="errors.password"
          :append-inner-icon="visible ? 'mdi-eye-off' : 'mdi-eye'"
          :type="visible ? 'text' : 'password'"
          density="compact"
          placeholder="Enter your password"
          prepend-inner-icon="mdi-lock-outline"
          variant="outlined"
          @click:append-inner="visible = !visible"
        ></v-text-field>

        <v-btn
          type="submit"
          class="mb-8"
          color="blue"
          size="large"
          variant="tonal"
          :loading="authStore.loading"
          block
        >
          Entrar
        </v-btn>
      </v-form>
    </v-card>
  </div>

  <ErrorComponent
    v-model:open="showError"
    :statusCode="statusCode"
    :message="errorMessage"
  />
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { AxiosError } from 'axios'
import { useAuthStore } from '@/modules/auth/application/auth.store'
import { useRouter } from 'vue-router'
import { loginSchema } from '@/modules/auth/domain/validations/login.schema'
import { useForm, useField } from 'vee-validate'
import ErrorComponent from '@/shared/presentation/components/feedback/ErrorComponent.vue'

const visible = ref(false)
const authStore = useAuthStore()
const router = useRouter()
const showError = ref(false)
const statusCode = ref<number | undefined>()
const errorMessage = ref('')

const { handleSubmit, errors } = useForm({
  validationSchema: loginSchema,
})

const { value: email } = useField('email')
const { value: password } = useField('password')

const submit = handleSubmit(async (values) => {
  try {
    await authStore.login(values.email, values.password)
    router.push({ name: 'home' })
  } catch (error) {
    if (error instanceof AxiosError) {
      statusCode.value = error.response?.status
      errorMessage.value = error.response?.data?.message
      showError.value = true
    }
  }
})
</script>
