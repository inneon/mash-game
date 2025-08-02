<script setup lang="ts">
import { useGameStore } from "../stores/gameStore";

const gameStore = useGameStore();
</script>

<template>
  <div class="p-6 max-w-4xl mx-auto text-summer-green-800">
    <button
      type="button"
      @click="() => gameStore.startGame()"
      class="bg-summer-green-700 text-summer-green-50 p-4 w-1/2 mx-auto block font-semibold"
    >
      Start a game of MASH
    </button>
  </div>
</template>

<style scoped></style>
