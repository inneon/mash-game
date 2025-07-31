import { render, screen } from "@testing-library/vue";
import { createTestingPinia } from "@pinia/testing";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import Populating from "./Populating.vue";
import { useGameStore } from "../stores/gameStore";

describe("Populating.vue", () => {
  it("Adds the option to the store", async () => {
    const pinia = createTestingPinia({
      stubActions: false,
    });

    const gameStore = useGameStore();
    gameStore.startGame();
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
});
