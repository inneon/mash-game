# Domain models

I am loosely using [DDD](https://medium.com/the-coding-matrix/ddd-101-the-5-minute-tour-7a3037cf53b8). This page documents the domain language and also the domain models.

## Core domain concepts

- **Game** - the aggregate root for a game of MASH.
- **Category** - several **Category**s are contained within a **Game**. For example "job" or "What you'll drive".
- **Option** - several **Option**s are available per option. These are populated in the **Populating** stage.
- **Fate number** - the number that is chosen as the number of skip steps during **Elimination**

## High level flow

The top level flow for how a game of MASH works is:

1. Setup - Initialising the game and choosing settings, for example how many categories and which one. This will probably be hard coded initially (or indefinitely)
2. Populating - Each of the categories are filled with options according to rules from the setup, then finally the **Fate number** is chosen
3. Elimination - Options are eliminated from each of the categories until only one is left in each
4. Result - The result of the elimination is displayed.

## Domain rules

In theory there could be multiple **Game**s (not implemented), e.g. stored in an API. The **ActiveGame** is an instance of a **Game** that is being played.

Each **Game** has a number of **Category**s, each **Category** must be unique - a **Game** is not legal if there are two **Category**s for what car you will drive. Duplicate **Category**s are valid inbetween different **Game**s.

Each **Category** has number of **Option**s. Each **Option** must be unique within a **Category** - a **Category** "What car you will drive" is invalid if there are duplicates, e.g. "Aston Martin" appears twice. **Option**s may be repeated between separate **Category**s - a player may drive a VW camper van and live in it too.

A **Game** may start empty, or with some **Category**s and **Option**s partially filled. More of each are added during the **Populating** flow. A **Category** is considered **Populated** if it has a number of **Option**s equal to the max options defined in the **Game**. A **Game** is considered **Populated** if it has a number of **Category**s equal to the max categories defined in the game **and** each **Category** is itself populated. A **Game** can transition to **Elimination** only once it is **Populated**.

A **FateNumber** is the name for the number of steps that will be made around the **Option**s before one gets eliminated. It is deliberately over dramatised because I could not find a name in any of the SME documentation - so I went with something that could not be easily confused with anything else. **FateNumber** must be a whole, real number between 3 and 10 inclusive.
