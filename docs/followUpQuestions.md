# Follow up questions

## Additional features and improvements

Here are some areas that I could easily see to improve where I did not have time to do them:

- **Choosing the categories**: The categories (home, car and pet) are hard coded. The most obvious extension would be to add more categories and allow choosing them before populating them. I have also hard coded that there are 3 categories and 3 options per category. With more time it would not be hard to make this variable.
- **Auto-clicker on elimination**: The current implementation has the human player click a button to move the elimination algorithm on one step. It would be simple enough to have a Run button that triggers a step every second, and possibly a way of configuring the time delay.
- **Automated "opponent"**: The human running the site has full control of all options that are added to each category. It might be fun to have some part of the system automatically populate some of the options with bad ones. That way someone could play MASH on their own. I had locked down the categories to facilitate this - it would be easy to populate a list of loosing choices per option and have the system pick randomly from that list. This could potentially be handed off to an API, or remote player, or AI, or ...
- **Make categories freeform**: as mentioned above categories are a hard coded list. I don't think there is anything stopping them from becoming a free form string, save a small amount of input validation.
- **Game management**: There is no way to save or load an in progress game, or retrieve the results of a complete game. There is no reason that this would not work, but again just a matter of time.
- **Better UX**: The UI is fine, but no better. It would be possible to make it look more swish. The experience is a little poor too - for example setting focus by default and after some actions. The elimination is a bit poor on small screens as whatever is highlighted is not always in view.

## Leveraging AI

The three areas that I see for using AI would be:

1. As the automated opponent. Getting the input from the user would allow an opponent to suggest options that would be particularly adverse for the player. An extension of this would be to have a game "theme" (e.g. sci-fi, horror), and have the opponent suggest the player lives in Cadia and has a pet Bantha.
2. Rejecting "too similar" options. At the moment there is validation that no two options are exactly the same, but as my children found when play testing it is possible to suggest that a player drive both a "poo" as their car as well as "poopoo" - these are essentially the same. AI could be used to guard against this type of input by requiring that each input is different enough.
3. A commentator. When each option is eliminated it would be possible have an AI opponent comment on each one, e.g. "Wow - you lucked out on driving a Bugatti", or "Haha, I guess you will have a pet wasp when you grow up".

## Infrastructure for AI

In theory AI tech is getting so good now that it is possible to `npm i` an agent right into an app - for example [HyperAgent](https://github.com/hyperbrowserai/HyperAgent). I have not tried this yet, so have no idea how well it will work. It may also struggle on less powerful devices.

Assuming that we want to create any AI integration that are not run within the web application, some considerations on the infrastructure are:

- It would likely need a gateway, server (and/or serverless functions) and some resources to run the agent(s). Depending on exactly which agents this could either be a compute resource (e.g. ECS) or a cloud native AI service (e.g. Sagemaker).
- As AI tends to be more expensive to run we would want to ensure that we do not run up a massive bill. The best way would be to have some form of rate limiting - ensuring that a MASH game could not call many many times to an agent, and a malicious actor could not cause us to spend lots of money. Optionally we may want to have some sort of log in system or IP filtering to create another hurdle for malicious actors.
- Some form of storage so that the current state of the game could be stored in the cloud and does not need sending between the game and the agent. An interesting thing to note is that the elimination is entirely deterministic - so any AI interactions in the elimination can be batch generated, stored and retrieved by the browser.

## Appropriate AI-generated content

**Short answer**: it would be impossible to "ensure" that all content is accurate and appropriate. Even the largest players have disclaimers in their flagship bots. For example my CoPilot in front of me has _"AI-generated content may be incorrect"_ at the bottom. Similarly, a human is not infallible and may also generate incorrect or inappropriate content.

However, we can improve the generated content:

- Firstly, choose an agent vendor that has strong track record of creating bots that have high quality.
- Second would be to give the agent clear and specific input. For example, in the setup give a role along the lines of "You are a helper bot for a **family appropriate** game...", and give instructions specifying what it can and cannot do, e.g. "... you must not generate harmful, racist, damaging, sexual (etc) content...".
- Human testing would be important. A human tester may try to bait an agent to produce adverse content by providing such content themselves.
  - If possible it would be good to lock an agent at a specific version and not let the vendor upgrade the bot without prior verification that it will not generate any bad content.
- A more cost intensive way would be to set up separate a monitoring bot to check for inappropriate content, blocking or filtering it if it finds unwanted content. Ideally this bot would be from a different vendor (or at least a different technology) so that if one has a blind spot the other is less likely to have that. This approach would also have a performance impact as content needs to be first generated, then vetted, and only then can it be displayed to a user.

## Saving and revisiting games

If I were to design this feature I would first engage in some requirements gathering:

- Where are users saving their games? Is it locally in their browser or on their file system? Or on a server?
- Are these games considered private? Is there anything that we would not want another player to see?
- Is there any concept of "sharing" a game with friends?
- Is there a log in system? Can you play anonymously?
- What sort of interactions are needed? Should games be named? Or tagged? Favourited? (Soft) deleted? Or listed all by xyz date?

Assuming some sort of online play with user accounts (already implemented) and some level of privacy:

I would create an API that requires a player to be logged in and have some token. The API would be the only new part of system that is available to the outside world. The API would validate the user is who they say they are and would then persist the game data into a column database. A simple table may look something like this:

| gameId            | playerId         | gameData         | createdAt | updatedAt | ... |
| ----------------- | ---------------- | ---------------- | --------- | --------- | --- |
| 12345678-1234-... | 87654321-8765... | { status: '...'} | 01/02/03  | ...       |

The game data is interesting as it mostly contains simple tabular data, but the game itself is a very deep nested object. As the data does not need to be manipulated in the API (just stored and retrieved) it can be stored in a json serialised field. If needed the actual game data could be stored in a separate document store database and only the relationship between the player and games would be stored in a database like this.

Other data may need to be de-normalised out, for example a player may want to find all in-progress games. This would be better to store outside of the main gameDate object as it will be quicker to access.

When a player wants to retrieve their game (or list all games, or ...) the API will again validate the user is who they say they are and if valid then retrieve the information requested.
