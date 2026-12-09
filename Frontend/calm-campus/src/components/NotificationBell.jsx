
import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiBell } from "react-icons/fi";
import NotificationPanel from "./NotificationPanel";
import "./Notification.css";

const initialNotifications = [
  {
    id: 1,
    type: "checkin",
    title: "A moment for yourself",
    message: "How are you feeling today? Take a little time to check in with yourself.",
    time: "Today",
    action: "Check In",
    path: "/checkin",
    read: false,
  },
  {
    id: 2,
    type: "kindness",
    title: "Let kindness ripple",
    message: "A small act of kindness can make someone's day a little brighter.",
    time: "Today",
    action: "Pay It Forward",
    path: "/kindness-ripple",
    read: false,
  },
  {
    id: 3,
    type: "selfcare",
    title: "Take a mindful break",
    message: "Make a little time for an activity you enjoy.",
    time: "Today",
    action: "Explore Activities",
    path: "/hobbies",
    read: false,
  },
];

export default function NotificationBell() {
  const navigate = useNavigate();
  const location = useLocation();
  const dialogRef = useRef(null);
  const bellRef = useRef(null);

  const [open, setOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const [notifications, setNotifications] = useState(
    initialNotifications
  );

  const [preferences, setPreferences] = useState({
    checkin: true,
    selfcare: true,
    kindness: true,
    weekly: false,
    time: "18:00",
  });

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const hiddenRoutes = [
    "/kindness-ripple",
    "/reflection",
  ];

  useEffect(() => {
    setOpen(false);
    setShowSettings(false);
  }, [location.pathname]);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (open && dialog && !dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, [open]);

  function handleClose() {
    setOpen(false);
    setShowSettings(false);
    requestAnimationFrame(() => {
      bellRef.current?.focus();
    });
  }

  function handleMarkAllRead() {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  }

  function handleNotificationClick(notification) {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === notification.id
          ? { ...item, read: true }
          : item
      )
    );

    handleClose();
    navigate(notification.path);
  }

  function handlePreferenceChange(key, value) {
    setPreferences((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  if (hiddenRoutes.includes(location.pathname)) {
    return null;
  }

  return (
    <>
      <button
        ref={bellRef}
        type="button"
        className="cc-notification-bell"
        aria-label={`Notifications, ${unreadCount} unread`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <FiBell aria-hidden="true" />

        {unreadCount > 0 && (
          <span
            className="cc-notification-badge"
            aria-hidden="true"
          />
        )}
      </button>

      {open && (
        <dialog
          ref={dialogRef}
          className="cc-notification-dialog"
          aria-labelledby="cc-notification-title"
          onCancel={(event) => {
            event.preventDefault();
            handleClose();
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              handleClose();
            }
          }}
        >
          <NotificationPanel
            notifications={notifications}
            unreadCount={unreadCount}
            preferences={preferences}
            showSettings={showSettings}
            onClose={handleClose}
            onMarkAllRead={handleMarkAllRead}
            onNotificationClick={handleNotificationClick}
            onShowSettings={() => setShowSettings(true)}
            onBack={() => setShowSettings(false)}
            onPreferenceChange={handlePreferenceChange}
          />
        </dialog>
      )}
    </>
  );
}
