import React from 'react';

export function Skeleton({ width = '100%', height = '20px', borderRadius = 'var(--radius-sm)' }) {
  return (
    <div
      style={{
        width,
        height,
        borderRadius,
        backgroundColor: 'var(--bg-tertiary)',
        opacity: 0.6
      }}
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
      <Skeleton height="24px" width="60%" />
      <Skeleton height="16px" width="90%" />
      <Skeleton height="16px" width="40%" />
    </div>
  );
}
