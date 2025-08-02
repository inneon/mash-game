import { render, screen } from "@testing-library/vue";
import { createTestingPinia } from "@pinia/testing";
import { setActivePinia } from "pinia";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import FateNumber from "./FateNumber.vue";
import { useGameStore } from "../stores/gameStore";

describe("FateNumber.vue", () => {
  it("captures the input FateNumber", async () => {
    const pinia = createTestingPinia({});
    setActivePinia(pinia);
    const gameStore = useGameStore();
    gameStore.$patch({
      default: { state: "fateNumber" },
    });
    const spy = vi.spyOn(gameStore, "chooseFateNumber");

    render(FateNumber, {
      global: {
        plugins: [pinia],
      },
    });

    const input = screen.getByPlaceholderText("Fate number");
    await userEvent.type(input, "3");

    const button = screen.getByText("Confirm");
    await userEvent.click(button);

    expect(spy).toHaveBeenCalledWith(3);
  });

  it.each(["Text", "1", "99", "5.5"])(
    "does not capture the input when the user inputs '%s'",
    async (userInput) => {
      const pinia = createTestingPinia({});
      setActivePinia(pinia);
      const gameStore = useGameStore();
      gameStore.$patch({
        default: { state: "fateNumber" },
      });
      const spy = vi.spyOn(gameStore, "chooseFateNumber");

      render(FateNumber, {
        global: {
          plugins: [pinia],
        },
      });

      const input = screen.getByPlaceholderText("Fate number");
      await userEvent.type(input, userInput);

      const button = screen.getByText("Confirm");
      await userEvent.click(button);

      expect(spy).not.toHaveBeenCalled();
    }
  );
});
