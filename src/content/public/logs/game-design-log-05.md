---
title: Game design log 05
slug: game-design-log-05
date: 2026-05-19
type: project-log
relatedProjects:
  - game-design
category: Game Dev
tags:
  - code
  - unity
excerpt: Learning from Dungeon Map Iteration
---
## Development Update: Learning from Dungeon Map Iteration

### 1. Initial Map Design

At the beginning, my map design was very simple and functional. Most of the rooms were similar in shape, and many of them were basically rectangular spaces connected together. This was useful for testing gameplay systems such as enemy spawning, doors, keys, and room progression, but it did not feel like a real game level yet.

The early version helped us test whether the basic loop worked:

- players enter a room;
- enemies spawn;
- players fight;
- a key or reward appears;
- the party moves forward.

However, after testing it, I realized that a working map is not always an interesting map.

### 2. Seeing the Improved Map

Later, another teammate redesigned the map in a much more interesting way. The new version felt more like an actual game level instead of a set of repeated rectangular rooms.

The improved map had more variation in:

- room shapes;
- paths and connections;
- encounter spaces;
- optional areas;
- movement flow;
- visual identity.

This made the dungeon feel more natural and less repetitive. It also made exploration more interesting, because players could not immediately predict that every room would work the same way.

### 3. What Made the New Map Better

The biggest difference was that the new map had stronger level design intention. Rooms were not just empty boxes for enemies. They had different roles.

Some spaces worked better for combat. Some helped players transition between encounters. Some created uncertainty or encouraged exploration. This made the player experience more dynamic.

I learned that a dungeon map should not only answer the question:

```
Can the player move through it?
```

It should also answer:

```
Is it interesting to move through?
Does each room feel different?
Does the layout support the intended gameplay?
```

### 4. What I Learned

This was an important lesson for me because my first instinct was to make the map clear and easy to test. That was useful during development, but the final map needed more variety and personality.

I learned that good map design needs both technical function and player experience. A level should support the gameplay systems, but it should also create pacing, surprise, and memorable spaces.

In future projects, I would still start with a simple functional layout for testing, but I would move earlier into designing room variety and player flow instead of leaving the map as repeated rectangle rooms for too long.