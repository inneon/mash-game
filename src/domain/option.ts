export interface Option {
  readonly id: string;
  readonly description: string;
}

export class OptionModel implements Option {
  readonly id: string;
  readonly description: string;
  constructor(id: string, description: string) {
    if (!id.trim()) throw Error("id cannot be empty");
    if (!description.trim()) throw Error("description cannot be empty");
    this.id = id;
    this.description = description;
  }
}

export type CategoryDescription =
  | "Where you'll live"
  | "Your pet"
  | "What you'll drive";

export interface Category {
  readonly id: string;
  readonly description: CategoryDescription;
  readonly options: readonly Option[];
}

export class CategoryModel implements Category {
  readonly id: string;
  readonly description: CategoryDescription;
  private readonly _options: OptionModel[] = [];
  private readonly _maxOptions: number;
  constructor(
    id: string,
    description: CategoryDescription,
    maxOptions: number
  ) {
    if (!id.trim()) throw Error("id cannot be empty");
    if (!description.trim()) throw Error("description cannot be empty");
    this.id = id;
    this.description = description;
    this._maxOptions = maxOptions;
  }

  get options(): readonly Option[] {
    return this._options;
  }

  get isPopulated(): boolean {
    return this.options.length === this._maxOptions;
  }

  addOption(option: OptionModel) {
    if (
      this.options.some(({ description }) => option.description === description)
    ) {
      throw Error(
        `Option '${option.description}' has already been added to category '${this.description}'`
      );
    }

    if (this.isPopulated) {
      throw Error(
        `All options in category '${this.description}' have already been added`
      );
    }

    this._options.push(option);
  }
}
