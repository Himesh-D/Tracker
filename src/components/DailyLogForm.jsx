import React, { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { useDailyLog } from '../hooks/useDailyLog';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const DailyLogForm = ({ userId }) => {
    // ... existing hook logic ... 
    const { saveLog, existingLog, loading } = useDailyLog(userId);
    const [formData, setFormData] = useState({
        actualHours: '',
        problemsSolved: '',
        notes: ''
    });

    useEffect(() => {
        if (existingLog) {
            setFormData({
                actualHours: existingLog.actual_hours || '',
                problemsSolved: existingLog.problems_solved || '',
                notes: existingLog.notes || ''
            });
        }
    }, [existingLog]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!userId) return;

        const result = await saveLog(formData);
        if (result.success) {
            if (existingLog) {
                toast.success("Log updated successfully!");
            } else {
                toast.success(`Day completed! +${result.earnedXp} XP 🌟`);
                if (result.earnedXp >= 10) toast("Streak Increased! 🔥", { icon: '🔥' });
            }
        } else {
            toast.error("Failed to save log. Please try again.");
        }
    };

    if (!userId) return null;

    return (
        <div className="card">
            <h3 style={{ marginBottom: '1rem' }}>End of Day Log</h3>
            <form onSubmit={handleSubmit} className="flex-col">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="flex-col">
                        <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Actual Hours</label>
                        <input
                            type="number"
                            value={formData.actualHours}
                            onChange={e => setFormData({ ...formData, actualHours: e.target.value })}
                            placeholder="0"
                            required
                        />
                    </div>
                    <div className="flex-col">
                        <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Problems Solved</label>
                        <input
                            type="number"
                            value={formData.problemsSolved}
                            onChange={e => setFormData({ ...formData, problemsSolved: e.target.value })}
                            placeholder="0"
                            required
                        />
                    </div>
                </div>

                <div className="flex-col">
                    <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Notes / Reflection</label>
                    <textarea
                        rows="3"
                        value={formData.notes}
                        onChange={e => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="How did it go today?"
                        style={{ resize: 'none' }}
                    />
                </div>

                <motion.button
                    type="submit"
                    className="btn"
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'center', gap: '0.5rem', opacity: loading ? 0.7 : 1 }}
                >
                    <Save size={18} /> {loading ? 'Saving...' : (existingLog ? 'Update Log' : 'Complete Day')}
                </motion.button>
            </form>
        </div>
    );
};

export default DailyLogForm;
