# DevPulse - Technical Interview Preparation Guide

This document provides a comprehensive technical guide and interview defense playbook for the **DevPulse GitHub Visualizer** project. Use this guide to confidently explain your technical decisions, API handling, and code during your **React Frontend Developer** interview.

---

## 🎯 1. Executive Project Summary & Interview Pitch

> **Your 30-Second Elevator Pitch:**
> *"DevPulse is a developer analytics dashboard built with React 18 and the public GitHub REST API v3. It enables users to search any GitHub account, inspect real-time user statistics, visualize programming language distributions and star metrics via custom progress bars, and run side-by-side repository comparisons across key metrics (Stars, Forks, Open Issues, License). I built custom hooks for debounced searching and async fetching, used Context API for state management, and implemented graceful API error handling for rate limits and 404s."*

---

## 📋 2. Direct Mapping to Job Requirements

| Job Specification Requirement | Project Implementation | Key Files to Reference |
| :--- | :--- | :--- |
| **REST API Integration** | Real-time fetching of GitHub profiles (`/users/{username}`) and repos (`/repos`), status checks (404, 403 rate limits), and error handling. | [`src/services/githubApi.js`](file:///C:/Users/snehal/.gemini/antigravity-ide/scratch/devpulse-github-visualizer/src/services/githubApi.js), [`src/hooks/useFetch.js`](file:///C:/Users/snehal/.gemini/antigravity-ide/scratch/devpulse-github-visualizer/src/hooks/useFetch.js) |
| **React.js & JavaScript (ES6+)** | Functional components, custom hook `useDebounce`, Promise.all concurrency, ES6 array methods (`map`, `filter`, `sort`). | [`src/hooks/useDebounce.js`](file:///C:/Users/snehal/.gemini/antigravity-ide/scratch/devpulse-github-visualizer/src/hooks/useDebounce.js), [`src/components/devpulse/StatCharts.jsx`](file:///C:/Users/snehal/.gemini/antigravity-ide/scratch/devpulse-github-visualizer/src/components/devpulse/StatCharts.jsx) |
| **State Management (Context / Redux)** | React Context API paired with `useReducer` for pinned/favorite repositories, recent search history chips, and local storage syncing. | [`src/context/AppContext.jsx`](file:///C:/Users/snehal/.gemini/antigravity-ide/scratch/devpulse-github-visualizer/src/context/AppContext.jsx) |
| **HTML5, CSS3 & Responsive Design** | Custom Vanilla CSS system with variables, flexbox header, responsive CSS Grid, glassmorphism cards, and dark/light themes. | [`src/index.css`](file:///C:/Users/snehal/.gemini/antigravity-ide/scratch/devpulse-github-visualizer/src/index.css) |
| **Debugging & Developer Tools** | Skeleton loading states for async requests, debouncing rapid inputs, and Chrome DevTools profiling. | [`src/components/common/Skeleton.jsx`](file:///C:/Users/snehal/.gemini/antigravity-ide/scratch/devpulse-github-visualizer/src/components/common/Skeleton.jsx) |

---

## 💬 3. Expected Technical Questions & Winning Script Answers

### Question 1: *"How do you prevent rapid API requests when a user types in a search box?"*
**Answer Script:**
> *"In `src/hooks/useDebounce.js`, I created a custom React hook that wraps the search state. It holds changes for 600 milliseconds using `setTimeout`. If the user types another character before the timer expires, the previous timer is cleared via the cleanup function returned in `useEffect`. This ensures the GitHub REST API is called only once after the user stops typing."*

```javascript
// Code Snippet to highlight:
export function useDebounce(value, delay = 600) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}
```

---

### Question 2: *"How do you handle API errors, 404s, or GitHub API rate limits?"*
**Answer Script:**
> *"I designed an isolated service layer `src/services/githubApi.js`. When a request executes, I inspect the HTTP response status code. If it returns 404, I throw a clear 'User Not Found' exception. If it returns 403 (Rate Limit), I inform the user that the rate limit was reached. The React component catches these errors and renders a user-friendly alert box while triggering a toast notification."*

```javascript
// Code Snippet to highlight:
async getUserProfile(username) {
  const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`);
  if (response.status === 404) throw new Error(`GitHub user "${username}" not found.`);
  if (response.status === 403) throw new Error("GitHub API rate limit exceeded.");
  if (!response.ok) throw new Error("Failed to fetch profile");
  return await response.json();
}
```

---

### Question 3: *"How did you build the side-by-side repository comparison feature?"*
**Answer Script:**
> *"In `src/components/devpulse/RepoCompare.jsx`, I leverage `Promise.all` to fetch metrics for two repositories concurrently. Once both requests complete, the metrics (Stars, Forks, Open Issues, License) are rendered side-by-side in a comparative matrix modal. This optimizes network performance by running both API requests in parallel rather than sequentially."*

```javascript
// Code Snippet to highlight:
async compareRepos(repo1FullName, repo2FullName) {
  const [repo1, repo2] = await Promise.all([
    fetchOne(repo1FullName),
    fetchOne(repo2FullName)
  ]);
  return { repo1, repo2 };
}
```

---

### Question 4: *"How did you calculate language distributions without heavy third-party chart libraries?"*
**Answer Script:**
> *"I wrote custom aggregation logic in `src/components/devpulse/StatCharts.jsx`. It iterates over the fetched repository array, counts language occurrences, calculates exact percentages (`(count / total) * 100`), and renders sleek CSS progress bars. This keeps the bundle size extremely lightweight (~230KB total build)."*

---

## 🛠️ 4. Code Base Overview & Folder Map

- `src/services/githubApi.js`: Clean service module for GitHub REST API endpoints.
- `src/hooks/useDebounce.js`: Input debounce custom hook.
- `src/hooks/useFetch.js`: Generic fetch custom hook with loading & error handling.
- `src/context/AppContext.jsx`: Global context for pinned repos, search history chips, theme.
- `src/components/devpulse/UserSearch.jsx`: Debounced search input with recent search history chips.
- `src/components/devpulse/ProfileHeader.jsx`: User bio, avatar, followers, public repos, location.
- `src/components/devpulse/RepoGrid.jsx`: Repository grid with language & text filters.
- `src/components/devpulse/RepoCompare.jsx`: Side-by-side repository comparison matrix.
- `src/components/devpulse/StatCharts.jsx`: Language distribution progress bars and top star rankings.
