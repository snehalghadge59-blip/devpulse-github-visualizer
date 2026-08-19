import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { useDebounce } from '../../hooks/useDebounce';
import { Search, History, GitBranch } from 'lucide-react';

export function UserSearch({ onSearch, currentUsername }) {
  const { searchHistory, dispatch } = useApp();
  const [inputVal, setInputVal] = useState(currentUsername || '');
  const debouncedUsername = useDebounce(inputVal, 600);

  useEffect(() => {
    if (debouncedUsername.trim() && debouncedUsername !== currentUsername) {
      onSearch(debouncedUsername.trim());
      dispatch({ type: 'ADD_SEARCH_HISTORY', payload: debouncedUsername.trim() });
    }
  }, [debouncedUsername]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputVal.trim()) {
      onSearch(inputVal.trim());
      dispatch({ type: 'ADD_SEARCH_HISTORY', payload: inputVal.trim() });
    }
  };

  const handleSelectHistory = (username) => {
    setInputVal(username);
    onSearch(username);
  };

  return (
    <div className="glass-card" style={{ padding: '1.25rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <GitBranch size={22} color="var(--accent-primary)" />
          <h3 style={{ fontSize: '1.15rem' }}>GitHub User & Repository Explorer</h3>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
          <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            className="input"
            style={{ paddingLeft: '2.6rem', fontSize: '0.95rem' }}
            placeholder="Search GitHub username (e.g. facebook, octocat, torvalds)..."
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ padding: '0.65rem 1.4rem' }}>
          Analyze Developer
        </button>
      </form>

      {searchHistory.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.9rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
            <History size={12} /> Recent:
          </span>
          {searchHistory.map((user) => (
            <button
              key={user}
              onClick={() => handleSelectHistory(user)}
              className="badge badge-cyan"
              style={{ border: 'none', cursor: 'pointer', fontSize: '0.72rem', textTransform: 'none' }}
            >
              @{user}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
