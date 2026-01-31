# Nexus Hub Walkthrough

## Overview
Nexus Hub is a gamified productivity tracker. We have successfully pivoted to a **Local Database** architecture and implemented the core "Tree Growth" gamification system.

## Features Implemented

### 1. Daily Tracking Engine
- **Tasks**: Create, Edit, Delete tasks.
- **Daily Logs**: Log actual hours, problems solved, and notes.
- **Persistence**: All data saved to Browser LocalStorage (`nexus_tasks`, `nexus_logs`).

### 2. Gamification Brain
- **XP System**: Earn XP based on daily completion % (Targets: 40%, 70%).
- **Streaks**: Maintain streaks by hitting >70% daily.
- **Leveling**: 5 stages from Seed to Blooming Tree.

### 3. Live Tree System (Phase 5 & 6)
- **Dynamic Visuals**: Tree icon evolves based on XP.
- **Animations**:
    - **Swaying**: Gentle wind effect.
    - **Glowing**: Pulse effect indicating "life".
    - **Growth**: Smooth transitions between levels.

### 4. Analytics Dashboard (Phase 7)
- **Tech**: Recharts.
- **Visuals**: Pie Chart showing study distribution.
- **Theme**: Light mode dashboard with a dedicated "Dark Mode" tree widget.

### 5. Focus Timer (Phase 8)
- **Pomodoro Style**: 25 min default.
- **Controls**: Start, Pause, Reset.
- **Feedback**: Toast notifications on completion.

## Tech Stack
- **Frontend**: React + Vite
- **Styling**: Vanilla CSS Variables (Light/Dark Mix)
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Database**: LocalStorage Adapter

## Next Steps
- [ ] Export Data feature.
- [ ] Mobile PWA support.
