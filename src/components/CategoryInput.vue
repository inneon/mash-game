<script setup lang="ts">
import { ref } from "vue";
import type { Category } from "../domain";

export interface CategoryInputProps {
  category: Category;
  maxOptions: number;
  onAdd: (option: string) => void;
}

const props = defineProps<CategoryInputProps>();

const input = ref("");

const onClick = () => {
  props.onAdd(input.value);
  input.value = "";
};
</script>

<template>
  <div class="bg-summer-green-100 mb-8 shadow p-8">
    <h2 class="text-xl font-semibold mb-4">{{ category.description }}</h2>

    <div class="grid grid-cols-2 md:grid-cols-2 gap-4">
      <div
        v-for="option in category.options"
        :key="option.id"
        class="bg-summer-green-200 border rounded shadow p-4 text-center"
      >
        {{ option.description }}
      </div>
    </div>

    <div
      v-if="category.options.length !== maxOptions"
      class="grid grid-cols-2 md:grid-cols-2 gap-4 mt-4"
    >
      <input
        v-model="input"
        :placeholder="`${category.description} option`"
        class="text-center"
      />
      <button
        type="button"
        @click="onClick"
        class="bg-summer-green-700 text-summer-green-50 p-4"
      >
        Add {{ category.description }} option
      </button>
    </div>
  </div>
</template>
