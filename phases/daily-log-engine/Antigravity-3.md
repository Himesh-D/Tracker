# Phase 3: Daily Log Engine

## Purpose
Implement the end-of-day logging mechanism where students record their actual progress.

## Scope
*   **End-of-day logging.**
*   **Key:** `nexus_logs`
*   **Operation:** Create/Update daily log entry.

## Firebase Collections Used
*   `daily_logs`
    *   `user_id`: string
    *   `date`: string
    *   `actual_hours`: number
    *   `problems_solved`: number
    *   `completion_percent`: number (calculated in Phase 4, placeholder here or basic save)
    *   `xp_earned`: number (calculated in Phase 4, placeholder here)
    *   `notes`: string

## UI Components Involved
*   **DailyLogForm**: Connect to Firestore.

## Logic Rules
*   **One log per day**: The system should strictly check if a log exists for the date before creating a new one, or simply update the existing one.

## Implementation Plan
1.  Create `daily_logs` collection schema plan.
2.  Implement `saveDailyLog` function.
    *   Inputs: `actual_hours`, `problems_solved`, `notes`.
    *   Auto-fields: `user_id`, `date`.
3.  Connect `DailyLogForm` submit button to `saveDailyLog`.
4.  Handle UI feedback for successful save.

## NON-GOALS (Strictly Prohibited in this Phase)
*   **No XP calculation (logic comes in Phase 4).**
*   **No streak changes.**
*   **No tree updates.**
