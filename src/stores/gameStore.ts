// stores/gameStore.ts
import { defineStore } from "pinia";
import {
  type Game,
  generateDefaultGame,
  GameModel,
  FateNumber,
} from "../domain";
import {
  Eliminator,
  type CategoryDescription,
  type GameSettings,
} from "../domain";

type StoreState =
  | {
      state: "setup";
    }
  | {
      state: "populating";
      activeGame: Game;
    }
  | {
      state: "fateNumber";
      activeGame: Game;
    }
  | { state: "elimination"; eliminator: Eliminator }
  | {
      state: "results";
      results: { category: CategoryDescription; option: string }[];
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
    completePopulation() {
      if (this.default.state !== "populating") return;
      this.default = {
        state: "fateNumber",
        activeGame: this.default.activeGame,
      };
    },
    chooseFateNumber(value: number) {
      if (this.default.state !== "fateNumber") return;
      const fateNumber = new FateNumber(value);
      this.default = {
        state: "elimination",
        eliminator: new Eliminator(
          this.default.activeGame.categories,
          fateNumber
        ),
      };
    },
    step() {
      if (this.default.state !== "elimination") return;

      this.default.eliminator.tick();
    },
    finish() {
      if (this.default.state !== "elimination") return;

      this.default = {
        state: "results",
        results: this.default.eliminator.currentState.categories.map(
          (category) => {
            return {
              category: category.description,
              option: category.options.filter(
                ({ state }) => state === "chosen"
              )[0].description,
            };
          }
        ),
      };
    },
  },
});
