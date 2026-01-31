import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Check, X, Circle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTasks } from '../hooks/useTasks';
import toast from 'react-hot-toast';

const TaskList = ({ userId }) => {
    const { tasks, loading, addTask, deleteTask, updateTask } = useTasks(userId);

    const [isAdding, setIsAdding] = useState(false);
    const [newTask, setNewTask] = useState({ title: '', hours: '', problems: '' });

    // Inline Edit State
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState('');

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!newTask.title) return;

        await addTask(newTask.title, newTask.hours, newTask.problems);
        toast.success("Task added to plan!");

        setNewTask({ title: '', hours: '', problems: '' });
        setIsAdding(false);
    };

    const startEdit = (task) => {
        setEditingId(task.id);
        setEditTitle(task.title);
    };

    const saveEdit = async () => {
        if (editTitle.trim()) {
            await updateTask(editingId, { title: editTitle });
            toast.success("Task updated");
            setEditingId(null);
            setEditTitle('');
        }
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditTitle('');
    };

    const toggleComplete = async (task) => {
        await updateTask(task.id, { completed: !task.completed });
        if (!task.completed) {
            toast.success("Task completed! 🎉");
        }
    };

    if (loading) {
        return (
            <div className="card">
                <div style={{ marginBottom: '1rem', height: '24px', width: '40%', backgroundColor: 'var(--bg-secondary)', borderRadius: 'calc(var(--radius) / 3)' }} />
                <div className="flex-col" style={{ gap: '0.75rem' }}>
                    {[1, 2, 3].map(i => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0.5 }}
                            animate={{ opacity: 1 }}
                            transition={{ repeat: Infinity, duration: 0.8, repeatType: "reverse" }}
                            style={{
                                height: '50px',
                                backgroundColor: 'var(--bg-secondary)',
                                borderRadius: 'var(--radius)'
                            }}
                        />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="card">
            <div className="flex-between" style={{ marginBottom: '1rem' }}>
                <h3>Today's Plan</h3>
                <motion.button
                    onClick={() => setIsAdding(!isAdding)}
                    className="btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}
                >
                    <Plus size={16} /> Add Task
                </motion.button>
            </div>

            <AnimatePresence mode="popLayout">
                {isAdding && (
                    <motion.form
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        onSubmit={handleAdd}
                        className="flex-col"
                        style={{ marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)', overflow: 'hidden' }}
                    >
                        <input
                            autoFocus
                            type="text"
                            placeholder="Task Title"
                            value={newTask.title}
                            onChange={e => setNewTask({ ...newTask, title: e.target.value })}
                            required
                        />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                            <input
                                type="number"
                                placeholder="Target Hours"
                                value={newTask.hours}
                                onChange={e => setNewTask({ ...newTask, hours: e.target.value })}
                            />
                            <input
                                type="number"
                                placeholder="Target Problems"
                                value={newTask.problems}
                                onChange={e => setNewTask({ ...newTask, problems: e.target.value })}
                            />
                        </div>
                        <motion.button
                            type="submit"
                            className="btn"
                            style={{ width: '100%' }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Save Task
                        </motion.button>
                    </motion.form>
                )}
            </AnimatePresence>

            <div className="flex-col" style={{ gap: '0.75rem' }}>
                <AnimatePresence initial={false} mode="popLayout">
                    {tasks.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '1rem', fontStyle: 'italic' }}
                        >
                            No tasks planned yet. seed your day!
                        </motion.div>
                    ) : (
                        tasks.map(task => (
                            <motion.div
                                key={task.id}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.03)' }}
                                className="task-item"
                                style={{ opacity: task.completed ? 0.6 : 1 }}
                            >
                                {editingId === task.id ? (
                                    <div style={{ flex: 1, display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                        <input
                                            autoFocus
                                            type="text"
                                            value={editTitle}
                                            onChange={(e) => setEditTitle(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                                            style={{ flex: 1 }}
                                        />
                                        <motion.button
                                            onClick={saveEdit}
                                            className="icon-btn"
                                            style={{ color: 'var(--accent)', cursor: 'pointer' }}
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                        >
                                            <Check size={18} />
                                        </motion.button>
                                        <motion.button
                                            onClick={cancelEdit}
                                            className="icon-btn"
                                            style={{ color: 'var(--text-secondary)', cursor: 'pointer' }}
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                        >
                                            <X size={18} />
                                        </motion.button>
                                    </div>
                                ) : (
                                    <>
                                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flex: 1 }}>
                                            <motion.button
                                                onClick={() => toggleComplete(task)}
                                                className="icon-btn"
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                                style={{ color: task.completed ? 'var(--accent)' : 'var(--text-secondary)' }}
                                            >
                                                {task.completed ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                                            </motion.button>
                                            <div style={{ flex: 1 }}>
                                                <div style={{
                                                    fontWeight: '500',
                                                    textDecoration: task.completed ? 'line-through' : 'none',
                                                    color: task.completed ? 'var(--text-secondary)' : 'inherit'
                                                }}>
                                                    {task.title}
                                                </div>
                                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                                    {task.planned_hours || 0}h • {task.planned_problems || 0} probs
                                                </div>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <motion.button
                                                onClick={() => startEdit(task)}
                                                className="icon-btn"
                                                whileHover={{ scale: 1.1, color: 'var(--text-primary)' }}
                                                whileTap={{ scale: 0.9 }}
                                            >
                                                <Edit2 size={16} />
                                            </motion.button>
                                            <motion.button
                                                onClick={() => deleteTask(task.id)}
                                                className="icon-btn"
                                                style={{ color: '#ef4444' }}
                                                whileHover={{ scale: 1.1, color: '#f87171' }}
                                                whileTap={{ scale: 0.9 }}
                                            >
                                                <Trash2 size={16} />
                                            </motion.button>
                                        </div>
                                    </>
                                )}
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default TaskList;
