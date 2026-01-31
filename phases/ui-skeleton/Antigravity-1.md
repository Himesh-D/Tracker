# Phase 1: UI Skeleton

## Purpose
Create the static visual structure of the application using React. This phase focuses purely on layout and component composition without connecting to any backend services or implementing complex logic.

## Scope
*   **Static UI only.**
*   **No backend.**
*   **No Firebase.**
*   **React state with mock data.**

## UI Components Involved
1.  **TreeWidget**: Displays the current tree image, XP progress bar, and level.
2.  **StreakCard**: Displays current streak count.
3.  **TaskList**: Interface to view, add, edit, and delete tasks (visual only).
4.  **DailyLogForm**: Form to input daily progress.
5.  **AnalyticsSection**: Placeholder for future charts.

## Layout Structure
*   **Top**: TreeWidget + StreakCard
*   **Middle**: TaskList
*   **Bottom**: DailyLogForm
*   **Side**: AnalyticsSection (Responsive considerations may apply)

## Mock Data Requirements
*   **TreeWidget**:
    *   XP: 72
    *   Level: "Sprout"
    *   Progress bar: Visible and partially filled.
*   **TaskList**:
    *   Must support UI interactions for Add, Edit, Delete (updating local React state only).

## Implementation Plan
1.  Initialize the React project structure (if not already done).
2.  Create the main layout container.
3.  Implement `TreeWidget` with hardcoded/mock props.
4.  Implement `StreakCard` with mock props.
5.  Implement `TaskList` with a simple array in local state to demonstrate UI CRUD.
6.  Implement `DailyLogForm` with static inputs.
7.  Implement `AnalyticsSection` as a visual placeholder.
8.  Assemble all components into the main page `/tracker`.

## NON-GOALS (Strictly Prohibited in this Phase)
*   **No database connections.**
*   **No actual calculations (XP, streak logic).**
*   **No animations (Framer Motion).**
*   **No charts logic (Recharts).**
