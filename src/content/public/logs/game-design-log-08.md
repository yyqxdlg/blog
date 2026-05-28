---
title: Game design log 08
slug: game-design-log-08
date: 2026-05-27
type: project-log
relatedProjects:
  - game-design
category: Game Dev
tags:
  - code
  - unity
excerpt: WebGL Relay Debugging and Multiplayer Fixes
---
## Development Update: WebGL Relay Debugging and Multiplayer Fixes

### 1. Goal

Today I worked mainly on debugging and stabilizing the multiplayer flow for the WebGL build. The Relay system itself was already part of the project, but several problems appeared when we tried to run the game through WebGL and Unity Play.

The goal was not to rewrite the whole networking system, but to make the existing Relay-based multiplayer setup work more reliably in the browser version.

### 2. WebGL Connection Type Issue

One important bug came from the difference between desktop networking and WebGL networking.

In the Unity Editor or desktop builds, Relay can use `dtls`. However, WebGL runs inside a browser, and the browser version needs to use secure WebSockets:

```csharp
wss
```

If WebGL tries to use the wrong connection type, the game can create or request a room but still fail when the transport tries to connect to the Relay server.

The fix was to make the Relay connection type platform-dependent:

```csharp
#if UNITY_WEBGL
    return "wss";
#else
    return "dtls";
#endif
```

This made the WebGL version use the correct transport type while still keeping desktop testing compatible.

### 3. Unity Play and Services Configuration

Another issue was that publishing to Unity Play is not the same as configuring Unity Services. The Unity Play link only hosts the WebGL build, while Relay and Authentication depend on the Unity Cloud Project linked in Unity Editor.

I helped check and relink the project through:

```text
Edit → Project Settings → Services
```

Then we confirmed that the project was connected to the correct Unity Cloud Project and that the required services, especially Relay and Player Authentication, were available. This was important because the WebGL build can fail to connect if it is linked to a Unity Services project where we do not have access or where Relay is not enabled.

### 4. Transport Failure Handling

When the WebGL build failed to connect to Relay, the NetworkManager shut down and the UI could remain in a confusing state. To make this easier to recover from, I helped add safer handling around transport failure.

The improved behavior is:

- clear pending join state;
    
- shut down the broken NetworkManager state;
    
- return the player to the multiplayer menu;
    
- show an error message explaining that the player should create or join a new room.
    

This prevents the player from getting stuck after a failed Relay connection.

### 5. Room Code Copying in WebGL

The room code copy button also behaved differently between local testing and Unity Play. On localhost, copying the room code worked, but after publishing to Unity Play, browser clipboard permissions became stricter.

To make the UI more reliable, we made sure that the room code is always visible to the player. This means that even if browser clipboard permissions block the copy action, the player can still manually copy or type the room code.

### 6. What I Learned

I learned that multiplayer debugging is not only about gameplay code. Platform differences, browser security rules, Unity Services configuration, cached builds, and project permissions can all affect whether networking works.

The most important lesson was to test WebGL separately from the Unity Editor. A feature can work in the Editor or on localhost, but still fail after publishing if the WebGL connection type, Unity Cloud Project, or browser permissions are not correct.