# Phase 4: XP + Streak Brain

## Purpose
Implement the core gamification logic: calculating completion percentage, awarding XP, and managing streaks based on performance.

## Scope
*   **Logic Only**: Calculations and database updates for User stats.
*   **Keys:** `nexus_users`, `nexus_logs`.

## Firebase Collections Used
*   `users`
    *   `xp`: number
    *   `streak`: number
    *   `longest_streak`: number
    *   `level`: string (Updated in Phase 5, but XP drives it)
*   `daily_logs`: Updating `completion_percent` and `xp_earned`.

## UI Components Involved
*   **DailyLogForm**: Now triggers the calculation routine upon submission.

## Exact Logic Rules (LOCKED)

**1. Completion Calculation**
```javascript
completion = (actual_hours / total_planned_hours) * 100
```

**2. Rewards Rules**
*   **If completion >= 70%**:
    *   **XP**: +10
    *   **Streak**: Increment by 1 (`streak++`)
*   **If completion is between 40% and 69% (inclusive)**:
    *   **XP**: +2
    *   **Streak**: Unchanged
*   **If completion < 40%**:
    *   **XP**: +0
    *   **Streak**: Reset to 0

**3. User Updates**
*   Update `users/{uid}` with new `xp`, `streak`, and check/update `longest_streak`.

## Implementation Plan
1.  Fetch `total_planned_hours` from `tasks` for the day (sum of all tasks).
2.  Modify `saveDailyLog` to perform calculations before saving.
    *   Calculate `completion`.
    *   Apply XP/Streak rules.
3.  Write updates to `daily_logs` (storing computed values).
4.  Write updates to `users` collection (atomically if possible, or sequential).

## NON-GOALS (Strictly Prohibited in this Phase)
*   **No tree visuals (Phase 5).**
*   **No animations (Phase 6).**
