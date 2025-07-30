<script setup lang="ts">
import HelloWorld from "./components/HelloWorld.vue";
import { useGameStore } from "./stores/gameStore";

const gameStore = useGameStore();

function addExampleCategory() {
  gameStore.createCategory("Where to live");
  gameStore.addOption("Mansion", "Where to live");
  gameStore.addOption("Shack", "Where to live");
}
</script>

<template>
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
    </a>
  </div>
  <HelloWorld msg="Vite + Vue" />

  <button @click="addExampleCategory">Add Category</button>
  <ul>
    <li v-for="category in gameStore.activeGame.categories" :key="category.id">
      {{ category.description }}
      <ul>
        <li v-for="option in category.options" :key="option.id">
          {{ option.description }}
        </li>
      </ul>
    </li>
  </ul>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
