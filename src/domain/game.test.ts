import { describe, it, expect } from "vitest";
import { Category, Game, Option, type GameSettings } from "./game";

describe("Option", () => {
  describe("constructor", () => {
    it("will not accept an empty id", () => {
      expect(() => new Option("", "Mansion")).toThrow("id cannot be empty");
    });

    it("will not accept a whitespace id", () => {
      expect(() => new Option("    ", "Mansion")).toThrow("id cannot be empty");
    });

    it("will not accept an empty description", () => {
      expect(
        () => new Option("10be7d73-642f-448a-aca4-d950b284f78", "")
      ).toThrow("description cannot be empty");
    });

    it("will not accept a whitespace description", () => {
      expect(
        () => new Option("10be7d73-642f-448a-aca4-d950b284f78", "    ")
      ).toThrow("description cannot be empty");
    });

    it("can construct an Option", () => {
      const actual = new Option(
        "10be7d73-642f-448a-aca4-d950b284f789",
        "Mansion"
      );

      expect(actual.description).toBe("Mansion");
      expect(actual.id).toBe("10be7d73-642f-448a-aca4-d950b284f789");
    });
  });
});

describe("Category", () => {
  describe("constructor", () => {
    it("will not accept an empty id", () => {
      expect(() => new Category("", "Where to live")).toThrow(
        "id cannot be empty"
      );
    });

    it("will not accept a whitespace id", () => {
      expect(() => new Category("    ", "Where to live")).toThrow(
        "id cannot be empty"
      );
    });

    it("can construct a category", () => {
      const actual = new Category(
        "0e39d8a0-e2f3-4a3c-b40a-83448a26adef",
        "Where to live"
      );

      expect(actual.id).toBe("0e39d8a0-e2f3-4a3c-b40a-83448a26adef");
      expect(actual.description).toBe("Where to live");
      expect(actual._options).toStrictEqual([]);
    });
  });
});

describe("Game", () => {
  const buildGameSettings = (
    overrides: Partial<GameSettings> = {}
  ): GameSettings => {
    return {
      numberOfCategories: 4,
      numberOfOptions: 4,
      ...overrides,
    };
  };
  describe("constructor", () => {
    it("constructs a new Game", () => {
      const actual = new Game(
        "2e39e77a-f901-4da9-ac45-c31c1b6cc3ed",
        buildGameSettings()
      );

      expect(actual.id).toBe("2e39e77a-f901-4da9-ac45-c31c1b6cc3ed");
      expect(actual.categories).toStrictEqual([]);
    });

    it("will not accept an empty id", () => {
      expect(() => new Game("", buildGameSettings())).toThrow(
        "id cannot be empty"
      );
    });

    it("will not accept a whitespace id", () => {
      expect(() => new Game("   ", buildGameSettings())).toThrow(
        "id cannot be empty"
      );
    });
  });

  describe("adding categories", () => {
    it("can add a category to a new game", () => {
      const game = new Game(
        "a9d21ed1-06d0-419c-ba43-a54b3f2d4693",
        buildGameSettings()
      );

      game.createCategory("Where to live");

      expect(game.categories[0].description).toBe("Where to live");
    });

    it("rejects adding the same category twice", () => {
      const game = new Game(
        "a9d21ed1-06d0-419c-ba43-a54b3f2d4693",
        buildGameSettings()
      );

      game.createCategory("Where to live");

      expect(() => game.createCategory("Where to live")).toThrow(
        "Category 'Where to live' has already been added"
      );
    });

    it("rejects adding too many categories", () => {
      const game = new Game(
        "a9d21ed1-06d0-419c-ba43-a54b3f2d4693",
        buildGameSettings({ numberOfCategories: 1 })
      );

      game.createCategory("Where to live");

      expect(() => game.createCategory("Life partner")).toThrow(
        "All categories have already been added"
      );
    });
  });

  describe("adding options", () => {
    it("can add an option to a category", () => {
      const game = new Game(
        "a9d21ed1-06d0-419c-ba43-a54b3f2d4693",
        buildGameSettings()
      );
      game.createCategory("Where to live");

      game.addOption("House", "Where to live");

      expect(game.categories[0].options[0].description).toBe("House");
    });

    it("rejects adding an option to a category that is not added", () => {
      const game = new Game(
        "a9d21ed1-06d0-419c-ba43-a54b3f2d4693",
        buildGameSettings()
      );

      expect(() => game.addOption("Bently", "Car")).toThrow(
        "Category 'Car' has not been added"
      );
    });

    it("rejects adding too many options", () => {
      const game = new Game(
        "a9d21ed1-06d0-419c-ba43-a54b3f2d4693",
        buildGameSettings({ numberOfOptions: 1 })
      );
      game.createCategory("Where to live");

      game.addOption("House", "Where to live");

      expect(() => game.addOption("Mansion", "Where to live")).toThrow(
        "All options in category 'Where to live' have already been added"
      );
    });

    it("rejects adding a duplicate option", () => {
      const game = new Game(
        "a9d21ed1-06d0-419c-ba43-a54b3f2d4693",
        buildGameSettings()
      );
      game.createCategory("Where to live");

      game.addOption("House", "Where to live");

      expect(() => game.addOption("House", "Where to live")).toThrow(
        "Option 'House' has already been added to category 'Where to live'"
      );
    });
  });
});
