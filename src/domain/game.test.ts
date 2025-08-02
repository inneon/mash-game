import { describe, it, expect } from "vitest";
import { GameModel, type GameSettings } from "./game";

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
      const actual = new GameModel(
        "2e39e77a-f901-4da9-ac45-c31c1b6cc3ed",
        buildGameSettings()
      );

      expect(actual.id).toBe("2e39e77a-f901-4da9-ac45-c31c1b6cc3ed");
      expect(actual.categories).toStrictEqual([]);
    });

    it("will not accept an empty id", () => {
      expect(() => new GameModel("", buildGameSettings())).toThrow(
        "id cannot be empty"
      );
    });

    it("will not accept a whitespace id", () => {
      expect(() => new GameModel("   ", buildGameSettings())).toThrow(
        "id cannot be empty"
      );
    });
  });

  describe("adding categories", () => {
    it("can add a category to a new game", () => {
      const game = new GameModel(
        "a9d21ed1-06d0-419c-ba43-a54b3f2d4693",
        buildGameSettings()
      );

      game.createCategory("Where you'll live");

      expect(game.categories[0].description).toBe("Where you'll live");
    });

    it("rejects adding the same category twice", () => {
      const game = new GameModel(
        "a9d21ed1-06d0-419c-ba43-a54b3f2d4693",
        buildGameSettings()
      );

      game.createCategory("Where you'll live");

      expect(() => game.createCategory("Where you'll live")).toThrow(
        "Category 'Where you'll live' has already been added"
      );
    });

    it("rejects adding too many categories", () => {
      const game = new GameModel(
        "a9d21ed1-06d0-419c-ba43-a54b3f2d4693",
        buildGameSettings({ numberOfCategories: 1 })
      );

      game.createCategory("Where you'll live");

      expect(() => game.createCategory("Your pet")).toThrow(
        "All categories have already been added"
      );
    });
  });

  describe("adding options", () => {
    it("can add an option to a category", () => {
      const game = new GameModel(
        "a9d21ed1-06d0-419c-ba43-a54b3f2d4693",
        buildGameSettings()
      );
      game.createCategory("Where you'll live");

      game.addOption("House", "Where you'll live");

      expect(game.categories[0].options[0].description).toBe("House");
    });

    it("rejects adding an option to a category that is not added", () => {
      const game = new GameModel(
        "a9d21ed1-06d0-419c-ba43-a54b3f2d4693",
        buildGameSettings()
      );

      expect(() => game.addOption("Bently", "What you'll drive")).toThrow(
        "Category 'What you'll drive' has not been added"
      );
    });

    it("rejects adding too many options", () => {
      const game = new GameModel(
        "a9d21ed1-06d0-419c-ba43-a54b3f2d4693",
        buildGameSettings({ numberOfOptions: 1 })
      );
      game.createCategory("Where you'll live");

      game.addOption("House", "Where you'll live");

      expect(() => game.addOption("Mansion", "Where you'll live")).toThrow(
        "All options in category 'Where you'll live' have already been added"
      );
    });

    it("rejects adding a duplicate option", () => {
      const game = new GameModel(
        "a9d21ed1-06d0-419c-ba43-a54b3f2d4693",
        buildGameSettings()
      );
      game.createCategory("Where you'll live");

      game.addOption("House", "Where you'll live");

      expect(() => game.addOption("House", "Where you'll live")).toThrow(
        "Option 'House' has already been added to category 'Where you'll live'"
      );
    });
  });

  describe("isPopulated", () => {
    it("says a new game is not populated", () => {
      const game = new GameModel(
        "1dcd13f3-85c3-48d2-9be1-70b3c720403d",
        buildGameSettings()
      );

      expect(game.isPopulated).toBe(false);
    });

    it("says a game will all categories filled is populated", () => {
      const game = new GameModel(
        "1dcd13f3-85c3-48d2-9be1-70b3c720403d",
        buildGameSettings({ numberOfCategories: 2, numberOfOptions: 2 })
      );

      game.createCategory("Where you'll live");
      game.addOption("Mansion", "Where you'll live");
      game.addOption("House", "Where you'll live");

      game.createCategory("What you'll drive");
      game.addOption("Ford Escort", "What you'll drive");
      game.addOption("Mini", "What you'll drive");

      expect(game.isPopulated).toBe(true);
    });

    it("says a game will a single filled category is not populated", () => {
      const game = new GameModel(
        "1dcd13f3-85c3-48d2-9be1-70b3c720403d",
        buildGameSettings({ numberOfCategories: 2, numberOfOptions: 2 })
      );

      game.createCategory("Where you'll live");
      game.addOption("Mansion", "Where you'll live");
      game.addOption("House", "Where you'll live");

      game.createCategory("What you'll drive");

      expect(game.isPopulated).toBe(false);
    });
  });
});
