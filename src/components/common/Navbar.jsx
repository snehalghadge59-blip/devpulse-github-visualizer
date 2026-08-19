import React from 'react';
import { useApp } from '../../context/AppContext';
import { GitBranch, Sun, Moon } from 'lucide-react';

export function Navbar() {
  const { theme, toggleTheme } = useApp();

  return (
    <header className="glass-card" style={{ borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0, position: 'sticky', top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: '1250px', margin: '0 auto', padding: '0.8rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ background: 'var(--gradient-primary)', padding: '0.5rem', borderRadius: 'var(--radius-sm)', color: '#fff', display: 'flex' }}>
            <GitBranch size={22} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.25rem' }}>
              DevPulse <span className="gradient-text">GitHub Visualizer</span>
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
              Developer Analytics & Repository Intelligence
            </div>
          </div>
        </div>

        <button onClick={toggleTheme} className="btn btn-secondary" style={{ padding: '0.55rem', borderRadius: 'var(--radius-full)' }}>
          {theme === 'dark' ? <Sun size={18} color="#f59e0b" /> : <Moon size={18} color="#06b6d4" />}
        </button>

      </div>
    </header>
  );
}
