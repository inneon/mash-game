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

export class Category {
  readonly id: string;
  readonly description: string;
  readonly options: Option[] = [];
  constructor(id: string, description: string) {
    if (!id.trim()) throw Error("id cannot be empty");
    if (!description.trim()) throw Error("description cannot be empty");
    this.id = id;
    this.description = description;
  }
}

export class Game {
  readonly id;
  readonly categories: Category[] = [];
  constructor(id: string) {
    if (!id.trim()) throw Error("id cannot be empty");
    this.id = id;
  }
}
