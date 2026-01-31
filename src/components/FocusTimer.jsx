import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Zap, Edit3 } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const FocusTimer = () => {
    const [customMinutes, setCustomMinutes] = useState(25);
    const [isEditingTime, setIsEditingTime] = useState(false);
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState('focus'); // 'focus' | 'break'
    const totalTime = mode === 'focus' ? customMinutes * 60 : 5 * 60;

    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(timeLeft => timeLeft - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            const msg = mode === 'focus' ? "Focus Session Complete! +50 XP 🌟" : "Break over! Back to work. 🚀";
            toast.success(msg, { duration: 5000, icon: '⏰' });
            // Clean reset
            if (mode === 'focus') {
                setMode('break');
                setTimeLeft(5 * 60);
            } else {
                setMode('focus');
                setTimeLeft(customMinutes * 60);
            }
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft, mode, customMinutes]);

    const toggleTimer = () => setIsActive(!isActive);

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(mode === 'focus' ? customMinutes * 60 : 5 * 60);
    };

    const handleCustomTimeChange = (e) => {
        const value = parseInt(e.target.value) || 1;
        const clampedValue = Math.max(1, Math.min(120, value)); // 1-120 minutes
        setCustomMinutes(clampedValue);
        if (!isActive) {
            setTimeLeft(clampedValue * 60);
        }
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')} `;
    };

    // Circular Progress Logic
    const radius = 80;
    const circumference = 2 * Math.PI * radius;
    const progressOffset = circumference - ((totalTime - timeLeft) / totalTime) * circumference;
    const strokeColor = mode === 'focus' ? 'var(--accent)' : '#3b82f6'; // Green or Blue

    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', zIndex: 1, width: '100%', justifyContent: 'center' }}>
                <Zap size={18} fill={isActive ? "currentColor" : "none"} style={{ color: 'var(--text-secondary)' }} />
                {isEditingTime && mode === 'focus' ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <input
                            type="number"
                            value={customMinutes}
                            onChange={handleCustomTimeChange}
                            onBlur={() => setIsEditingTime(false)}
                            autoFocus
                            min="1"
                            max="120"
                            style={{
                                width: '60px',
                                padding: '0.25rem 0.5rem',
                                fontSize: '0.8rem',
                                textAlign: 'center',
                                fontWeight: 600
                            }}
                        />
                        <span style={{ fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                            min
                        </span>
                    </div>
                ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                            {mode === 'focus' ? `${customMinutes}-Minute Focus` : 'Short Break'}
                        </span>
                        {mode === 'focus' && !isActive && (
                            <motion.button
                                onClick={() => setIsEditingTime(true)}
                                className="icon-btn"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                <Edit3 size={14} />
                            </motion.button>
                        )}
                    </div>
                )}
            </div>

            <div style={{ position: 'relative', width: '220px', height: '220px', display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '2rem' }}>
                {/* SVG Circle */}
                <svg width="220" height="220" style={{ transform: 'rotate(-90deg)' }}>
                    {/* Track */}
                    <circle
                        cx="110" cy="110" r={radius}
                        stroke="var(--border)" strokeWidth="8" fill="transparent"
                    />
                    {/* Progress */}
                    <motion.circle
                        cx="110" cy="110" r={radius}
                        stroke={strokeColor} strokeWidth="8" fill="transparent"
                        strokeDasharray={circumference}
                        strokeLinecap="round"
                        animate={{ strokeDashoffset: progressOffset }}
                        transition={{ duration: 1, ease: "linear" }}
                        style={{ filter: isActive ? `drop - shadow(0 0 6px ${strokeColor})` : 'none' }}
                    />
                </svg>

                {/* Timer Text */}
                <div style={{ position: 'absolute', textAlign: 'center' }}>
                    <motion.div
                        style={{ fontSize: '2.5rem', fontWeight: 700, fontVariantNumeric: 'tabular-nums', lineHeight: 1, color: 'var(--text-primary)' }}
                        animate={{ scale: isActive ? [1, 1.05, 1] : 1 }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    >
                        {formatTime(timeLeft)}
                    </motion.div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                        {isActive ? 'Running...' : 'Paused'}
                    </div>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
                <motion.button
                    onClick={toggleTimer}
                    className="btn"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                        flex: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        height: '48px',
                        fontSize: '1rem',
                        backgroundColor: isActive ? 'var(--bg-primary)' : 'var(--accent)',
                        color: isActive ? 'var(--text-primary)' : 'white',
                        border: isActive ? '1px solid var(--border)' : 'none'
                    }}
                >
                    {isActive ? <><Pause size={20} /> Pause</> : <><Play size={20} fill="currentColor" /> Start Focus</>}
                </motion.button>

                <motion.button
                    onClick={resetTimer}
                    className="btn"
                    style={{ flex: 1, backgroundColor: 'var(--bg-primary)', color: 'var(--text-secondary)', border: '1px solid var(--border)', height: '48px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                    whileHover={{ scale: 1.02, backgroundColor: 'var(--bg-secondary)', color: 'var(--danger)' }}
                    whileTap={{ scale: 0.98 }}
                >
                    <RotateCcw size={20} />
                </motion.button>
            </div>
        </div>
    );
};

export default FocusTimer;

