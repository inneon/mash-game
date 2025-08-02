<script setup lang="ts">
import { useGameStore } from "../stores/gameStore";

const gameStore = useGameStore();
</script>

<template>
  <div
    v-if="gameStore.default.state === 'elimination'"
    class="p-6 max-w-4xl mx-auto text-summer-green-800"
  >
    <div
      v-for="category in gameStore.default.eliminator.currentState.categories"
      :key="category.id"
      class="bg-summer-green-100 mb-8 shadow p-8"
    >
      <h2 class="text-xl font-semibold mb-4">{{ category.description }}</h2>
      <div class="grid grid-cols-2 md:grid-cols-2 gap-4">
        <div
          v-for="option in category.options"
          :key="option.id"
          :class="[
            'bg-summer-green-200 border rounded shadow p-4 text-center',
            option.state === 'eliminated'
              ? 'line-through opacity-50 option-eliminated'
              : '',
            option.state === 'highlighted'
              ? 'font-bold option-highlighted'
              : '',
            option.state === 'chosen'
              ? 'bg-summer-green-300 font-semibold option-chosen'
              : '',
          ]"
        >
          {{ option.description }}
        </div>
      </div>
    </div>
    <button
      v-if="gameStore.default.eliminator.currentState.state === 'unchosen'"
      @click="() => gameStore.step()"
      class="bg-summer-green-700 text-summer-green-50 p-4 w-1/2 mx-auto block"
    >
      Step
    </button>
    <button
      v-if="gameStore.default.eliminator.currentState.state === 'chosen'"
      @click="() => gameStore.finish()"
      class="bg-summer-green-700 text-summer-green-50 p-4 w-1/2 mx-auto block"
    >
      Results
    </button>
  </div>
</template>

<style scoped></style>
