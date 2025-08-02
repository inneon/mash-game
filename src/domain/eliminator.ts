import type { FateNumber } from "./fateNumber";
import type { Category, CategoryDescription } from "./option";

export interface EliminationState {
  categories: {
    description: CategoryDescription;
    id: string;
    state: "unchosen" | "chosen";
    options: {
      description: string;
      id: string;
      state: "unchosen" | "chosen" | "eliminated" | "highlighted";
    }[];
  }[];
  state: "unchosen" | "chosen";
}

export class Eliminator {
  private _state: EliminationState;
  private _pointer: { optionIndex: number; categoryIndex: number };
  private readonly _fateNumber: number;
  private _fateCountdown: number;

  constructor(categories: readonly Category[], fateNumber: FateNumber) {
    const mappedCategories: EliminationState["categories"] = categories.map(
      ({ id, description, options }) => ({
        id,
        description,
        state: "unchosen",
        options: options.map(({ id, description }) => ({
          id,
          description,
          state: "unchosen",
        })),
      })
    );
    this._state = {
      categories: mappedCategories,
      state: "unchosen",
    };

    const categoryIndex = categories.length - 1;
    const optionIndex = categories[categoryIndex].options.length - 1;
    this._pointer = { optionIndex, categoryIndex };

    this._fateNumber = fateNumber.value;
    this._fateCountdown = fateNumber.value;
  }

  get currentState(): EliminationState {
    // future possible work - clone this or make it readonly in some way so that there cannot be invalid states
    return this._state;
  }

  private get currentCategory() {
    return this._state.categories[this._pointer.categoryIndex];
  }

  private get currentOption() {
    return this.currentCategory.options[this._pointer.optionIndex];
  }

  tick() {
    if (this.currentOption.state === "highlighted")
      this.currentOption.state = "unchosen";

    this.movePointer();
    this._fateCountdown =
      this._fateCountdown === 0
        ? this._fateNumber - 1
        : this._fateCountdown - 1;

    if (this._fateCountdown === 0) {
      this.currentOption.state = "eliminated";

      const unchosenOptions = this.currentCategory.options.filter(
        ({ state }) => state === "unchosen"
      );
      if (unchosenOptions.length === 1) {
        unchosenOptions[0].state = "chosen";
        this.currentCategory.state = "chosen";

        const unchosenCategories = this._state.categories.filter(
          ({ state }) => state === "unchosen"
        );
        if (unchosenCategories.length === 0) {
          this._state.state = "chosen";
        }
      }
    } else {
      this.currentOption.state = "highlighted";
    }
  }

  private movePointer() {
    const { categoryIndex, optionIndex } = this._pointer;
    let nextOptionIndex = optionIndex + 1;
    let nextCategoryIndex = categoryIndex;
    if (nextOptionIndex === this.currentCategory.options.length) {
      nextOptionIndex = 0;

      nextCategoryIndex = categoryIndex + 1;

      if (nextCategoryIndex === this._state.categories.length) {
        nextCategoryIndex = 0;
      }
    }
    this._pointer = {
      categoryIndex: nextCategoryIndex,
      optionIndex: nextOptionIndex,
    };

    if (
      this.currentOption.state === "eliminated" ||
      this.currentOption.state === "chosen"
    ) {
      this.movePointer();
    }

    return this._pointer;
  }
}
