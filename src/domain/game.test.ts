import { describe, it, expect } from "vitest";
import { Category, Game, Option } from "./game";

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
      expect(() => new Category("", "Place to live")).toThrow(
        "id cannot be empty"
      );
    });

    it("will not accept a whitespace id", () => {
      expect(() => new Category("    ", "Place to live")).toThrow(
        "id cannot be empty"
      );
    });

    it("will not accept an empty description", () => {
      expect(
        () => new Category("0e39d8a0-e2f3-4a3c-b40a-83448a26adef", "")
      ).toThrow("description cannot be empty");
    });

    it("will not accept a whitespace description", () => {
      expect(
        () => new Category("0e39d8a0-e2f3-4a3c-b40a-83448a26adef", "    ")
      ).toThrow("description cannot be empty");
    });

    it("can construct a category", () => {
      const actual = new Category(
        "0e39d8a0-e2f3-4a3c-b40a-83448a26adef",
        "Place to live"
      );

      expect(actual.id).toBe("0e39d8a0-e2f3-4a3c-b40a-83448a26adef");
      expect(actual.description).toBe("Place to live");
      expect(actual.options).toStrictEqual([]);
    });
  });
});

describe("Game", () => {
  describe("constructor", () => {
    it("constructs a new Game", () => {
      const actual = new Game("2e39e77a-f901-4da9-ac45-c31c1b6cc3ed");

      expect(actual.id).toBe("2e39e77a-f901-4da9-ac45-c31c1b6cc3ed");
      expect(actual.categories).toStrictEqual([]);
    });

    it("will not accept an empty id", () => {
      expect(() => new Game("")).toThrow("id cannot be empty");
    });

    it("will not accept a whitespace id", () => {
      expect(() => new Game("   ")).toThrow("id cannot be empty");
    });
  });
});
