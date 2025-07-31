<script setup lang="ts">
import { useGameStore } from "../stores/gameStore";
import CategoryInput from "./CategoryInput.vue";

const gameStore = useGameStore();
</script>

<template>
  <ul v-if="gameStore.a.state === 'populating'">
    <CategoryInput
      v-for="category in gameStore.a.activeGame.categories"
      :key="category.id"
      :category="category"
      :maxOptions="4"
      :onAdd="(option) => gameStore.addOption(option, category.description)"
    />
  </ul>
</template>

<style scoped></style>
