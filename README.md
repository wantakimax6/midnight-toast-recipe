# Midnight Honey-Cheddar Toast

[![make.fun · u-carbon-forge-the-midnight-toast-recipe-contest-561c0226](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/wantakimax6/midnight-toast-recipe/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/wantakimax6/midnight-toast-recipe/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Fmidnight--toast--recipe-blue)](https://github.com/wantakimax6/midnight-toast-recipe)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**Midnight Honey-Cheddar Toast** is an entry for the
[make.fun bounty **The Midnight Toast Recipe Contest**](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
— one slice of bread, at most four ordinary pantry ingredients, and steps
a first-time cook can follow in minutes.

The twist: sharp cheddar melted golden in the pan, finished with a drizzle
of honey and a crack of black pepper. Sweet, salty, and just a little
fiery — the honey melts into the cheese and the pepper wakes the whole
thing up.

## The recipe

Midnight Honey-Cheddar Toast

1 slice white bread
1 tbsp soft butter
1 slice sharp cheddar
1 tsp honey
A pinch of cracked black pepper

1. Butter the bread right to the edges.
2. Lay the cheddar on top and set it in a hot pan, butter-side down, lid on, for 2 minutes, until the cheese is molten and the underside is crisp and golden.
3. Slide onto a plate, drizzle the honey over the molten cheese, and finish with the pepper.
4. Eat at once, while the cheese still stretches.

Sweet, salty, and just a little fiery: the honey melts into the cheddar and the pepper wakes it all up.

## How it works

`main.ts` writes that recipe to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(581 characters — inside the bounty gate of 1 to 600 characters) and
checks the length itself before writing, so an over-long recipe can
never reach the judge.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

No dependencies, no network, no input data. Runs on Node 22.
