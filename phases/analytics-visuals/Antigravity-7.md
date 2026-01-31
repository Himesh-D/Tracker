# Phase 7: Analytics Visuals

## Purpose
Provide students with insights into their study habits using charts.

## Scope
*   **Recharts integration.**
*   **Data visualization.**

## Firebase Collections Used
*   `daily_logs` (Read last 7 days).

## UI Components Involved
*   **AnalyticsSection**

## Visualization Requirements
**Max 3 Charts:**
1.  **Hours per Day**: Bar chart showing `actual_hours` vs. `planned_hours` (if available in history) or just `actual_hours` for the last 7 days.
2.  **Problems per Day**: Line or Bar chart showing `problems_solved`.
3.  **Completion Trend**: Line chart showing `completion_percent`.

## Implementation Plan
1.  Install `recharts`.
2.  Fetch `daily_logs` for the specified `user_id` ordered by `date` (limit to last 7).
3.  Transform data for Recharts consumption.
4.  Render the 3 defined charts in `AnalyticsSection`.

## NON-GOALS (Strictly Prohibited in this Phase)
*   **No heavy dashboards.**
*   **No date range filters (Fixed to last 7 days).**
*   **No predictive analytics.**
