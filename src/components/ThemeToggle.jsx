import { useTheme } from '../context/ThemeContext';

// Small, focused component that both reads and writes the Context
// API's theme state via the toggleTheme() function it exposes.
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      aria-pressed={isDark}
    >
      <span className={`theme-toggle-track ${isDark ? 'is-dark' : ''}`}>
        <span className="theme-toggle-thumb">{isDark ? '🌙' : '☀️'}</span>
      </span>
    </button>
  );
}

export default ThemeToggle;
