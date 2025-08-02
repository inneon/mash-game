export const minFateNumber = 3;
export const maxFateNumber = 10;

export class FateNumber {
  readonly value: number;
  constructor(value: number) {
    if (isNaN(value)) throw Error("Fate numbers must be real numbers");
    if (value < minFateNumber)
      throw Error(
        `Fate numbers must be between ${minFateNumber} and ${maxFateNumber}`
      );
    if (value > maxFateNumber)
      throw Error(
        `Fate numbers must be between ${minFateNumber} and ${maxFateNumber}`
      );
    if (value !== Math.round(value))
      throw Error("Fate numbers must be whole numbers");
    this.value = value;
  }
}
