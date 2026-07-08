<template>
  <v-empty-state
    image="https://cdn.vuetifyjs.com/docs/images/components/v-empty-state/astro-dog.svg"
    text-width="400"
  >
    <template v-slot:media>
      <v-img class="mb-8"></v-img>
    </template>

    <template v-slot:title>
      <div class="text-title-large text-high-emphasis">Error 404</div>
    </template>

    <template v-slot:text>
      <div class="text-body-large">
        A página que você está procurando não foi encontrada. Por favor,
        verifique o endereço e tente novamente.
      </div>
    </template>

    <template v-slot:actions>
      <v-btn color="primary" @click="$router.push('/')"
        >Voltar para a Home</v-btn
      >
    </template>
  </v-empty-state>
</template>
