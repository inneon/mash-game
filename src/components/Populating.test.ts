import { render, screen } from "@testing-library/vue";
import { createTestingPinia } from "@pinia/testing";
import { setActivePinia } from "pinia";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import Populating from "./Populating.vue";
import { useGameStore } from "../stores/gameStore";
import { GameModel, type Game } from "../domain/game";
import { generateDefaultGame } from "../domain";

describe("Populating.vue", () => {
  const setupPiniaWithPopulatingGame = (game: Game) => {
    const pinia = createTestingPinia({});
    setActivePinia(pinia);
    const gameStore = useGameStore();
    gameStore.$patch({
      default: { state: "populating", activeGame: game },
    });

    return { pinia, gameStore };
  };

  it("adds the option to the store", async () => {
    const { pinia, gameStore } = setupPiniaWithPopulatingGame(
      generateDefaultGame()
    );

    const spy = vi.spyOn(gameStore, "addOption");

    render(Populating, {
      global: {
        plugins: [pinia],
      },
    });

    const input = screen.getByPlaceholderText("Car option");
    await userEvent.type(input, "Ford escort");

    const button = screen.getByText("Add Car option");
    await userEvent.click(button);

    expect(spy).toHaveBeenCalledWith("Ford escort", "Car");
  });

  describe("proceed button", () => {
    it("hides the button when the game is not populated", () => {
      const { pinia } = setupPiniaWithPopulatingGame(generateDefaultGame());

      render(Populating, {
        global: {
          plugins: [pinia],
        },
      });

      const proceedButton = screen.queryByText("Proceed");

      expect(proceedButton).not.to.exist;
    });

    it("can move to getting FateNumber if the game is populated", async () => {
      const game = new GameModel(crypto.randomUUID(), {
        numberOfCategories: 2,
        numberOfOptions: 2,
      });
      game.createCategory("Car");
      game.addOption("Ford Escort", "Car");
      game.addOption("Mini", "Car");
      game.createCategory("Where to live");
      game.addOption("Mansion", "Where to live");
      game.addOption("Hut", "Where to live");

      const { pinia, gameStore } = setupPiniaWithPopulatingGame(game);
      const spy = vi.spyOn(gameStore, "completePopulation");

      render(Populating, {
        global: {
          plugins: [pinia],
        },
      });

      const proceedButton = screen.getByText("Proceed");
      await userEvent.click(proceedButton);

      expect(spy).toBeCalled();
    });
  });
});
