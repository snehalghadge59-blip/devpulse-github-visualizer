import React from 'react';
import { PieChart, BarChart2 } from 'lucide-react';

export function StatCharts({ repos }) {
  if (!repos || repos.length === 0) return null;

  const languageCounts = {};
  let totalWithLang = 0;

  repos.forEach((r) => {
    if (r.language) {
      languageCounts[r.language] = (languageCounts[r.language] || 0) + 1;
      totalWithLang++;
    }
  });

  const languagePercentages = Object.entries(languageCounts)
    .map(([lang, count]) => ({
      lang,
      percentage: Math.round((count / totalWithLang) * 100),
      count
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const topStarredRepos = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 5);

  const maxStars = Math.max(...topStarredRepos.map((r) => r.stargazers_count), 1);
  const colors = ['#06b6d4', '#6366f1', '#10b981', '#f59e0b', '#ec4899'];

  return (
    <div className="grid-2" style={{ gap: '1.25rem' }}>
      <div className="glass-card" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <PieChart size={18} color="var(--accent-primary)" />
          <h4 style={{ fontSize: '1rem' }}>Primary Programming Languages</h4>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {languagePercentages.map((item, idx) => (
            <div key={item.lang}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', marginBottom: '0.25rem' }}>
                <span style={{ fontWeight: 600 }}>{item.lang}</span>
                <span style={{ color: 'var(--text-muted)' }}>{item.percentage}% ({item.count} repos)</span>
              </div>
              <div style={{ height: '8px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    width: `${item.percentage}%`,
                    backgroundColor: colors[idx % colors.length],
                    borderRadius: 'var(--radius-full)'
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <BarChart2 size={18} color="var(--accent-secondary)" />
          <h4 style={{ fontSize: '1rem' }}>Top Repositories by Star Count</h4>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {topStarredRepos.map((repo) => {
            const widthPct = Math.max(Math.round((repo.stargazers_count / maxStars) * 100), 8);
            return (
              <div key={repo.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.825rem', marginBottom: '0.25rem' }}>
                  <span style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>{repo.name}</span>
                  <span style={{ color: 'var(--accent-warning)', fontWeight: 700 }}>★ {repo.stargazers_count}</span>
                </div>
                <div style={{ height: '8px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${widthPct}%`,
                      background: 'var(--gradient-primary)',
                      borderRadius: 'var(--radius-full)'
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
