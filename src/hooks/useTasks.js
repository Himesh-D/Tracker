import { useState, useEffect, useCallback } from 'react';
import { dbService } from '../services/db';

export const useTasks = (userId) => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    const getTodayDate = () => {
        const d = new Date();
        return d.toISOString().split('T')[0];
    };

    const fetchTasks = useCallback(() => {
        if (!userId) return;
        setLoading(true);
        const today = getTodayDate();
        const data = dbService.getTasks(userId, today);
        setTasks(data);
        setLoading(false);
    }, [userId]);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    const addTask = async (title, plannedHours, plannedProblems) => {
        if (!userId) return;
        const newTask = {
            user_id: userId,
            date: getTodayDate(),
            title,
            planned_hours: Number(plannedHours),
            planned_problems: Number(plannedProblems)
        };
        dbService.addTask(newTask);
        fetchTasks(); // Refresh
    };

    const deleteTask = async (taskId) => {
        dbService.deleteTask(taskId);
        fetchTasks();
    };

    const updateTask = async (taskId, updates) => {
        dbService.updateTask(taskId, updates);
        fetchTasks();
    };

    return { tasks, loading, addTask, deleteTask, updateTask };
};
