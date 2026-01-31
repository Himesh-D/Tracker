import React, { useEffect, useState } from 'react';
import TreeWidget from './components/TreeWidget';
import StreakCard from './components/StreakCard';
import TaskList from './components/TaskList';
import DailyLogForm from './components/DailyLogForm';
import AnalyticsSection from './components/AnalyticsSection';
import FocusTimer from './components/FocusTimer';
import { Toaster } from 'react-hot-toast';

function App() {
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    // Generate or retrieve a persistent User ID for this browser
    let storedId = localStorage.getItem('nexus_user_id');
    if (!storedId) {
      storedId = 'user_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('nexus_user_id', storedId);
    }
    setUserId(storedId);
  }, []);

  if (!userId) return <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Loading Nexus Hub...</div>;

  return (
    <div style={{ minHeight: '100vh', padding: '1rem' }}>

      {/* Header removed per user request */}


      <main style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.5rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Left Column (Main Action Loop) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Top Section */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
            <TreeWidget />
            <StreakCard />
          </div>

          {/* Middle Section */}
          <TaskList userId={userId} />

          {/* Bottom Section */}
          <DailyLogForm userId={userId} />
        </div>

        {/* Right Column (Analytics - Side) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <FocusTimer />
          <AnalyticsSection />
        </div>
      </main>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: 'var(--bg-secondary)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border)',
          },
        }}
      />
    </div>
  );
}

export default App;
