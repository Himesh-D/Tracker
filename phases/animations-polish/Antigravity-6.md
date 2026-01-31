# Phase 6: Animations & Polish

## Purpose
Add "juice" to the interface to make the gamification feel rewarding. Use Framer Motion for all animations.

## Scope
*   **Framer Motion integration.**
*   **Visual feedback effects.**

## UI Components Involved
*   **TreeWidget**
*   **StreakCard**
*   **ProgressBar**

## Animation Specifications
1.  **Tree Bounce**: When XP is gained (verified by listening to XP changes), the tree image should bounce.
2.  **Level Up Scale**: When the level changes (e.g., Sprout → Small Tree), the tree should scale up significantly and settle.
3.  **Smooth Progress Bar**: The XP progress bar should fill smoothly, not jump instantly.
4.  **Streak Shake/Pulse**: On streak increase or loss, add appropriate emphasis.

## Implementation Plan
1.  Install `framer-motion`.
2.  Wrap `TreeWidget` elements in `motion.div`.
3.  Implement the bounce effect.
4.  Implement the scale effect on level change detection.
5.  Refine UI transitions.

## NON-GOALS (Strictly Prohibited in this Phase)
*   **No logic changes.**
*   **No new rules.**
*   **No new features.**
