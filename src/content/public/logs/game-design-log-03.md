---
title: Game design log 03
slug: game-design-log-03
date: 2026-05-02
type: project-log
relatedProjects:
  - game-design
category: Game Dev
tags:
  - code
  - unity
  - git
excerpt: The room elements need complex layers
---
## Development Update: Room design & What I learnt

## Key Rules

Layer controls collisions.  
Sorting Layer controls visual order.

Trigger does not block the player.  
Blocker is used to block the player.

RoomDoorTrigger should use `Is Trigger = true`.

GateBlock and Wall should use `Is Trigger = false`.

Floor should not have a collider.  
Walls and obstacles should have colliders.

Player must have `Tag = Player`.

Player visual order should be controlled by `Sorting Group` or `SpriteRenderer → Sorting Layer / Order in Layer`.

---

## Recommended Room Structure

### Visual Layer

This layer is only for display.

Examples:

- Floor
- Decoration
- WallTop
- DoorSprite

It controls what the room looks like.

### Collision Layer

This layer is only for blocking movement.

Examples:

- Wall Collider
- Obstacle Collider
- GateBlock Collider

It controls where the player and enemies cannot walk.

### Gameplay Layer

This layer is only for game logic.

Examples:

- RoomDoorTrigger
- SpawnPoints
- EntryPoints
- Gate script

It controls room events, enemy spawning, player entry positions, and locked doors.
