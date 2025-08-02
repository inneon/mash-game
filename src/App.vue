<script setup lang="ts">
import FateNumber from "./components/FateNumber.vue";
import Landing from "./components/Landing.vue";
import Populating from "./components/Populating.vue";
import { useGameStore } from "./stores/gameStore";

const gameStore = useGameStore();
</script>

<template>
  <Landing v-if="gameStore.default.state === 'setup'" />
  <Populating v-if="gameStore.default.state === 'populating'" />
  <FateNumber v-if="gameStore.default.state === 'fateNumber'" />
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
</style>
