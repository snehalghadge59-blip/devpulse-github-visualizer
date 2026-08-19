import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  theme: localStorage.getItem('devpulse_theme') || 'dark',
  activeTab: 'dashboard', // 'dashboard' | 'defense'
  pinnedRepos: JSON.parse(localStorage.getItem('devpulse_pinned_repos')) || [],
  searchHistory: JSON.parse(localStorage.getItem('devpulse_search_history')) || ['facebook', 'octocat', 'torvalds'],
  toasts: []
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_THEME':
      return { ...state, theme: action.payload };

    case 'SET_ACTIVE_TAB':
      return { ...state, activeTab: action.payload };

    case 'PIN_REPO': {
      if (state.pinnedRepos.some((r) => r.id === action.payload.id)) return state;
      const newPinned = [action.payload, ...state.pinnedRepos];
      localStorage.setItem('devpulse_pinned_repos', JSON.stringify(newPinned));
      return { ...state, pinnedRepos: newPinned };
    }

    case 'UNPIN_REPO': {
      const newPinned = state.pinnedRepos.filter((r) => r.id !== action.payload);
      localStorage.setItem('devpulse_pinned_repos', JSON.stringify(newPinned));
      return { ...state, pinnedRepos: newPinned };
    }

    case 'ADD_SEARCH_HISTORY': {
      const history = [action.payload, ...state.searchHistory.filter((h) => h !== action.payload)].slice(0, 8);
      localStorage.setItem('devpulse_search_history', JSON.stringify(history));
      return { ...state, searchHistory: history };
    }

    case 'ADD_TOAST':
      return { ...state, toasts: [...state.toasts, action.payload] };

    case 'REMOVE_TOAST':
      return { ...state, toasts: state.toasts.filter((t) => t.id !== action.payload) };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('devpulse_theme', state.theme);
  }, [state.theme]);

  const toggleTheme = () => {
    dispatch({ type: 'SET_THEME', payload: state.theme === 'dark' ? 'light' : 'dark' });
  };

  const addToast = (message, type = 'info') => {
    const id = Date.now().toString();
    dispatch({ type: 'ADD_TOAST', payload: { id, message, type } });
    setTimeout(() => {
      dispatch({ type: 'REMOVE_TOAST', payload: id });
    }, 4000);
  };

  const removeToast = (id) => {
    dispatch({ type: 'REMOVE_TOAST', payload: id });
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        dispatch,
        toggleTheme,
        addToast,
        removeToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
