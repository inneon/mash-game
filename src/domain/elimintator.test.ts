import { describe, it, expect } from "vitest";
import { Eliminator, type EliminationState } from "./eliminator";
import { FateNumber, type Category } from "./";

describe("Eliminator", () => {
  const basicCategoriesTwoByTwo: Category[] = [
    {
      id: "012aecef-2f5e-49b1-a13d-a91e1a1795f5",
      description: "What you'll drive",
      options: [
        {
          id: "390f67c1-8148-4fcd-8541-62121f29b9fa",
          description: "Ford escort",
        },
        { id: "9a49e100-3ef5-4a28-b9c4-b31bac3bf1f1", description: "Mini" },
      ],
    },
    {
      id: "378d363e-467d-4e44-a20a-86599a34987a",
      description: "Where you'll live",
      options: [
        {
          id: "a7f307e5-ce52-4631-bd88-01334a288764",
          description: "Mansion",
        },
        {
          id: "32426f3a-aa3b-466a-b0cf-39c09a003b0d",
          description: "Apartment",
        },
      ],
    },
  ];
  const basicCategoriesTwoByThree: Category[] = [
    {
      id: "012aecef-2f5e-49b1-a13d-a91e1a1795f5",
      description: "What you'll drive",
      options: [
        {
          id: "390f67c1-8148-4fcd-8541-62121f29b9fa",
          description: "Ford escort",
        },
        { id: "9a49e100-3ef5-4a28-b9c4-b31bac3bf1f1", description: "Mini" },
        { id: "420b6796-39cd-4bfb-9ad9-d6339c1d7ed3", description: "Ferrari" },
      ],
    },
    {
      id: "378d363e-467d-4e44-a20a-86599a34987a",
      description: "Where you'll live",
      options: [
        {
          id: "a7f307e5-ce52-4631-bd88-01334a288764",
          description: "Mansion",
        },
        {
          id: "32426f3a-aa3b-466a-b0cf-39c09a003b0d",
          description: "Apartment",
        },
        {
          id: "f811b12b-616b-4260-9a16-75b859e0f109",
          description: "Hut",
        },
      ],
    },
  ];
  const getInitialEliminationStateTwoByTwo = (): EliminationState => ({
    categories: [
      {
        id: "012aecef-2f5e-49b1-a13d-a91e1a1795f5",
        description: "What you'll drive",
        state: "unchosen",
        options: [
          {
            id: "390f67c1-8148-4fcd-8541-62121f29b9fa",
            description: "Ford escort",
            state: "unchosen",
          },
          {
            id: "9a49e100-3ef5-4a28-b9c4-b31bac3bf1f1",
            description: "Mini",
            state: "unchosen",
          },
        ],
      },
      {
        id: "378d363e-467d-4e44-a20a-86599a34987a",
        description: "Where you'll live",
        state: "unchosen",
        options: [
          {
            id: "a7f307e5-ce52-4631-bd88-01334a288764",
            description: "Mansion",
            state: "unchosen",
          },
          {
            id: "32426f3a-aa3b-466a-b0cf-39c09a003b0d",
            description: "Apartment",
            state: "unchosen",
          },
        ],
      },
    ],
    state: "unchosen",
  });
  const getInitialEliminationStateTwoByThree = (): EliminationState => ({
    categories: [
      {
        id: "012aecef-2f5e-49b1-a13d-a91e1a1795f5",
        description: "What you'll drive",
        state: "unchosen",
        options: [
          {
            id: "390f67c1-8148-4fcd-8541-62121f29b9fa",
            description: "Ford escort",
            state: "unchosen",
          },
          {
            id: "9a49e100-3ef5-4a28-b9c4-b31bac3bf1f1",
            description: "Mini",
            state: "unchosen",
          },
          {
            id: "420b6796-39cd-4bfb-9ad9-d6339c1d7ed3",
            description: "Ferrari",
            state: "unchosen",
          },
        ],
      },
      {
        id: "378d363e-467d-4e44-a20a-86599a34987a",
        description: "Where you'll live",
        state: "unchosen",
        options: [
          {
            id: "a7f307e5-ce52-4631-bd88-01334a288764",
            description: "Mansion",
            state: "unchosen",
          },
          {
            id: "32426f3a-aa3b-466a-b0cf-39c09a003b0d",
            description: "Apartment",
            state: "unchosen",
          },
          {
            id: "f811b12b-616b-4260-9a16-75b859e0f109",
            description: "Hut",
            state: "unchosen",
          },
        ],
      },
    ],
    state: "unchosen",
  });

  it("creates an intial state", () => {
    const actual = new Eliminator(basicCategoriesTwoByTwo, new FateNumber(10));

    expect(actual.currentState).toStrictEqual(
      getInitialEliminationStateTwoByTwo()
    );
  });

  it("moves the highlighted to the zeroth option (zeroth category) after one step", () => {
    const actual = new Eliminator(basicCategoriesTwoByTwo, new FateNumber(10));

    actual.tick();

    const expected = getInitialEliminationStateTwoByTwo();
    expected.categories[0].options[0].state = "highlighted";

    expect(actual.currentState).toStrictEqual(expected);
  });

  it("moves the highlighted to the first option (zeroth category) after two steps", () => {
    const actual = new Eliminator(basicCategoriesTwoByTwo, new FateNumber(10));

    actual.tick();
    actual.tick();

    const expected = getInitialEliminationStateTwoByTwo();
    expected.categories[0].options[1].state = "highlighted";

    expect(actual.currentState).toStrictEqual(expected);
  });

  it("moves the highlighted to the first category after three steps", () => {
    const actual = new Eliminator(basicCategoriesTwoByTwo, new FateNumber(10));

    actual.tick();
    actual.tick();
    actual.tick();

    const expected = getInitialEliminationStateTwoByTwo();
    expected.categories[1].options[0].state = "highlighted";

    expect(actual.currentState).toStrictEqual(expected);
  });

  it("moves the eliminates to the option after fateNumber steps", () => {
    const actual = new Eliminator(basicCategoriesTwoByThree, new FateNumber(4));

    actual.tick();
    actual.tick();
    actual.tick();
    actual.tick();

    const expected = getInitialEliminationStateTwoByThree();
    expected.categories[1].options[0].state = "eliminated";

    expect(actual.currentState).toStrictEqual(expected);
  });

  it("skips over eliminated options when moving and sets the remaining as chosen", () => {
    const actual = new Eliminator(basicCategoriesTwoByThree, new FateNumber(3));

    const steps = 9; // 3 steps to eliminate Ferrari, 3 more steps to eliminate Hut, 3 further steps to get back to eliminated Ferrari - and then hopefully skip over
    for (let i = 0; i < steps; i++) {
      actual.tick();
    }

    const expected = getInitialEliminationStateTwoByThree();
    expected.categories[0].options[2].state = "eliminated";
    expected.categories[1].options[2].state = "eliminated";
    expected.categories[1].options[0].state = "eliminated";
    expected.categories[1].options[1].state = "chosen";
    expected.categories[1].state = "chosen";

    expect(actual.currentState).toStrictEqual(expected);
  });

  it("finishes the game after 3 eliminations", () => {
    const actual = new Eliminator(basicCategoriesTwoByThree, new FateNumber(3));

    const steps = 12; // 4 eliminations needed * 3 steps / elimination
    for (let i = 0; i < steps; i++) {
      actual.tick();
    }

    const expected = getInitialEliminationStateTwoByThree();
    // 1st elimination
    expected.categories[0].options[2].state = "eliminated";
    // 2nd elimination
    expected.categories[1].options[2].state = "eliminated";
    // 3rd elimination
    expected.categories[1].options[0].state = "eliminated";
    expected.categories[1].options[1].state = "chosen";
    expected.categories[1].state = "chosen";
    // 4th elimination
    expected.categories[0].options[0].state = "eliminated";
    expected.categories[0].options[1].state = "chosen";
    expected.categories[0].state = "chosen";
    expected.state = "chosen";

    expect(actual.currentState).toStrictEqual(expected);
  });
});
