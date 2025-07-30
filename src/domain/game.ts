import { Category, Option } from "./option";
import type { CategoryDescription } from "./option";

export interface GameSettings {
  numberOfCategories: number;
  numberOfOptions: number;
}

export class Game {
  readonly id;
  readonly _categories: Category[] = [];
  private readonly gameSettings;
  constructor(id: string, gameSettings: GameSettings) {
    if (!id.trim()) throw Error("id cannot be empty");
    this.id = id;
    this.gameSettings = gameSettings;
  }

  get categories(): readonly Category[] {
    return this._categories;
  }

  createCategory(categoryDescription: CategoryDescription) {
    if (
      this._categories.some(
        (category) => category.description === categoryDescription
      )
    ) {
      throw Error(`Category '${categoryDescription}' has already been added`);
    }

    if (this._categories.length === this.gameSettings.numberOfCategories) {
      throw Error("All categories have already been added");
    }

    this._categories.push(
      new Category(
        crypto.randomUUID(),
        categoryDescription,
        this.gameSettings.numberOfOptions
      )
    );
  }

  addOption(option: string, categoryDescription: CategoryDescription) {
    const category = this._categories.find(
      ({ description }) => description === categoryDescription
    );
    if (!category) {
      throw Error(`Category '${categoryDescription}' has not been added`);
    }

    category.addOption(new Option(crypto.randomUUID(), option));
  }
}
