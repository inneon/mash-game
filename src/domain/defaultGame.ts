import { Game } from ".";

export const generateDefaultGame = () => {
  const game = new Game(crypto.randomUUID(), {
    numberOfCategories: 3,
    numberOfOptions: 4,
  });

  game.createCategory("Where to live");
  game.createCategory("Car");
  game.createCategory("Life partner");

  game.addOption("Mansion", "Where to live");
  game.addOption("Apartment", "Where to live");
  game.addOption("Shack", "Where to live");
  game.addOption("Hotel", "Where to live");

  return game;
};
