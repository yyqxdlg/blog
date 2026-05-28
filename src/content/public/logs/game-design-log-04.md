---
title: Game design log 04
slug: game-design-log-04
date: 2026-05-06
type: project-log
relatedProjects:
  - game-design
category: Game Dev
tags:
  - code
  - unity
  - animation
excerpt: How to make character move with animation
---
## Development Update: 2D Character Animation in Unity

## Key Rules

Use a `PNG Sprite Sheet`, not a GIF, for player and enemy animations.

`Animation Clip` controls one action.  
Example: `Walk_Down`, `Idle_Up`, `Walk_Side`.

`Animator Controller` controls when each animation plays.

`SpriteRenderer` displays the character sprite.

`Animator` plays the animation clips.

`Animator` and `SpriteRenderer` should usually be on the same GameObject.

---

## Sprite Sheet Setup

Select the character image in the Project window.

Set:

```
Texture Type = Sprite (2D and UI)Sprite Mode = MultiplePixels Per Unit = same as other charactersFilter Mode = Point (no filter)Compression = None
```

Use `Sprite Editor → Slice` to cut the sheet into small sprites.

For grid sprites, use:

```
Slice → Grid By Cell SizeCell Size = 32 x 32Apply
```

After slicing, expand the sprite sheet in Project to see individual sprites.

---

## Animation Clip Setup

One animation clip should represent one action.

Examples:

```
Skeleton_Idle_DownSkeleton_Idle_UpSkeleton_Idle_SideSkeleton_Walk_DownSkeleton_Walk_UpSkeleton_Walk_Side
```

To create a clip:

1. Select the sliced sprites for one action.
2. Drag them into the Scene or Animation timeline.
3. Save the file as `.anim`.

Walk animations should have multiple frames.

Idle animations can have one frame or multiple frames.

Enable:

```
Loop Time = true
```

Recommended sample rates:

```
Idle = 4–6Walk = 8–12
```

---

## Animator Controller Setup

Create an Animator Controller:

```
Right Click → Create → Animator Controller
```

Name it like:

```
Skeleton.controller
```

Add these parameters:

```
IsMoving : BoolFacing : Int
```

Recommended `Facing` values:

```
0 = Down1 = Left2 = Right3 = Up
```

Drag the animation clips into the Animator Controller.

Set `Idle_Down` as the default state.

---

## Transition Rules

Use `Any State` transitions.

Examples:

```
Any State → Idle_DownIsMoving = falseFacing = 0
```

```
Any State → Walk_DownIsMoving = trueFacing = 0
```

For side movement, left and right can use the same side animation.

```
Any State → Walk_SideIsMoving = trueFacing = 1
```

```
Any State → Walk_SideIsMoving = trueFacing = 2
```

For every transition, set:

```
Has Exit Time = falseTransition Duration = 0Can Transition To Self = false
```

This prevents the animation from getting stuck on the first frame.

---

## Left and Right Movement

If the side sprite faces left, use this rule:

```
Facing = 1 → flipX = falseFacing = 2 → flipX = true
```

If the side sprite faces right, reverse it:

```
Facing = 1 → flipX = trueFacing = 2 → flipX = false
```

Do not animate `Flip X` inside the animation clip.

The clip should only animate:

```
SpriteRenderer → Sprite
```

---

## Prefab Setup

The character prefab should have:

```
SpriteRendererAnimatorRigidbody2DCollider2DCharacter / Enemy Script
```

Assign:

```
Animator → Controller = Your Animator Controller
```

If editing a prefab in the Scene, remember:

```
Overrides → Apply All
```

If editing in Prefab Mode, changes are saved directly to the prefab.

---

## Code Setup

The script should update Animator parameters.

Example:

```
animator.SetBool("IsMoving", isMoving);animator.SetInteger("Facing", facing);
```

The script should also handle side flipping:

```
if (facing == 1)    spriteRenderer.flipX = false;else if (facing == 2)    spriteRenderer.flipX = true;
```

---

## How to Preview Animation

Use `Animation Window` to preview the animation clip.

```
Window → Animation → Animation
```

Select the character GameObject, choose an animation clip, and press Play.

Watch the character in the `Scene` view.

Use `Animator Window` to check runtime state changes.

```
Window → Animation → Animator
```

During Play Mode, check whether the highlighted state changes correctly.

Use `Game View` to check the final in-game result.

---

## Can We Use GIFs?

Do not use GIFs directly for character animation.

Use this instead:

```
GIF → PNG framesorGIF → PNG sprite sheet
```

Then slice the PNG and create normal Unity animation clips.

GIFs are not recommended because they are hard to control with Animator states, directions, attacks, idle, damage, and death animations.