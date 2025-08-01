<script setup lang="ts">
import { useGameStore } from "../stores/gameStore";

const gameStore = useGameStore();
</script>

<template>
  <div class="card">
    <button type="button" @click="() => gameStore.startGame()">
      Start a game of MASH
    </button>
  </div>
</template>

<style scoped></style>
