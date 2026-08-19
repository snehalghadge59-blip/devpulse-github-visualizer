import React from 'react';
import { Users, FolderGit2, Star, MapPin, Building, ExternalLink, Calendar } from 'lucide-react';

export function ProfileHeader({ user }) {
  if (!user) return null;

  const joinDate = user.created_at ? new Date(user.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short' }) : 'N/A';

  return (
    <div className="glass-card" style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem', flexWrap: 'wrap' }}>
        <img
          src={user.avatar_url}
          alt={user.name || user.login}
          style={{
            width: '90px',
            height: '90px',
            borderRadius: 'var(--radius-full)',
            border: '3px solid var(--accent-primary)',
            boxShadow: 'var(--shadow-glow)'
          }}
        />

        <div style={{ flex: 1, minWidth: '240px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>{user.name || user.login}</h2>
              <a href={user.html_url} target="_blank" rel="noreferrer" style={{ fontSize: '0.9rem', color: 'var(--accent-primary)', display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                @{user.login} <ExternalLink size={14} />
              </a>
            </div>
            <span className="badge badge-emerald">Verified Profile</span>
          </div>

          {user.bio && (
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>{user.bio}</p>
          )}

          <div style={{ display: 'flex', gap: '1.25rem', marginTop: '0.8rem', flexWrap: 'wrap', fontSize: '0.825rem', color: 'var(--text-muted)' }}>
            {user.company && <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Building size={14} /> {user.company}</span>}
            {user.location && <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><MapPin size={14} /> {user.location}</span>}
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Calendar size={14} /> Joined {joinDate}</span>
          </div>
        </div>
      </div>

      <div className="grid-3" style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)', gap: '1rem' }}>
        <div className="glass-card" style={{ padding: '0.9rem 1.25rem', textAlign: 'center', background: 'var(--bg-tertiary)' }}>
          <FolderGit2 size={20} color="var(--accent-primary)" style={{ margin: '0 auto 0.3rem' }} />
          <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>{user.public_repos}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Public Repos</div>
        </div>

        <div className="glass-card" style={{ padding: '0.9rem 1.25rem', textAlign: 'center', background: 'var(--bg-tertiary)' }}>
          <Users size={20} color="var(--accent-secondary)" style={{ margin: '0 auto 0.3rem' }} />
          <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>{user.followers}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Followers</div>
        </div>

        <div className="glass-card" style={{ padding: '0.9rem 1.25rem', textAlign: 'center', background: 'var(--bg-tertiary)' }}>
          <Star size={20} color="var(--accent-warning)" style={{ margin: '0 auto 0.3rem' }} />
          <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>{user.following}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Following</div>
        </div>
      </div>
    </div>
  );
}
