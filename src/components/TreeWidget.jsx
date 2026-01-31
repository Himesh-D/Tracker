import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { useUserStats } from '../hooks/useUserStats';
import { getLevelInfo } from '../utils/levelSystem';
import { LiveSeed, LiveSprout, LiveShrub, LiveTree, LiveEternalTree } from './LiveTreeStages';

const AnimatedCounter = ({ value }) => {
  const spring = useSpring(value, { mass: 0.8, stiffness: 75, damping: 15 });
  const display = useTransform(spring, (current) => Math.round(current));

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  return <motion.span>{display}</motion.span>;
};

const TreeWidget = () => {
  const userId = localStorage.getItem('nexus_user_id');
  const { stats } = useUserStats(userId);
  const levelInfo = getLevelInfo(stats.xp);

  const getLiveTree = () => {
    switch (levelInfo.iconType) {
      case 'seed': return <LiveSeed />;
      case 'sprout': return <LiveSprout />;
      case 'shrub': return <LiveShrub />;
      case 'trees': return <LiveTree />;
      case 'flower': return <LiveEternalTree />;
      default: return <LiveSeed />;
    }
  };

  // Animation Variants
  const containerVariants = {
    hover: { scale: 1.02, transition: { type: "spring", stiffness: 300 } }
  };

  const treeContainerVariants = {
    initial: { scale: 0.9, opacity: 0 },
    animate: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.8 }
    }
  };

  return (
    <motion.div
      className="card dark-theme-card"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1.25rem',
        overflow: 'hidden',
        position: 'relative',
        userSelect: 'none',
        cursor: 'default',
        padding: '1.5rem'
      }}
      variants={containerVariants}
      whileHover="hover"
      layout
    >
      {/* Background Glow Effect - Subtle behind image */}
      <motion.div
        style={{
          position: 'absolute',
          top: '50%',
          left: '60px',
          width: '100px',
          height: '100px',
          background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, rgba(0,0,0,0) 70%)',
          transform: 'translate(-50%, -50%)',
          zIndex: 0
        }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <motion.div
        style={{
          width: '120px',
          height: '120px',
          borderRadius: 'var(--radius)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1,
          position: 'relative'
        }}
      >
        <motion.div
          key={levelInfo.iconType}
          variants={treeContainerVariants}
          initial="initial"
          animate="animate"
          style={{ width: '100%', height: '100%' }}
        >
          {getLiveTree()}
        </motion.div>
      </motion.div>

      <div style={{ flex: 1, zIndex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <div className="flex-between">
          <div>
            <h2 style={{ color: '#f8fafc', margin: 0, fontSize: '1.25rem' }}>{levelInfo.name}</h2>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '2px' }}>Level {levelInfo.level}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: 'var(--accent)', fontWeight: 'bold', fontSize: '1.1rem' }}>
              <AnimatedCounter value={stats.xp} /> <span style={{ fontSize: '0.8rem' }}>XP</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
              Target: {levelInfo.nextLevelXp || 'Max'}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div style={{
          height: '10px',
          backgroundColor: 'rgba(255,255,255,0.1)',
          borderRadius: 'calc(var(--radius) / 2)',
          overflow: 'hidden',
          position: 'relative'
        }}>
          <motion.div
            style={{
              height: '100%',
              backgroundColor: 'var(--accent)',
              borderRadius: 'calc(var(--radius) / 2)',
              position: 'relative',
              overflow: 'hidden'
            }}
            initial={{ width: 0 }}
            animate={{ width: `${levelInfo.progress}%` }}
            transition={{ type: "spring", stiffness: 40, damping: 15 }}
          >
            {/* Shimmer effect on bar */}
            <motion.div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
              }}
              animate={{ x: ['-100%', '100%'] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default TreeWidget;
