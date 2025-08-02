import { render, screen } from "@testing-library/vue";
import { createTestingPinia } from "@pinia/testing";
import { setActivePinia } from "pinia";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import Elimination from "./Elimination.vue";
import { useGameStore } from "../stores/gameStore";
import { Eliminator, FateNumber } from "../domain";

describe("Elimination.vue", () => {
  const setupPiniaWithEliminatingGame = (eliminator?: Eliminator) => {
    const defaultEliminator = new Eliminator(
      [
        {
          id: "e1edb18e-4375-4896-9614-074a4a65d2a8",
          description: "What you'll drive",
          options: [
            {
              id: "23d7deee-fb6e-41f4-9016-0982fbb994bc",
              description: "Ford Escort",
            },
            {
              id: "1a4a4a83-8e12-4bf9-a5f3-1dc1dd0f81f2",
              description: "Mini",
            },
          ],
        },
        {
          id: "e1edb18e-4375-4896-9614-074a4a65d2a8",
          description: "Where you'll live",
          options: [
            {
              id: "23d7deee-fb6e-41f4-9016-0982fbb994bc",
              description: "Mansion",
            },
            {
              id: "1a4a4a83-8e12-4bf9-a5f3-1dc1dd0f81f2",
              description: "Apartment",
            },
          ],
        },
      ],
      new FateNumber(3)
    );
    const pinia = createTestingPinia({ stubActions: false });
    setActivePinia(pinia);
    const gameStore = useGameStore();
    gameStore.$patch({
      default: {
        state: "elimination",
        eliminator: eliminator ?? defaultEliminator,
      },
    });

    return { pinia, gameStore };
  };

  it("Does a tick if step is pressed", async () => {
    const { pinia, gameStore } = setupPiniaWithEliminatingGame();

    const spy = vi.spyOn(gameStore, "step");

    render(Elimination, {
      global: {
        plugins: [pinia],
      },
    });

    const button = screen.getByText("Step");
    await userEvent.click(button);

    expect(spy).toHaveBeenCalled();
  });

  it("shows the current highlighted item", async () => {
    const { pinia } = setupPiniaWithEliminatingGame();

    render(Elimination, {
      global: {
        plugins: [pinia],
      },
    });

    const button = screen.getByText("Step");
    await userEvent.click(button);
    const ford = screen.getByText("Ford Escort");
    expect(ford.getAttribute("class")).toContain("option-highlighted");
  });

  it("shows an eliminated item", async () => {
    const { pinia } = setupPiniaWithEliminatingGame();

    render(Elimination, {
      global: {
        plugins: [pinia],
      },
    });

    const button = screen.getByText("Step");
    await userEvent.click(button);
    await userEvent.click(button);
    await userEvent.click(button);

    const ford = screen.getByText("Mansion");
    expect(ford.getAttribute("class")).toContain("option-eliminated");
  });

  it("shows an chosen item", async () => {
    const { pinia } = setupPiniaWithEliminatingGame();

    render(Elimination, {
      global: {
        plugins: [pinia],
      },
    });

    const button = screen.getByText("Step");
    await userEvent.click(button);
    await userEvent.click(button);
    await userEvent.click(button);

    const ford = screen.getByText("Apartment");
    expect(ford.getAttribute("class")).toContain("option-chosen");
  });
});
