// stores/gameStore.ts
import { defineStore } from "pinia";
import { Game } from "../domain";
import type { CategoryDescription } from "../domain/game";

export const useGameStore = defineStore("game", {
  state: () => ({
    activeGame: new Game(crypto.randomUUID(), {
      numberOfCategories: 4,
      numberOfOptions: 4,
    }),
  }),
  actions: {
    createCategory(description: CategoryDescription) {
      this.activeGame.createCategory(description);
    },
    addOption(option: string, categoryDescription: CategoryDescription) {
      this.activeGame.addOption(option, categoryDescription);
    },
  },
});
