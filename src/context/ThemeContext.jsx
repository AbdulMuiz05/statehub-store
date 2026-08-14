import { createContext, useContext, useEffect, useReducer, useState, useCallback } from 'react';

// 1. Create the context. Any component wrapped in ThemeProvider can
// read from this via the useTheme() hook below.
const ThemeContext = createContext(undefined);

const THEME_STORAGE_KEY = 'statehub-theme';

// Notification state is a good fit for useReducer: there is a small,
// well-defined set of transitions (SHOW / HIDE) rather than several
// independent booleans, which keeps the logic easy to follow.
const notificationReducer = (state, action) => {
  switch (action.type) {
    case 'SHOW':
      return { visible: true, message: action.payload };
    case 'HIDE':
      return { ...state, visible: false };
    default:
      return state;
  }
};

const initialNotificationState = { visible: false, message: '' };

// 2. Provider component. It owns the shared theme + notification state
// and exposes both the values and the functions to update them.
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    return localStorage.getItem(THEME_STORAGE_KEY) || 'light';
  });

  const [notification, dispatch] = useReducer(
    notificationReducer,
    initialNotificationState
  );

  // Persist theme choice and reflect it on the root element so plain
  // CSS can react to it via [data-theme="dark"] selectors.
  useEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const showNotification = useCallback((message) => {
    dispatch({ type: 'SHOW', payload: message });
    // Auto-hide after a short delay so the toast doesn't linger forever.
    setTimeout(() => dispatch({ type: 'HIDE' }), 2500);
  }, []);

  const hideNotification = useCallback(() => {
    dispatch({ type: 'HIDE' });
  }, []);

  const value = {
    theme,
    toggleTheme,
    notification,
    showNotification,
    hideNotification,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// 3. Custom hook for consuming the context, with a guard so misuse
// (using it outside the provider) fails loudly instead of silently.
export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
