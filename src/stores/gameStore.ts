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

export const useGameStore = defineStore("game", {
  state: (): { default: StoreState } => {
    return { default: { state: "setup" } };
  },
  actions: {
    startGame(gameSettings?: GameSettings) {
      if (this.default.state !== "setup") return;
      const game = gameSettings
        ? new GameModel(crypto.randomUUID(), gameSettings)
        : generateDefaultGame();
      this.default = {
        state: "populating",
        activeGame: game,
      };
    },
    createCategory(description: CategoryDescription) {
      if (this.default.state !== "populating") return;
      this.default.activeGame.createCategory(description);
    },
    addOption(option: string, categoryDescription: CategoryDescription) {
      if (this.default.state !== "populating") return;
      this.default.activeGame.addOption(option, categoryDescription);
    },
  },
});
