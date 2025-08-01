// stores/gameStore.ts
import { defineStore } from "pinia";
import { type Game, generateDefaultGame } from "../domain";
import type { CategoryDescription, GameSettings } from "../domain";
import { GameModel } from "../domain/game";

type StoreState =
  | {
      state: "setup";
    }
  | {
      state: "populating";
      activeGame: Game;
    };

const initial: { a: StoreState } = { a: { state: "setup" } };

export const useGameStore = defineStore("game", {
  state: () => initial,
  actions: {
    startGame(gameSettings?: GameSettings) {
      if (this.a.state !== "setup") return;
      const game = gameSettings
        ? new GameModel(crypto.randomUUID(), gameSettings)
        : generateDefaultGame();
      this.a = {
        state: "populating",
        activeGame: game,
      };
    },
    createCategory(description: CategoryDescription) {
      if (this.a.state !== "populating") return;
      this.a.activeGame.createCategory(description);
    },
    addOption(option: string, categoryDescription: CategoryDescription) {
      if (this.a.state !== "populating") return;
      this.a.activeGame.addOption(option, categoryDescription);
    },
  },
});
