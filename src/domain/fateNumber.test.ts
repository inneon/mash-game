import { describe, it, expect } from "vitest";
import { FateNumber } from "./fateNumber";

describe("FateNumber", () => {
  it.each([3, 4, 5, 6, 7, 8, 9, 10])(
    "can create a FateNumber for %s",
    (value) => {
      const actual = new FateNumber(value);

      expect(actual.value).toBe(value);
    }
  );

  it("rejects a negative fate number", () => {
    expect(() => new FateNumber(-1)).toThrow(
      "Fate numbers must be between 3 and 10"
    );
  });

  it("rejects a too small fate number", () => {
    expect(() => new FateNumber(1)).toThrow(
      "Fate numbers must be between 3 and 10"
    );
  });

  it("rejects a too large fate number", () => {
    expect(() => new FateNumber(99)).toThrow(
      "Fate numbers must be between 3 and 10"
    );
  });

  it("rejects a non-integer fate number", () => {
    expect(() => new FateNumber(5.5)).toThrow(
      "Fate numbers must be whole numbers"
    );
  });

  it("rejects non-number", () => {
    expect(() => new FateNumber(Number("haha not really"))).toThrow(
      "Fate numbers must be real numbers"
    );
  });
});
