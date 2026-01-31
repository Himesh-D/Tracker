# Phase 2: Tasks Engine

## Purpose
Connect the application to Firestore to enable persistent storage for tasks. This phase replaces the mock data in the TaskList with real data from the database.

## Scope
*   **Connect Local DB.**
*   **Key:** `nexus_tasks`
*   **Operations:** Create, Read, Update, Delete (CRUD).
*   **Filtering:** Show only tasks for the current user and today's date.

## Firebase Collections Used
*   `tasks`
    *   `user_id`: string
    *   `date`: string
    *   `title`: string
    *   `planned_hours`: number
    *   `planned_problems`: number

## UI Components Involved
*   **TaskList**: Now powered by Firestore subscriptions/queries.

## Logic Rules
*   **Filter Query**: `user_id == current user` AND `date == today` (local time string YYYY-MM-DD).

## Implementation Plan
1.  Initialize Firebase using the **LOCKED** configuration from `Antigravity.md`.
2.  Create the `tasks` collection in Firestore (if not auto-created).
3.  Implement `addTask` function: Pushes new task with `user_id` and `date`.
4.  Implement `fetchTasks` function: Subscribes or queries tasks for today.
5.  Implement `updateTask` function: allow editing title/hours/problems.
6.  Implement `deleteTask` function.
7.  Replace `TaskList` local state with Firebase data.

## NON-GOALS (Strictly Prohibited in this Phase)
*   **No daily logs implementation.**
*   **No XP calculation or display updates.**
*   **No streak logic.**
