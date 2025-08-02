<script setup lang="ts">
import Elimination from "./components/Elimination.vue";
import FateNumber from "./components/FateNumber.vue";
import Landing from "./components/Landing.vue";
import Populating from "./components/Populating.vue";
import Results from "./components/Results.vue";
import { useGameStore } from "./stores/gameStore";

const gameStore = useGameStore();
</script>

<template>
  <Landing v-if="gameStore.default.state === 'setup'" />
  <Populating v-if="gameStore.default.state === 'populating'" />
  <FateNumber v-if="gameStore.default.state === 'fateNumber'" />
  <Elimination v-if="gameStore.default.state === 'elimination'" />
  <Results v-if="gameStore.default.state === 'results'" />
</template>

<style scoped></style>
