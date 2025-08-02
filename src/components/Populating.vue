<script setup lang="ts">
import { useGameStore } from "../stores/gameStore";
import CategoryInput from "./CategoryInput.vue";

const gameStore = useGameStore();
</script>

<template>
  <div
    v-if="gameStore.default.state === 'populating'"
    class="p-6 max-w-4xl mx-auto text-summer-green-800"
  >
    <CategoryInput
      v-for="category in gameStore.default.activeGame.categories"
      :key="category.id"
      :category="category"
      :maxOptions="4"
      :onAdd="(option) => gameStore.addOption(option, category.description)"
    />
    <button
      v-if="gameStore.default.activeGame.isPopulated"
      type="button"
      class="bg-summer-green-700 text-summer-green-50 p-4 w-1/2 mx-auto block"
      @click="gameStore.completePopulation"
    >
      Proceed
    </button>
  </div>
</template>

<style scoped></style>
