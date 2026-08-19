import React, { useState } from 'react';
import { githubApi } from '../../services/githubApi';
import { useApp } from '../../context/AppContext';
import { ArrowLeftRight, Star } from 'lucide-react';

export function RepoCompare({ initialRepo }) {
  const { addToast } = useApp();

  const [repo1Name, setRepo1Name] = useState(initialRepo ? initialRepo.full_name : 'facebook/react');
  const [repo2Name, setRepo2Name] = useState('vuejs/core');
  const [comparisonData, setComparisonData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCompare = async (e) => {
    e?.preventDefault();
    if (!repo1Name.trim() || !repo2Name.trim()) return;

    setLoading(true);
    try {
      const data = await githubApi.compareRepos(repo1Name.trim(), repo2Name.trim());
      setComparisonData(data);
      addToast('Side-by-side comparison calculated!', 'success');
    } catch (err) {
      addToast(err.message || 'Failed to compare repositories.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="glass-card" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <ArrowLeftRight size={20} color="var(--accent-primary)" />
          <h3 style={{ fontSize: '1.15rem' }}>Side-by-Side Repository Matrix Comparison</h3>
        </div>

        <form onSubmit={handleCompare} className="grid-2" style={{ gap: '1rem', alignItems: 'flex-end' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Repository #1 (owner/repo)</label>
            <input type="text" className="input" placeholder="e.g. facebook/react" value={repo1Name} onChange={(e) => setRepo1Name(e.target.value)} required />
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Repository #2 (owner/repo)</label>
            <input type="text" className="input" placeholder="e.g. vuejs/core" value={repo2Name} onChange={(e) => setRepo2Name(e.target.value)} required />
          </div>
        </form>

        <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={handleCompare} disabled={loading} className="btn btn-primary" style={{ padding: '0.6rem 1.5rem' }}>
            {loading ? 'Comparing...' : 'Run Side-by-Side Comparison'}
          </button>
        </div>
      </div>

      {comparisonData && (
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h4 style={{ fontSize: '1.1rem', marginBottom: '1.25rem', textAlign: 'center' }}>Comparison Analysis Results</h4>

          <div className="grid-2" style={{ gap: '1.5rem' }}>
            <div className="glass-card" style={{ padding: '1.25rem', background: 'var(--bg-tertiary)' }}>
              <span className="badge badge-cyan" style={{ marginBottom: '0.5rem' }}>Repo 1</span>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--accent-primary)', marginBottom: '0.4rem' }}>{comparisonData.repo1.full_name}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem', minHeight: '40px' }}>{comparisonData.repo1.description}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.875rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.4rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Stars:</span>
                  <span style={{ fontWeight: 700, color: 'var(--accent-warning)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Star size={14} /> {comparisonData.repo1.stargazers_count.toLocaleString()}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.4rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Forks:</span>
                  <span style={{ fontWeight: 700 }}>{comparisonData.repo1.forks_count.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.4rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Open Issues:</span>
                  <span style={{ fontWeight: 700 }}>{comparisonData.repo1.open_issues_count.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>License:</span>
                  <span style={{ fontWeight: 600, color: 'var(--accent-emerald)' }}>{comparisonData.repo1.license?.spdx_id || 'N/A'}</span>
                </div>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '1.25rem', background: 'var(--bg-tertiary)' }}>
              <span className="badge badge-indigo" style={{ marginBottom: '0.5rem' }}>Repo 2</span>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--accent-secondary)', marginBottom: '0.4rem' }}>{comparisonData.repo2.full_name}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem', minHeight: '40px' }}>{comparisonData.repo2.description}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.875rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.4rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Stars:</span>
                  <span style={{ fontWeight: 700, color: 'var(--accent-warning)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Star size={14} /> {comparisonData.repo2.stargazers_count.toLocaleString()}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.4rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Forks:</span>
                  <span style={{ fontWeight: 700 }}>{comparisonData.repo2.forks_count.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.4rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Open Issues:</span>
                  <span style={{ fontWeight: 700 }}>{comparisonData.repo2.open_issues_count.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>License:</span>
                  <span style={{ fontWeight: 600, color: 'var(--accent-emerald)' }}>{comparisonData.repo2.license?.spdx_id || 'N/A'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
