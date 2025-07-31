<script setup lang="ts">
import { ref } from "vue";
import type { Category } from "../domain";

export interface CategoryInputProps { category: Category; maxOptions: number; onAdd: (option: string) => void }; 

const props = defineProps<CategoryInputProps>();

const input = ref("")

const onClick = () => {
    props.onAdd(input.value)
    input.value = ""
}

</script>

<template>
  <div>
    {{ category.description }}
    <ul>
      <li v-for="option in category.options" :key="option.id">
        {{ option.description }}
      </li>
    </ul>
    <div v-if="category.options.length !== maxOptions">
        <input v-model="input" :placeholder="`${category.description} option`"></input>
        <button type="button" @click="onClick">Add {{category.description}} option</button>
    </div>
  </div>
</template>
