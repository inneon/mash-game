<script setup lang="ts">
import { useGameStore } from "../stores/gameStore";
import CategoryInput from "./CategoryInput.vue";

const gameStore = useGameStore();
</script>

<template>
  <div v-if="gameStore.a.state === 'populating'">
    <ul>
      <CategoryInput
        v-for="category in gameStore.a.activeGame.categories"
        :key="category.id"
        :category="category"
        :maxOptions="4"
        :onAdd="(option) => gameStore.addOption(option, category.description)"
      />
    </ul>
    <button v-if="gameStore.a.activeGame.isPopulated">Proceed</button>
  </div>
</template>

<style scoped></style>
