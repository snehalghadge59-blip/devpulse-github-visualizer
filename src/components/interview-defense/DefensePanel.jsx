import React, { useState } from 'react';
import { ShieldCheck, Code, Layers, Globe, Layout, HelpCircle } from 'lucide-react';

export function DefensePanel() {
  const [activeSkillId, setActiveSkillId] = useState('rest-api');

  const skillsMap = [
    {
      id: 'rest-api',
      skillName: '1. REST API Integration & Error Catching',
      icon: Globe,
      badge: 'GitHub REST API v3',
      summary: 'Demonstrated via live GitHub REST API v3 user/repo fetching, rate limit detection, and status checking.',
      codeExamples: [
        {
          file: 'src/services/githubApi.js',
          concept: 'GitHub REST API Error Handling',
          snippet: `async getUserProfile(username) {\n  const response = await fetch(\`https://api.github.com/users/\${username}\`);\n  if (response.status === 404) throw new Error("User not found");\n  if (response.status === 403) throw new Error("Rate limit exceeded");\n  return await response.json();\n}`
        }
      ],
      interviewAnswer:
        "Q: 'How did you handle external API integration in DevPulse?'\nAnswer: 'I built a dedicated API service module wrapping GitHub REST API v3. It handles HTTP status checks (404, 403 rate limits) gracefully and surfaces user feedback through toast notifications.'"
    },
    {
      id: 'react-es6',
      skillName: '2. React Custom Hooks & Debouncing',
      icon: Code,
      badge: 'React & ES6+',
      summary: 'Demonstrated through custom hooks like useDebounce to eliminate unnecessary API requests while typing in search inputs.',
      codeExamples: [
        {
          file: 'src/hooks/useDebounce.js',
          concept: 'Custom Input Debounce Hook',
          snippet: `export function useDebounce(value, delay = 500) {\n  const [debouncedValue, setDebouncedValue] = useState(value);\n  useEffect(() => {\n    const handler = setTimeout(() => setDebouncedValue(value), delay);\n    return () => clearTimeout(handler);\n  }, [value, delay]);\n  return debouncedValue;\n}`
        }
      ],
      interviewAnswer:
        "Q: 'How do you prevent excessive API requests on search input change?'\nAnswer: 'In DevPulse, I created a custom useDebounce hook. It delays trigger execution by 600ms, ensuring that API requests are fired only when the user finishes typing.'"
    },
    {
      id: 'state-management',
      skillName: '3. State Management (Context API & Reducer)',
      icon: Layers,
      badge: 'State Spec',
      summary: 'Demonstrated using React Context API + useReducer for pinned repositories, search history chips, and theme toggling.',
      codeExamples: [
        {
          file: 'src/context/AppContext.jsx',
          concept: 'Pinned Repos & Search History Reducer',
          snippet: `function appReducer(state, action) {\n  switch (action.type) {\n    case 'PIN_REPO': return { ...state, pinnedRepos: [action.payload, ...state.pinnedRepos] };\n    case 'ADD_SEARCH_HISTORY': return { ...state, searchHistory: updatedHistory };\n  }\n}`
        }
      ],
      interviewAnswer:
        "Q: 'How do you manage favorite repositories and history state?'\nAnswer: 'I implemented React Context API combined with useReducer to store pinned repos and search history in global state and persist them to browser localStorage.'"
    },
    {
      id: 'responsive-design',
      skillName: '4. HTML5, CSS3 & Data Visualization',
      icon: Layout,
      badge: 'CSS & Visual Charts',
      summary: 'Demonstrated through responsive grid layouts and custom CSS/SVG progress meters for language breakdowns and star stats.',
      codeExamples: [
        {
          file: 'src/components/devpulse/StatCharts.jsx',
          concept: 'CSS Grid & Percentage Meters',
          snippet: `const widthPct = Math.round((repo.stargazers_count / maxStars) * 100);\nreturn (\n  <div style={{ height: '8px', width: \`\${widthPct}%\`, background: 'var(--gradient-primary)' }} />\n);`
        }
      ],
      interviewAnswer:
        "Q: 'How did you build the analytics charts?'\nAnswer: 'I created lightweight custom SVG and CSS meter visualizations that automatically calculate language percentages and star ratios without needing heavy charting dependencies.'"
    }
  ];

  const activeSkill = skillsMap.find((s) => s.id === activeSkillId) || skillsMap[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="glass-card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--accent-success)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
          <ShieldCheck size={24} color="var(--accent-success)" />
          <h3 style={{ fontSize: '1.25rem' }}>DevPulse GitHub Visualizer - Interview Defense Guide</h3>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Talking points explaining how this application maps directly to the React Developer job description.
        </p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {skillsMap.map((skill) => {
            const Icon = skill.icon;
            const isSelected = skill.id === activeSkillId;
            return (
              <div key={skill.id} className="glass-card" onClick={() => setActiveSkillId(skill.id)} style={{ padding: '1rem 1.25rem', cursor: 'pointer', borderLeft: isSelected ? '4px solid var(--accent-primary)' : '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <Icon size={18} color={isSelected ? 'var(--accent-primary)' : 'var(--text-muted)'} />
                    <span style={{ fontSize: '0.925rem', fontWeight: 700, color: isSelected ? 'var(--accent-primary)' : 'var(--text-primary)' }}>{skill.skillName}</span>
                  </div>
                  <span className={`badge ${isSelected ? 'badge-cyan' : 'badge-indigo'}`} style={{ fontSize: '0.65rem' }}>{skill.badge}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <span className="badge badge-emerald" style={{ marginBottom: '0.5rem' }}>Skill Breakdown</span>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.4rem' }}>{activeSkill.skillName}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{activeSkill.summary}</p>
          </div>

          <div>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.6rem' }}>Code Implementation Proof:</h4>
            {activeSkill.codeExamples.map((ex) => (
              <div key={ex.file} style={{ marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '0.3rem' }}>{ex.concept} ({ex.file})</div>
                <pre style={{ background: '#090d16', color: '#38bdf8', padding: '0.8rem', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', overflowX: 'auto' }}>{ex.snippet}</pre>
              </div>
            ))}
          </div>

          <div style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-warning)', fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.4rem' }}>
              <HelpCircle size={16} /> Recommended Defense Script:
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', whiteSpace: 'pre-line' }}>{activeSkill.interviewAnswer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
