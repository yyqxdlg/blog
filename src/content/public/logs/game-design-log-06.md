---
title: Game design log 06
slug: game-design-log-06
date: 2026-05-21
type: project-log
relatedProjects:
  - game-design
category: Game Dev
tags:
  - code
  - unity
  - DifficultyScaling
excerpt: Learning About Dynamic Difficulty Scaling
---
## Development Update: Learning About Dynamic Difficulty Scaling

### 1. Initial Idea

When we first discussed enemy scaling, my initial idea was to use fixed enemy counts for different player numbers. For example, we could manually decide how many enemies should appear for one player, two players, three players, and four players.

This approach is easy to understand because every case is explicitly written out:

```text
1 player → spawn this many enemies
2 players → spawn this many enemies
3 players → spawn this many enemies
4 players → spawn this many enemies
```

At the time, this felt like a safe solution because it gave direct control over each situation.

### 2. A More Flexible Approach

Another teammate later implemented a more flexible scaling approach. Instead of hardcoding every possible case, the system uses configurable values and scaling logic to decide how many enemies should spawn depending on the number of living players.

This was a better long-term solution because it is easier to extend. If we want to adjust the difficulty later, we do not need to rewrite the whole system. We can tune the values instead.

The same idea also appears in the economy system, where the interest requirement increases based on player count:

```text
Current Interest = Base Interest + Base Interest × (Player Count - 1) / 2
```

This makes the game scale from solo play to four-player co-op without needing a completely separate design for each party size.

### 3. Why This Is Better Than Hardcoding

My original approach was more like enumeration: define each player-count case manually. That works for a small prototype, but it becomes harder to maintain as the game grows.

The more flexible approach has several advantages:

- it is easier to balance later;
    
- it avoids duplicating logic;
    
- it supports more enemy types and rooms;
    
- it can be reused in different parts of the game;
    
- it makes the game easier to expand beyond the current setup.
    

This helped me understand why scalable systems are better than fixed rules when working on multiplayer games.

### 4. Design Impact

Dynamic scaling is important because one-player and four-player sessions feel very different. More players means more damage, more survivability, and more ability coverage. If the game spawned the same number of enemies for every party size, larger groups would become too easy.

At the same time, scaling cannot be too aggressive, or solo players will feel punished. The goal is to increase difficulty in a controlled way without making the game unfair.

### 5. What I Learned

I learned that system design is not only about making something work once. It is also about making it easy to adjust, balance, and expand.

My initial idea of fixed enemy numbers was useful for understanding the problem, but the final approach showed me why formulas and configurable scaling are stronger for a co-op game. This was a good example of learning from a teammate’s implementation and understanding how to design systems that can grow with the project.