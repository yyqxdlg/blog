---
title: Game design log 07
slug: game-design-log-07
date: 2026-05-23
type: project-log
relatedProjects:
  - game-design
category: Game Dev
tags:
  - code
  - unity
  - UIInterface
excerpt: UI Layout, Anchors, and Menu Flow
---
## Development Update: UI Layout, Anchors, and Menu Flow

### 1. Goal

Today I worked on the UI layout and menu flow for the game. My main focus was making the menu screens feel stable and readable, especially because the UI uses background images with buttons and text placed on top of them.

The goal was to make the interface look consistent while still supporting the full multiplayer flow:

- entering a player name;
    
- hosting or joining a room;
    
- displaying the room code;
    
- showing the lobby player list;
    
- selecting a hero;
    
- starting the game from the lobby.
    

### 2. Using Anchors for Stable UI Placement

One of the main things I worked on was using Unity UI anchors to keep buttons and text fixed relative to the background image.

At first, UI elements could easily shift around when the screen size or aspect ratio changed. This was a problem because many buttons and labels were visually designed to sit at specific positions on top of the menu background. If the text moved away from the background frame, the UI immediately looked broken.

To solve this, I adjusted the anchors and RectTransform settings so that important elements stay attached to the correct part of the layout. This helped keep the buttons, labels, and input fields visually aligned with the background design.

This was especially important for:

- main menu buttons;
    
- settings input fields;
    
- join code input;
    
- lobby room code text;
    
- character selection buttons;
    
- hero preview image;
    
- player list rows.
    

### 3. Panel-Based Page Switching

The menu is built inside the `UIPage` scene. Instead of loading a different Unity scene for every menu page, the UI uses panel-based switching.

The main panels are:

- Main Menu Panel;
    
- Settings Panel;
    
- Multiplayer Panel;
    
- Join Code Panel;
    
- Lobby Panel;
    
- Character Select Panel.
    

Only the relevant panel is shown at a time. This makes the flow easier to control and avoids unnecessary scene loading before the actual dungeon starts.

The player flow is:

1. Main Menu;
    
2. Settings, if the player wants to set a name;
    
3. Play;
    
4. Host or Join;
    
5. Lobby;
    
6. Character Select;
    
7. Start Game.
    

### 4. Lobby and Character Selection UI

I also worked on the lobby and character selection presentation. The lobby needs to show enough information for players to understand the multiplayer state.

The lobby displays:

- the room code;
    
- the connected player list;
    
- default icons for players who have not selected a hero;
    
- selected hero icons after a player chooses a class;
    
- a Choose Character button;
    
- the host-only Start Game button.
    

The character selection panel includes four hero choices and a preview image. This makes the choice more visual and helps players understand their selected class before the game starts.

A small but important UI detail was making sure the player list updates correctly. If a player has not selected a hero, the list shows a default icon. After the player confirms a hero, the icon changes to the matching character. This gives the lobby clearer feedback and helps the host know when everyone is ready.

### 5. Room Code and WebGL Limitations

The room code UI was also important because the game uses Relay multiplayer. The host needs to see the room code clearly, and joining players need to enter it correctly.

One issue was that copying text behaves differently in WebGL. On localhost, the copy button worked more reliably, but after publishing to Unity Play, browser clipboard permissions became stricter. Because of this, the UI should not depend only on the copy button.

To make the flow more robust, the room code is always visible in the lobby. Even if the browser blocks automatic copying, players can still manually copy or type the code.

### 6. What I Learned

I learned that UI design in Unity is not only about placing images and buttons. The technical setup of anchors, RectTransforms, and panel switching is very important, especially when the UI has to work across different screen sizes and WebGL builds.

I also learned that multiplayer UI needs to communicate state clearly. Players need to know where they are in the flow, whether they are connected, what the room code is, who has joined, who has selected a character, and when the game can start.

The biggest lesson was that stable UI layout and clear feedback are both necessary. If the UI moves around or does not update clearly, players may think the game is broken even when the underlying system is working.