import React, { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { dbService } from '../services/db';

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#6366f1'];

const AnalyticsSection = () => {
    const [data, setData] = useState([]);
    const userId = localStorage.getItem('nexus_user_id');

    useEffect(() => {
        if (userId) {
            const logs = dbService.getRecentLogs(userId, 7);

            // Filter out days with 0 hours to avoid messy pie
            const chartData = logs
                .filter(log => Number(log.actual_hours) > 0)
                .map(log => ({
                    name: new Date(log.date).toLocaleDateString('en-US', { weekday: 'short' }),
                    value: Number(log.actual_hours)
                }));
            setData(chartData);
        }
    }, [userId]);

    if (data.length === 0) {
        return (
            <div className="card" style={{ height: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                <p>No study data available.</p>
                <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>Log some hours to see the chart!</span>
            </div>
        );
    }

    return (
        <div className="card" style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ marginBottom: '0.5rem' }}>Weekly Distribution</h3>
            <div style={{ flex: 1, width: '100%', minHeight: '0' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="var(--bg-secondary)" strokeWidth={2} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'var(--bg-primary)',
                                borderColor: 'var(--border)',
                                color: 'var(--text-primary)',
                                borderRadius: 'var(--radius)'
                            }}
                            itemStyle={{ color: 'var(--text-primary)' }}
                        />
                        <Legend verticalAlign="bottom" height={36} />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default AnalyticsSection;
