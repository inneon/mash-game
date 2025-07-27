# Domain models

I am loosely using [DDD](https://medium.com/the-coding-matrix/ddd-101-the-5-minute-tour-7a3037cf53b8). This page documents the domain language and also the domain models.

## Core domain concepts

- **Game** - the aggregate root for a game of MASH.
- **Category** - several **Category**s are contained within a **Game**. For example "job" or "car".
- **Option** - several **Option**s are available per option. These are populated in the **Populating** stage.

## High level flow

The top level flow for how a game of MASH works is:

1. Setup - Initialising the game and choosing settings, for example how many categories and which one. This will probably be hard coded initially (or indefinitely)
2. Populating - Each of the categories are filled with options according to rules from the setup
3. Elimiation - Options are eliminated from each of the categories until only one is left in each
4. Result - The result of the elimination is displayed.
