# Thoughts

This was my first time using Vue. It seems like a well thought-out framework and was fairly easy to get started with. I am sure that there are lot of things still to learn.

## Approach

As I have not previously used Vue I decided to lean on my experience with modeling and more back end focus. I wanted to make the core game logic first - making it robust and well typed - before moving on to put a Vue front end on top. The game logic is encapsulated within a game model and I discuss the modellng is discussed [here](./domainModels.md). Various different rules and invariants are enforced here.

In theory I think the UI could be replaced with small effort, most of the logic is inside the model. The only thing that is not encapsulated this way is the flow from setting up a game, to eliminating options, to displaying the result. This is done within the UI state management, but the types naturally guide how the flow should happen.

## Improvements

I am not over all happy with the way that I integrated the domain logic into the state management (Pinia). The way Pinia seems to want to structure it is to split the data and logic, whereas with domain objects these tend to co-reside.

Everything is a tradeoff, so while using a more domain model approach gives much better protection against creating an invalid domain state, I did find that testing was a bit awkward in a few places. For example, when testing what happened after _n_ steps in elimination I would have set up the initial state and then simulate the _n_ steps. I also found that Pinia did not like having the domain models (with both data logic) at the root of the store, but was fine to have a domain object nested deeper. I didn't seriously look into this, but put an intermediate object in.

## Limitations

There are many things that I could still do, but chose not to in the interest of not taking forever. Hopefully what I have done is enough to get an idea of what I have done. Some parts that I purposely limit are:

There are several places that I would improve mentioned in the [follow up questions](./followUpQuestions.md). Outside of core gameplay I would also improve

- **E2E integration tests**: From a more technical point of view, and if this were a much larger system - it would be good to capture a few end to end tests to ensure no regressions as the systems evolves.
- **Pre xyz hooks**: ensure that the tests are run before pushing, and that the code is well linted and not just formatted when I save.
