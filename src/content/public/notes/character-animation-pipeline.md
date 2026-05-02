---
title: Character animation pipeline
slug: character-animation-pipeline
date: 2026-04-22
type: technical-note
category: Game Dev
relatedProjects:
  - game-design
tags:
  - animation
  - unity
  - workflow
excerpt: A technical note on building animation clips, importing them, and wiring a simple controller.
---
## Scope
This note tracks the public version of my animation pipeline for the game design project.

## Pipeline outline
- block the actions first
- export clips with clear names
- build one Animator Controller per character family
- keep parameters small before adding blend trees

## Why this is useful
It belongs to the game design project timeline, but it is also a reusable learning note about animation and Unity workflow.
