import { GameModel, type Game } from "./game";

export const generateDefaultGame = (): Game => {
  const game = new GameModel(crypto.randomUUID(), {
    numberOfCategories: 3,
    numberOfOptions: 4,
  });

  game.createCategory("Where you'll live");
  game.createCategory("What you'll drive");
  game.createCategory("Your pet");

  game.addOption("Mansion", "Where you'll live");
  game.addOption("Apartment", "Where you'll live");
  game.addOption("Shack", "Where you'll live");
  game.addOption("Hotel", "Where you'll live");

  return game;
};
