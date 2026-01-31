import React from 'react';
import { Flame } from 'lucide-react';
import { useUserStats } from '../hooks/useUserStats';

const StreakCard = () => {
    const userId = localStorage.getItem('nexus_user_id');
    const { stats } = useUserStats(userId);

    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#f59e0b' }}>
                <Flame size={24} fill="#f59e0b" />
                <span style={{ fontWeight: 'bold' }}>Streak</span>
            </div>
            <div style={{ fontSize: '2.5rem', fontWeight: '800', lineHeight: 1 }}>
                {stats.streak}
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                Days
            </div>
        </div>
    );
};

export default StreakCard;
