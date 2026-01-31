// Local Database Service (Mimics "MySQL Lite" / Firestore)
// Uses LocalStorage for persistence

const TASKS_KEY = 'nexus_tasks';
const LOGS_KEY = 'nexus_logs';

const getStore = (key) => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
};

const setStore = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
};

export const dbService = {
    // --- TASKS OPERATIONS ---

    getTasks: (userId, date) => {
        const tasks = getStore(TASKS_KEY);
        return tasks.filter(t => t.user_id === userId && t.date === date);
    },

    addTask: (task) => {
        const tasks = getStore(TASKS_KEY);
        const newTask = { ...task, id: Date.now().toString() };
        tasks.push(newTask);
        setStore(TASKS_KEY, tasks);
        return newTask;
    },

    updateTask: (taskId, updates) => {
        const tasks = getStore(TASKS_KEY);
        const index = tasks.findIndex(t => t.id === taskId);
        if (index !== -1) {
            tasks[index] = { ...tasks[index], ...updates };
            setStore(TASKS_KEY, tasks);
            return true;
        }
        return false;
    },

    deleteTask: (taskId) => {
        const tasks = getStore(TASKS_KEY);
        const newTasks = tasks.filter(t => t.id !== taskId);
        setStore(TASKS_KEY, newTasks);
    },

    // --- DAILY LOG OPERATIONS ---

    getDailyLog: (userId, date) => {
        const logs = getStore(LOGS_KEY);
        return logs.find(l => l.user_id === userId && l.date === date) || null;
    },

    saveDailyLog: (logData) => {
        const logs = getStore(LOGS_KEY);
        const index = logs.findIndex(l => l.user_id === logData.user_id && l.date === logData.date);

        if (index !== -1) {
            // Update
            logs[index] = { ...logs[index], ...logData };
            setStore(LOGS_KEY, logs);
        } else {
            // Create
            const newLog = { ...logData, id: Date.now().toString() };
            logs.push(newLog);
            setStore(LOGS_KEY, logs);
        }
        return true;
    },

    getRecentLogs: (userId, limit = 7) => {
        const logs = getStore(LOGS_KEY);
        // Filter by user, Sort by date descending, then Take limit
        return logs
            .filter(l => l.user_id === userId)
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, limit)
            .reverse(); // Return chronological for charts
    },

    // --- USERS OPERATIONS ---

    getUser: (userId) => {
        const users = getStore('nexus_users');
        let user = users.find(u => u.id === userId);
        if (!user) {
            user = {
                id: userId,
                xp: 0,
                streak: 0,
                longest_streak: 0,
                level: 'Seed'
            };
            users.push(user);
            setStore('nexus_users', users);
        }
        return user;
    },

    updateUser: (userId, updates) => {
        const users = getStore('nexus_users');
        const index = users.findIndex(u => u.id === userId);
        if (index !== -1) {
            users[index] = { ...users[index], ...updates };
            setStore('nexus_users', users);
            return users[index];
        }
        return null;
    }
};
