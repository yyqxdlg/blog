---
title: Game design log 02
slug: game-design-log-02
date: 2026-04-27
type: project-log
relatedProjects:
  - game-design
category: Game Dev
tags:
  - code
  - unity
  - git
excerpt: Before submitting the code, do testing!
---
## Development Update: Combat Slice & Bug Fixes

### 1. Room Logic and Gameplay Loop

I completed the **Room code** today. The basic combat flow is now working:

- When the player gets close to a `RoomDoor`, the door disappears.
    
- Enemies are spawned immediately.
    
- Once all enemies are defeated, a **Key** drops.
    
- The player can successfully pick up the key.
    

### 2. Workflow and Collaboration

I encountered some compilation errors after merging a teammate's branch. To avoid this, we should follow these rules:

- **Check locally:** Always make sure the code runs without errors before uploading.
    
- **Stay Updated:** Merge the latest code from others before pushing your own changes.
    

### 3. Key Technical Concepts

I fixed several bugs by clarifying the differences between these objects:

- **GameObject**: Every object in the Unity **Hierarchy** is a `GameObject`.
    
- **NetworkObject**: A special component used for network syncing. If a `GameObject` has this, it can be **Spawned** or **Despawned** across the network. It tracks the `OwnerId` and `CreatorId`.
    
- **PlayerObject**: This is the "Main Player" assigned to each client by Netcode. `client.PlayerObject` points directly to this object.
    

---

### Important Reminder

Always use **Null Checks** in the code. We must confirm an object exists before using it to prevent the game from crashing.
