<script setup lang="ts">
import { useGameStore } from "../stores/gameStore";
import CategoryInput from "./CategoryInput.vue";

const gameStore = useGameStore();
</script>

<template>
  <div v-if="gameStore.default.state === 'populating'">
    <ul>
      <CategoryInput
        v-for="category in gameStore.default.activeGame.categories"
        :key="category.id"
        :category="category"
        :maxOptions="4"
        :onAdd="(option) => gameStore.addOption(option, category.description)"
      />
    </ul>
    <button
      v-if="gameStore.default.activeGame.isPopulated"
      type="button"
      @click="gameStore.completePopulation"
    >
      Proceed
    </button>
  </div>
</template>

<style scoped></style>
