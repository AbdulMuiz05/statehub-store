import { useTheme } from '../context/ThemeContext';

// Entirely Context-driven: the notification's visibility and message
// live in ThemeContext's useReducer state, not in Redux.
function Notification() {
  const { notification, hideNotification } = useTheme();

  if (!notification.visible) return null;

  return (
    <div className="notification-toast" role="status">
      <span className="notification-dot" aria-hidden="true" />
      <span>{notification.message}</span>
      <button
        className="notification-close"
        onClick={hideNotification}
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  );
}

export default Notification;
