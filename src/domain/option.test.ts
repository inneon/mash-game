import { describe, it, expect } from "vitest";
import { CategoryModel, OptionModel } from "./option";

describe("Option", () => {
  describe("constructor", () => {
    it("will not accept an empty id", () => {
      expect(() => new OptionModel("", "Mansion")).toThrow(
        "id cannot be empty"
      );
    });

    it("will not accept a whitespace id", () => {
      expect(() => new OptionModel("    ", "Mansion")).toThrow(
        "id cannot be empty"
      );
    });

    it("will not accept an empty description", () => {
      expect(
        () => new OptionModel("10be7d73-642f-448a-aca4-d950b284f78", "")
      ).toThrow("description cannot be empty");
    });

    it("will not accept a whitespace description", () => {
      expect(
        () => new OptionModel("10be7d73-642f-448a-aca4-d950b284f78", "    ")
      ).toThrow("description cannot be empty");
    });

    it("can construct an Option", () => {
      const actual = new OptionModel(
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
      expect(() => new CategoryModel("", "Where you'll live", 4)).toThrow(
        "id cannot be empty"
      );
    });

    it("will not accept a whitespace id", () => {
      expect(() => new CategoryModel("    ", "Where you'll live", 4)).toThrow(
        "id cannot be empty"
      );
    });

    it("can construct a category", () => {
      const actual = new CategoryModel(
        "0e39d8a0-e2f3-4a3c-b40a-83448a26adef",
        "Where you'll live",
        4
      );

      expect(actual.id).toBe("0e39d8a0-e2f3-4a3c-b40a-83448a26adef");
      expect(actual.description).toBe("Where you'll live");
      expect(actual.options).toStrictEqual([]);
    });
  });

  describe("addOption", () => {
    it("adds an option", () => {
      const actual = new CategoryModel(
        "0e39d8a0-e2f3-4a3c-b40a-83448a26adef",
        "Where you'll live",
        4
      );

      actual.addOption(
        new OptionModel("686f7877-2edd-45f4-9373-3387741f32e6", "Mansion")
      );

      expect(actual.options[0].description).toBe("Mansion");
    });

    it("rejects a duplicate option", () => {
      const actual = new CategoryModel(
        "0e39d8a0-e2f3-4a3c-b40a-83448a26adef",
        "Where you'll live",
        4
      );

      actual.addOption(
        new OptionModel("686f7877-2edd-45f4-9373-3387741f32e6", "Mansion")
      );

      expect(() =>
        actual.addOption(
          new OptionModel("686f7877-2edd-45f4-9373-3387741f32e6", "Mansion")
        )
      ).toThrow(
        "Option 'Mansion' has already been added to category 'Where you'll live'"
      );
    });

    it("rejects more than the maximum number of options", () => {
      const actual = new CategoryModel(
        "0e39d8a0-e2f3-4a3c-b40a-83448a26adef",
        "Where you'll live",
        1
      );

      actual.addOption(
        new OptionModel("686f7877-2edd-45f4-9373-3387741f32e6", "Mansion")
      );

      expect(() =>
        actual.addOption(
          new OptionModel("686f7877-2edd-45f4-9373-3387741f32e6", "House")
        )
      ).toThrow(
        "All options in category 'Where you'll live' have already been added"
      );
    });
  });

  describe("isPopulated", () => {
    it("says it is not complete when more options can be added", () => {
      const actual = new CategoryModel(
        "0e39d8a0-e2f3-4a3c-b40a-83448a26adef",
        "Where you'll live",
        4
      );

      expect(actual.isPopulated).toBe(false);
    });

    it("says it is complete when all options have been added", () => {
      const actual = new CategoryModel(
        "0e39d8a0-e2f3-4a3c-b40a-83448a26adef",
        "Where you'll live",
        2
      );

      actual.addOption(
        new OptionModel("36e16176-2fbe-4c18-81cf-6c70bd0fb5b6", "Mansion")
      );
      actual.addOption(
        new OptionModel("36e16176-2fbe-4c18-81cf-6c70bd0fb5b6", "Apartment")
      );

      expect(actual.isPopulated).toBe(true);
    });
  });
});
