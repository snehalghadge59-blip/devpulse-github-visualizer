import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/common/Navbar';
import { ToastContainer } from './components/common/Toast';
import { Skeleton, CardSkeleton } from './components/common/Skeleton';
import { Modal } from './components/common/Modal';

import { UserSearch } from './components/devpulse/UserSearch';
import { ProfileHeader } from './components/devpulse/ProfileHeader';
import { RepoGrid } from './components/devpulse/RepoGrid';
import { RepoCompare } from './components/devpulse/RepoCompare';
import { StatCharts } from './components/devpulse/StatCharts';

import { githubApi } from './services/githubApi';
import { ArrowLeftRight, AlertTriangle } from 'lucide-react';

function AppContent() {
  const { addToast } = useApp();

  const [searchUsername, setSearchUsername] = useState('facebook');
  const [userProfile, setUserProfile] = useState(null);
  const [userRepos, setUserRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [compareTargetRepo, setCompareTargetRepo] = useState(null);

  const fetchGitHubData = async (username) => {
    setLoading(true);
    setError(null);
    try {
      const [profile, repos] = await Promise.all([
        githubApi.getUserProfile(username),
        githubApi.getUserRepos(username)
      ]);
      setUserProfile(profile);
      setUserRepos(repos);
      addToast(`Loaded GitHub analytics for @${username}`, 'success');
    } catch (err) {
      setError(err.message || 'Failed to fetch GitHub details.');
      addToast(err.message || 'API error', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!userProfile) {
      fetchGitHubData(searchUsername);
    }
  }, []);

  const handleOpenCompareModal = (repo) => {
    setCompareTargetRepo(repo);
    setIsCompareModalOpen(true);
  };

  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <UserSearch onSearch={fetchGitHubData} currentUsername={searchUsername} />

          {error && (
            <div className="glass-card" style={{ padding: '1.25rem', borderLeft: '4px solid var(--accent-danger)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <AlertTriangle size={22} color="var(--accent-danger)" />
              <div>
                <h4 style={{ color: 'var(--accent-danger)', fontSize: '0.95rem' }}>API Request Error</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{error}</p>
              </div>
            </div>
          )}

          {loading && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <Skeleton height="80px" width="100%" />
              </div>
              <div className="grid-2">
                <CardSkeleton />
                <CardSkeleton />
              </div>
            </div>
          )}

          {!loading && userProfile && (
            <>
              <ProfileHeader user={userProfile} />

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button onClick={() => setIsCompareModalOpen(true)} className="btn btn-outline">
                  <ArrowLeftRight size={16} /> Side-by-Side Repo Comparison Tool
                </button>
              </div>

              <StatCharts repos={userRepos} />
              <RepoGrid repos={userRepos} onSelectCompare={handleOpenCompareModal} />
            </>
          )}

          <Modal isOpen={isCompareModalOpen} onClose={() => setIsCompareModalOpen(false)} title="GitHub Repository Comparison Matrix">
            <RepoCompare initialRepo={compareTargetRepo} />
          </Modal>
        </div>
      </main>

      <footer style={{ borderTop: '1px solid var(--border-color)', padding: '1.5rem 0', textAlign: 'center', fontSize: '0.825rem', color: 'var(--text-muted)', background: 'var(--bg-secondary)' }}>
        <div style={{ maxWidth: '1250px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>DevPulse | Developer Analytics & Repository Intelligence</div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <span className="badge badge-cyan">React 18</span>
            <span className="badge badge-indigo">GitHub REST API</span>
            <span className="badge badge-emerald">SVG Visualizers</span>
          </div>
        </div>
      </footer>

      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
