export class Option {
  readonly id: string;
  readonly description: string;
  constructor(id: string, description: string) {
    if (!id.trim()) throw Error("id cannot be empty");
    if (!description.trim()) throw Error("description cannot be empty");
    this.id = id;
    this.description = description;
  }
}

export type CategoryDescription = "Where to live" | "Life partner" | "Car";

export class Category {
  readonly id: string;
  readonly description: string;
  readonly _options: Option[] = [];
  constructor(id: string, description: CategoryDescription) {
    if (!id.trim()) throw Error("id cannot be empty");
    if (!description.trim()) throw Error("description cannot be empty");
    this.id = id;
    this.description = description;
  }

  get options(): readonly Option[] {
    return this._options;
  }
}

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
      new Category(crypto.randomUUID(), categoryDescription)
    );
  }

  addOption(option: string, categoryDescription: CategoryDescription) {
    const category = this._categories.find(
      ({ description }) => description === categoryDescription
    );
    if (!category) {
      throw Error(`Category '${categoryDescription}' has not been added`);
    }

    if (category._options.some(({ description }) => option === description)) {
      throw Error(
        `Option '${option}' has already been added to category '${categoryDescription}'`
      );
    }

    if (category._options.length === this.gameSettings.numberOfOptions) {
      throw Error(
        `All options in category '${categoryDescription}' have already been added`
      );
    }
    category._options.push(new Option(crypto.randomUUID(), option));
  }
}
