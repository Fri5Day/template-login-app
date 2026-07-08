# Template Login App

Frontend Vue 3 para consumir a API do template de login.

## Stack

- Vue 3
- Vite
- TypeScript
- Pinia
- Vue Router
- Vuetify
- Axios
- Vee Validate + Yup

## O Que Ja Existe

- Tela de login
- Guarda de rotas no Vue Router
- Store de autenticacao
- `checkAuth` usando `GET /auth/me`
- Logout
- Listagem de usuarios
- Cadastro de usuarios
- Edicao de usuarios
- Exclusao com confirmacao
- Formulario reutilizavel para criar/editar usuarios
- Tratamento visual de erros via `ErrorComponent`

## Variaveis De Ambiente

Crie um arquivo `.env` na pasta `app`:

```env
VITE_API_URL=http://localhost:3000
```

Tambem existe um `.env.example` com esse valor.

## Instalar Dependencias

```bash
npm install
```

## Rodar Em Desenvolvimento

```bash
npm run dev
```

Padrao:

```txt
http://localhost:5173
```

Se quiser fixar host:

```bash
npm run dev -- --host 127.0.0.1
```

## Build

```bash
npm run build
```

Esse comando roda:

- type-check com `vue-tsc`
- build de producao com Vite

## Lint

```bash
npm run lint
```

## Login De Teste

Se o banco atual tiver o usuario criado:

```txt
email: teste@teste.com
senha: Senha@123
```

## Rotas Do Frontend

```txt
/login
/
/usuarios
```

Rotas dentro do layout principal exigem autenticacao:

```ts
meta: { requiresAuth: true }
```

## Componentes Principais

```txt
src/modules/auth/presentation/views/LoginView.vue
src/modules/users/presentation/views/UsersView.vue
src/modules/users/presentation/components/UserFormDialog.vue
src/modules/users/presentation/components/UserCardComponent.vue
```

`UserFormDialog.vue` trabalha em dois modos:

```vue
<UserFormDialog mode="create" />
<UserFormDialog mode="edit" :user="selectedUser" />
```

No modo `edit`, senha e opcional. Se ficar vazia, nao e enviada para a API.

## Cadastro Publico Ou Restrito

O backend ainda pode seguir dois caminhos:

- cadastro publico;
- cadastro restrito a usuario logado/admin.

Se o cadastro for publico, o frontend pode ganhar uma tela `/register`.

Se o cadastro for restrito, mantenha a criacao de usuario dentro da tela `/usuarios`, acessivel so depois do login.

## Observacoes

- Erros `401` redirecionam para `/login` no interceptor do Axios.
- O logo/tela de login ainda pode ser customizado para a identidade do projeto.
