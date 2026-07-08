<template>
  <v-dialog v-model="isOpen" max-width="560" persistent>
    <v-card class="user-dialog" rounded="xl">
      <div class="dialog-header">
        <div class="header-title">
          <v-avatar class="header-icon" size="42">
            <v-icon>{{ headerIcon }}</v-icon>
          </v-avatar>
          <div>
            <h3 class="text-h6 font-weight-semibold">{{ title }}</h3>
            <p class="text-caption text-medium-emphasis">
              {{ subtitle }}
            </p>
          </div>
        </div>
        <v-btn icon="mdi-close" variant="text" density="comfortable" @click="emitClose" />
      </div>

      <v-divider />

      <v-card-text class="dialog-body">
        <v-form @submit.prevent="submit">
          <v-row dense>
            <v-col cols="12">
              <span class="section-title">Identificacao</span>
            </v-col>

            <v-col cols="12">
              <v-text-field
                v-model="name"
                :error-messages="errors.name"
                label="Nome completo"
                prepend-inner-icon="mdi-account-outline"
                variant="outlined"
                required
                clearable
              />
            </v-col>

            <v-col cols="12">
              <v-text-field
                v-model="email"
                :error-messages="errors.email"
                label="E-mail"
                prepend-inner-icon="mdi-email-outline"
                variant="outlined"
                required
                clearable
              />
            </v-col>

            <v-col cols="12">
              <v-text-field
                v-model="password"
                :error-messages="errors.password"
                :label="passwordLabel"
                prepend-inner-icon="mdi-lock-outline"
                :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
                :type="showPassword ? 'text' : 'password'"
                variant="outlined"
                :required="isCreateMode"
                @click:append-inner="showPassword = !showPassword"
              />
            </v-col>
          </v-row>

          <v-divider class="mt-2" />

          <v-card-actions class="dialog-actions">
            <v-btn variant="text" color="grey" @click="emitClose">
              Cancelar
            </v-btn>
            <v-btn
              color="primary"
              type="submit"
              variant="flat"
              :prepend-icon="submitIcon"
              :loading="loading"
              :disabled="loading"
            >
              {{ submitLabel }}
            </v-btn>
          </v-card-actions>
        </v-form>
      </v-card-text>
    </v-card>

    <ErrorComponent
      v-model:open="showError"
      :statusCode="statusCode"
      :message="errorMessage"
    />
  </v-dialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useForm, useField } from 'vee-validate'
import { storeToRefs } from 'pinia'
import { AxiosError } from 'axios'
import { useUsersStore } from '@/modules/users/application/user.store'
import type {
  CreateUserInterface,
  UsersInterface,
} from '@/modules/users/domain/types/user.types'
import {
  userEditSchema,
  userSchema,
} from '@/modules/users/domain/validations/user.schema'
import ErrorComponent from '@/shared/presentation/components/feedback/ErrorComponent.vue'

type FormMode = 'create' | 'edit'
type UserFormValues = CreateUserInterface

const props = defineProps<{
  open: boolean
  mode: FormMode
  user?: UsersInterface | null
}>()

const emit = defineEmits<{ 'update:open': [value: boolean] }>()

const usersStore = useUsersStore()
const { loading } = storeToRefs(usersStore)

const showError = ref(false)
const statusCode = ref<number | undefined>()
const errorMessage = ref('')
const showPassword = ref(false)

const isCreateMode = computed(() => props.mode === 'create')
const validationSchema = computed(() =>
  isCreateMode.value ? userSchema : userEditSchema,
)

const title = computed(() =>
  isCreateMode.value ? 'Cadastrar usuario' : 'Editar usuario',
)
const subtitle = computed(() =>
  isCreateMode.value
    ? 'Preencha os dados para criar um novo acesso ao sistema'
    : 'Atualize os dados do acesso selecionado',
)
const headerIcon = computed(() =>
  isCreateMode.value ? 'mdi-account-cog-outline' : 'mdi-account-edit-outline',
)
const submitLabel = computed(() =>
  isCreateMode.value ? 'Cadastrar usuario' : 'Salvar alteracoes',
)
const submitIcon = computed(() =>
  isCreateMode.value ? 'mdi-content-save-outline' : 'mdi-check-outline',
)
const passwordLabel = computed(() =>
  isCreateMode.value ? 'Senha' : 'Nova senha (opcional)',
)

const isOpen = computed({
  get: () => props.open,
  set: (value) => emit('update:open', value),
})

const { handleSubmit, errors, resetForm } = useForm<UserFormValues>({
  validationSchema,
  initialValues: {
    name: '',
    email: '',
    password: '',
  },
})

const { value: name } = useField<string>('name')
const { value: email } = useField<string>('email')
const { value: password } = useField<string>('password')

watch(
  () => [props.open, props.mode, props.user] as const,
  ([open]) => {
    if (!open) return

    resetForm({
      values: {
        name: props.user?.name ?? '',
        email: props.user?.email ?? '',
        password: '',
      },
    })
    showPassword.value = false
  },
  { immediate: true },
)

const submit = handleSubmit(async (values) => {
  try {
    if (isCreateMode.value) {
      await usersStore.createUser({
        name: values.name,
        email: values.email,
        password: values.password,
      })
    } else if (props.user) {
      await usersStore.updateUser(props.user.id, {
        name: values.name,
        email: values.email,
        ...(values.password ? { password: values.password } : {}),
      })
    }

    emitClose()
  } catch (error) {
    if (error instanceof AxiosError) {
      statusCode.value = error.response?.status
      errorMessage.value = error.response?.data?.message ?? 'Erro desconhecido'
      showError.value = true
    }
  }
})

function emitClose() {
  isOpen.value = false
}
</script>

<style scoped>
.user-dialog {
  background: linear-gradient(
    180deg,
    rgba(248, 250, 252, 1) 0%,
    rgba(255, 255, 255, 1) 100%
  );
}

.dialog-header {
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.dialog-body {
  padding: 24px;
}

.section-title {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: rgba(100, 116, 139, 1);
}

.dialog-actions {
  padding: 16px 0 0;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.header-title {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  flex: 1;
}

.header-title h3,
.header-title p {
  word-break: break-word;
  overflow-wrap: break-word;
}

.header-icon {
  flex-shrink: 0;
  color: #2563eb;
  background: color-mix(in srgb, #2563eb 10%, #ffffff);
  border: 1px solid color-mix(in srgb, #2563eb 24%, #dbe5f2);
}

:deep(.v-field) {
  border-radius: 10px;
  background-color: #ffffff;
}

:deep(.v-field.v-field--focused) {
  box-shadow: 0 0 0 3px color-mix(in srgb, #2563eb 14%, transparent);
}
</style>
