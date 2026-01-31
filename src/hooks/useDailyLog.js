import { useState, useEffect, useCallback } from 'react';
import { dbService } from '../services/db';

export const useDailyLog = (userId) => {
    const [loading, setLoading] = useState(false);
    const [existingLog, setExistingLog] = useState(null);

    const getTodayDate = () => {
        const d = new Date();
        return d.toISOString().split('T')[0];
    };

    const fetchLog = useCallback(() => {
        if (!userId) return;
        const today = getTodayDate();
        const log = dbService.getDailyLog(userId, today);
        setExistingLog(log);
    }, [userId]);

    useEffect(() => {
        fetchLog();
    }, [fetchLog]);

    const saveLog = async (data) => {
        if (!userId) return false;
        setLoading(true);
        try {
            const today = getTodayDate();

            // 1. Calculate Statistics
            const tasks = dbService.getTasks(userId, today);
            const totalPlanned = tasks.reduce((sum, t) => sum + (t.planned_hours || 0), 0);
            const actualHours = Number(data.actualHours);

            let completionPercent = 0;
            if (totalPlanned > 0) {
                completionPercent = (actualHours / totalPlanned) * 100;
            }
            // Cap at 100? Spec doesn't strictly say, but usually good. 
            // Spec says "actual / total * 100", implies raw. Let's keep raw but maybe valid formatting.

            // 2. Fetch User for Streak Logic
            const user = dbService.getUser(userId);
            let newXp = user.xp;
            let newStreak = user.streak;
            let earnedXp = 0;

            // 3. Apply Gamification Laws (Phase 4 Spec)
            if (completionPercent >= 70) {
                earnedXp = 10;
                newStreak += 1;
                newXp += 10;
            } else if (completionPercent >= 40) {
                earnedXp = 2;
                // Streak unchanged
                newXp += 2;
            } else {
                earnedXp = 0;
                newStreak = 0; // Reset
            }

            // Check Longest Streak
            const longestStreak = Math.max(user.longest_streak, newStreak);

            // 4. Update Database
            // Update User
            dbService.updateUser(userId, {
                xp: newXp,
                streak: newStreak,
                longest_streak: longestStreak
                // Level update will happen in Phase 5 based on XP
            });

            // Save Log
            const logData = {
                user_id: userId,
                date: today,
                actual_hours: actualHours,
                problems_solved: Number(data.problemsSolved),
                notes: data.notes,
                completion_percent: Math.round(completionPercent),
                xp_earned: earnedXp
            };

            dbService.saveDailyLog(logData);

            fetchLog(); // Refresh state
            setLoading(false);

            // Return details for UI Toast
            return { success: true, earnedXp, newStreak };
        } catch (e) {
            console.error(e);
            setLoading(false);
            return { success: false };
        }
    };

    return { saveLog, existingLog, loading };
};
