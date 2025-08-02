<script setup lang="ts">
import { useGameStore } from "../stores/gameStore";

const gameStore = useGameStore();
</script>

<template>
  <div v-if="gameStore.default.state === 'elimination'">
    <ul>
      <li
        v-for="category in gameStore.default.eliminator.currentState.categories"
        :key="category.id"
      >
        {{ category.description }}
        <ul>
          <li
            v-for="option in category.options"
            :key="option.id"
            :class="`option-${option.state}`"
          >
            {{ option.description }}
          </li>
        </ul>
      </li>
    </ul>
    <button @click="() => gameStore.step()">Step</button>
  </div>
</template>

<style scoped>
.option-highlighted {
  font-weight: bold;
}
.option-eliminated {
  text-decoration: line-through;
}
.option-chosen {
  text-decoration: underline overline;
}
</style>
