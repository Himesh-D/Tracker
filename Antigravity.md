# Daily Tracker + Tree Gamification System - Master Specification

## System Overview
**Product:** Daily Tracker + Tree Gamification System  
**Route:** `/tracker`

**Purpose:**
Help students:
- Plan their day
- Track study/work hours
- Track problems solved
- Maintain streaks
- Grow a virtual tree

**Core Emotional Loop:**
Plan → Do → Log → Grow → Repeat

The **Tree Growth System** is the MAIN USP and emotional hook.

## Infrastructure Laws
**Tech Stack (LOCKED):**
- **Frontend:** React
- **Backend:** Firebase (client-only)
- **Services:** Firebase Auth, Firestore, Firebase Analytics
----------------------------------------
LOCAL DATABASE CONTRACT
----------------------------------------

The system uses a LocalStorage-based adapter (`src/services/db.js`) to mimic persistence.

Rules:
*   **Do NOT** use Firebase.
*   **Do NOT** use server-side databases.
*   **Client-only** persistence via `localStorage`.
*   **Keys**: `nexus_tasks`, `nexus_logs`, `nexus_users`, `nexus_user_id`.
*   **Service**: All data access must go through `dbService`.

## Database Structure (LOCKED)
### Firestore Collections

**Collection: `tasks`**
```json
{
  "user_id": "string",
  "date": "string (ISO/YYYY-MM-DD)",
  "title": "string",
  "planned_hours": "number",
  "planned_problems": "number"
}
```

**Collection: `daily_logs`**
```json
{
  "user_id": "string",
  "date": "string (ISO/YYYY-MM-DD)",
  "actual_hours": "number",
  "problems_solved": "number",
  "completion_percent": "number",
  "xp_earned": "number",
  "notes": "string"
}
```

**Collection: `users`**
```json
{
  "xp": "number",
  "streak": "number",
  "longest_streak": "number",
  "level": "string"
}
```

## Implementation Phases
All future development must follow the phase files linked below. Any feature not written in the referenced phase files is OUT OF SCOPE and must NOT be implemented.

1.  **[Phase 1: UI Skeleton](./phases/ui-skeleton/Antigravity-1.md)** - Static UI, no backend.
2.  **[Phase 2: Tasks Engine](./phases/tasks-engine/Antigravity-2.md)** - Connect Firestore, Task CRUD.
3.  **[Phase 3: Daily Log Engine](./phases/daily-log-engine/Antigravity-3.md)** - Logging logic.
4.  **[Phase 4: XP + Streak Brain](./phases/xp-streak-brain/Antigravity-4.md)** - Gamification logic.
5.  **[Phase 5: Tree Growth System](./phases/tree-growth-system/Antigravity-5.md)** - Tree visuals and progression.
6.  **[Phase 6: Animations & Polish](./phases/animations-polish/Antigravity-6.md)** - Framer Motion effects.
7.  **[Phase 7: Analytics Visuals](./phases/analytics-visuals/Antigravity-7.md)** - Recharts visualization.

## Strict Rules
*   **Do NOT** invent new Firebase configs.
*   **Do NOT** replace the initial setup.
*   **Do NOT** invent features.
*   **Do NOT** combine phases.
*   **Do NOT** add AI, calendar, social, notifications, or extra gamification.
