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
  <div
    v-if="gameStore.default.state === 'fateNumber'"
    class="bg-summer-green-100 mb-8 shadow p-8 mt-8 max-w-4xl mx-auto"
  >
    <h2 class="text-xl font-semibold mb-4">Select your fate number</h2>
    <div class="grid grid-cols-2 md:grid-cols-2 gap-4">
      <input
        type="number"
        placeholder="Fate number"
        class="text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        v-model.number="input"
      />
      <button
        type="button"
        :disabled="!valid()"
        class="bg-summer-green-700 text-summer-green-50 p-4 disabled:bg-summer-green-300 disabled:text-summer-green-100 disabled:cursor-not-allowed"
        @click="() => gameStore.chooseFateNumber(input)"
      >
        Confirm
      </button>
    </div>
  </div>
</template>

<style scoped></style>
