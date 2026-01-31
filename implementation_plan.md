# Phase 8 Implementation Plan: Focus Timer

## Goal
Add a Pomodoro-style Focus Timer to help users manage deep work sessions.

## Proposed Changes

### [Components]
#### [NEW] [FocusTimer.jsx](file:///d:/Hackfest/Tracker/src/components/FocusTimer.jsx)
- **State**: `timeLeft` (1500s), `isActive`, `mode` (Focus/Break).
- **UI**:
    - Digital Timer Display (MM:SS).
    - Circular Progress or Bar.
    - Controls: Start, Pause, Reset.
- **Micro-interactions**: Pulse animation when active.
- **Notification**: Toast on completion ("Focus Session Complete! +X XP?").

### [App]
#### [MODIFY] [App.jsx](file:///d:/Hackfest/Tracker/src/App.jsx)
- Import and render `FocusTimer` in the Right Column (above Analytics).

## Verification Plan
1.  **Timer Logic**: Start timer, verify countdown.
2.  **Controls**: Pause stops it, Reset reverts to 25:00.
3.  **Completion**: Verify Toast appears at 00:00.
