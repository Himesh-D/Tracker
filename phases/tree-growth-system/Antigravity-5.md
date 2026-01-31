# Phase 5: Tree Growth System

## Purpose
Visual representation of user progress. The tree grows based on the user's XP level.

## Scope
*   **Tree Visuals.**
*   **Level Calculation.**
*   **UI Updates.**

## Firebase Collections Used
*   `users` (Reading `xp` and `level`)

## UI Components Involved
*   **TreeWidget**: Now fully functional.

## Exact Logic Rules (LOCKED)

**XP → Level Mapping:**
*   **0 – 49 XP**: Seed
*   **50 – 99 XP**: Sprout
*   **100 – 149 XP**: Small Tree
*   **150 – 199 XP**: Big Tree
*   **200+ XP**: Blooming Tree

## Implementation Plan
1.  Create a utility function `calculateLevel(xp)` returning the level string.
2.  Update `TreeWidget` to subscribe to the `users/{uid}` document.
3.  Dynamically render the correct tree image/icon based on the calculated level.
4.  Display the XP progress bar (relative to next level).
5.  Display the current streak count from the `users` collection.

## NON-GOALS (Strictly Prohibited in this Phase)
*   **No charts.**
*   **No animations (Framer Motion).**
