
import {
  FiSun,
  FiHeart,
  FiCoffee,
  FiCalendar,
  FiX,
  FiArrowLeft,
  FiArrowRight,
  FiSettings,
  FiBell,
  FiCheck,
} from "react-icons/fi";

const notificationIcons = {
  checkin: FiSun,
  kindness: FiHeart,
  selfcare: FiCoffee,
  weekly: FiCalendar,
};

const preferenceOptions = [
  {
    key: "checkin",
    title: "Daily check-in",
    description: "A gentle reminder to check in with yourself.",
  },
  {
    key: "selfcare",
    title: "Self-care reminders",
    description: "Make time for activities you enjoy.",
  },
  {
    key: "kindness",
    title: "Kindness reminders",
    description: "Inspire a little kindness in your day.",
  },
  {
    key: "weekly",
    title: "Weekly wellness summary",
    description: "Reflect on your personal journey.",
  },
];

export default function NotificationPanel({
  notifications,
  unreadCount,
  preferences,
  showSettings,
  onClose,
  onMarkAllRead,
  onNotificationClick,
  onShowSettings,
  onBack,
  onPreferenceChange,
}) {
  return (
    <section className="cc-notification-panel">

      <header className="cc-notification-header">

        <button
          type="button"
          className="cc-notification-icon-btn cc-notification-back"
          aria-label="Go back"
          onClick={showSettings ? onBack : onClose}
        >
          <FiArrowLeft />
        </button>

        <div className="cc-notification-heading">
          <h2 id="cc-notification-title">
            {showSettings
              ? "Notification Preferences"
              : "Notifications"}
          </h2>

          <p>
            {showSettings
              ? "Your reminders, your choice."
              : "Gentle reminders for your wellbeing."}
          </p>
        </div>

        <button
          type="button"
          className="cc-notification-icon-btn cc-notification-close"
          aria-label="Close notifications"
          onClick={onClose}
        >
          <FiX />
        </button>

      </header>

      {showSettings ? (
        <div className="cc-notification-settings">

          <div className="cc-notification-settings-intro">
            <FiHeart />

            <p>
              Choose the reminders that feel right for you.
              You can change your preferences anytime.
            </p>
          </div>

          {preferenceOptions.map((option) => (
            <label
              className="cc-notification-preference"
              key={option.key}
            >
              <div>
                <strong>{option.title}</strong>
                <p>{option.description}</p>
              </div>

              <input
                type="checkbox"
                className="cc-notification-switch"
                checked={preferences[option.key]}
                onChange={(event) =>
                  onPreferenceChange(
                    option.key,
                    event.target.checked
                  )
                }
              />
            </label>
          ))}

          <div className="cc-notification-time">
            <label htmlFor="cc-reminder-time">
              Preferred reminder time
            </label>

            <input
              id="cc-reminder-time"
              type="time"
              value={preferences.time}
              onChange={(event) =>
                onPreferenceChange("time", event.target.value)
              }
            />
          </div>

          <button
            type="button"
            className="cc-notification-save"
            onClick={onBack}
          >
            <FiCheck />
            Done
          </button>

          <p className="cc-notification-note">
            Reminder preferences are currently available
            in preview mode.
          </p>

        </div>
      ) : (
        <>
          <div className="cc-notification-toolbar">
            <span aria-live="polite">
              {unreadCount} unread
            </span>

            <button
              type="button"
              disabled={unreadCount === 0}
              onClick={onMarkAllRead}
            >
              Mark all as read
            </button>
          </div>

          <div className="cc-notification-list">

            {notifications.length === 0 ? (
              <div className="cc-notification-empty">
                <FiBell />
                <h3>You're all caught up!</h3>
                <p>Enjoy a little moment of calm.</p>
              </div>
            ) : (
              <>
                <span className="cc-notification-date">
                  Today
                </span>

                {notifications.map((notification) => {
                  const Icon =
                    notificationIcons[notification.type] ||
                    FiBell;

                  return (
                    <button
                      type="button"
                      key={notification.id}
                      className={`cc-notification-item ${
                        notification.read ? "" : "unread"
                      }`}
                      onClick={() =>
                        onNotificationClick(notification)
                      }
                    >
                      <span
                        className={`cc-notification-item-icon ${notification.type}`}
                      >
                        <Icon />
                      </span>

                      <span className="cc-notification-item-content">

                        <span className="cc-notification-item-title">
                          {notification.title}

                          {!notification.read && (
                            <span
                              className="cc-notification-dot"
                              aria-label="Unread"
                            />
                          )}
                        </span>

                        <span className="cc-notification-message">
                          {notification.message}
                        </span>

                        <span className="cc-notification-action">
                          {notification.action}
                          <FiArrowRight />
                        </span>

                      </span>
                    </button>
                  );
                })}
              </>
            )}

          </div>

          <footer className="cc-notification-footer">
            <button
              type="button"
              onClick={onShowSettings}
            >
              <FiSettings />
              Notification preferences
            </button>
          </footer>
        </>
      )}

    </section>
  );
}
