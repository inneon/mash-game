<script setup lang="ts">
import { useGameStore } from "../stores/gameStore";

const gameStore = useGameStore();
</script>

<template>
  <div
    v-if="gameStore.default.state === 'results'"
    class="p-6 max-w-4xl mx-auto text-summer-green-800"
  >
    <div
      v-for="result in gameStore.default.results"
      :key="result.category"
      class="bg-summer-green-100 mb-8 shadow p-8"
    >
      <h2 class="text-xl font-semibold mb-4">{{ result.category }}</h2>
      <div class="grid grid-cols-2 md:grid-cols-2 gap-4">
        {{ result.option }}
      </div>
    </div>
  </div>
</template>

<style scoped></style>
