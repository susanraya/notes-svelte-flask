<!-- sdlc:auto:start adr -->
# ADR-0001: Use Svelte 5 for Frontend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- Svelte 5
- React
- Vue

## Decision Outcome

Chosen option: Svelte 5, because The approved frontend. Svelte 5's compiled components and small bundle fit a lightweight, fully client-side notes app that runs responsively on mobile and desktop and drives all CRUD/search against IndexedDB.

## Consequences

Smaller ecosystem than React for ready-made components, but ample for this minimal UI; no SSR is needed since the app is a static client-side bundle.
<!-- sdlc:auto:end adr -->