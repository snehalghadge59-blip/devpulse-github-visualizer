import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Star, GitFork, ExternalLink, Bookmark, BookmarkCheck, Search } from 'lucide-react';

export function RepoGrid({ repos, onSelectCompare }) {
  const { pinnedRepos, dispatch, addToast } = useApp();
  const [filterText, setFilterText] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('All');

  if (!repos || repos.length === 0) {
    return (
      <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        No public repositories found.
      </div>
    );
  }

  const languages = ['All', ...new Set(repos.map((r) => r.language).filter(Boolean))];

  const filteredRepos = repos.filter((repo) => {
    const matchesText = repo.name.toLowerCase().includes(filterText.toLowerCase()) || (repo.description && repo.description.toLowerCase().includes(filterText.toLowerCase()));
    const matchesLang = selectedLanguage === 'All' || repo.language === selectedLanguage;
    return matchesText && matchesLang;
  });

  const handleTogglePin = (repo) => {
    const isPinned = pinnedRepos.some((r) => r.id === repo.id);
    if (isPinned) {
      dispatch({ type: 'UNPIN_REPO', payload: repo.id });
      addToast(`Unpinned ${repo.name}`, 'info');
    } else {
      dispatch({ type: 'PIN_REPO', payload: repo });
      addToast(`Pinned ${repo.name} to favorites`, 'success');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="glass-card" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <h3 style={{ fontSize: '1.1rem' }}>Repositories ({filteredRepos.length})</h3>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', flex: 1, justifyContent: 'flex-end' }}>
          <div style={{ position: 'relative', width: '220px' }}>
            <Search size={15} color="var(--text-muted)" style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              className="input"
              style={{ paddingLeft: '2.2rem', padding: '0.45rem 0.8rem', fontSize: '0.85rem' }}
              placeholder="Filter repositories..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
            />
          </div>

          <select
            className="select"
            style={{ width: '160px', padding: '0.45rem 0.8rem', fontSize: '0.85rem' }}
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                Lang: {lang}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid-2">
        {filteredRepos.map((repo) => {
          const isPinned = pinnedRepos.some((r) => r.id === repo.id);
          return (
            <div key={repo.id} className="glass-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.4rem' }}>
                  <a href={repo.html_url} target="_blank" rel="noreferrer" style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--accent-primary)' }}>
                    {repo.name} <ExternalLink size={14} style={{ display: 'inline', marginLeft: '2px' }} />
                  </a>
                  <button onClick={() => handleTogglePin(repo)} className="btn btn-secondary btn-sm" style={{ padding: '0.25rem 0.4rem' }}>
                    {isPinned ? <BookmarkCheck size={16} color="var(--accent-success)" /> : <Bookmark size={16} />}
                  </button>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem', minHeight: '38px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {repo.description || 'No description provided.'}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  {repo.language && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent-primary)' }} />
                      {repo.language}
                    </span>
                  )}
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                    <Star size={14} color="var(--accent-warning)" /> {repo.stargazers_count}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                    <GitFork size={14} /> {repo.forks_count}
                  </span>
                </div>

                <button onClick={() => onSelectCompare(repo)} className="btn btn-outline btn-sm" style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem' }}>
                  Compare
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
