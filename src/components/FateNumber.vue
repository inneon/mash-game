<script setup lang="ts">
import { ref } from "vue";
import { useGameStore } from "../stores/gameStore";
import { maxFateNumber, minFateNumber } from "../domain/fateNumber";

const gameStore = useGameStore();

const input = ref(0);

const valid = () => {
  if (input.value < minFateNumber) return false;
  if (input.value > maxFateNumber) return false;
  if (input.value !== Math.round(input.value)) return false;
  return true;
};
</script>

<template>
  <div v-if="gameStore.default.state === 'fateNumber'">
    <input type="number" placeholder="Fate number" v-model.number="input" />
    <button
      type="button"
      :disabled="!valid()"
      @click="() => gameStore.chooseFateNumber(input)"
    >
      Confirm
    </button>
  </div>
</template>

<style scoped></style>
