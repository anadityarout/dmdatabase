import React, { useEffect, useState } from 'react';
import './NotificationsBar.css';

const NotificationBar = ({ notifications, onRemoveNotification }) => {
  const [visibleNotifications, setVisibleNotifications] = useState([]);

  useEffect(() => {
    const newNotifs = notifications.filter(
      notif => !visibleNotifications.find(vn => vn.id === notif.id)
    );

    newNotifs.forEach((notif) => {
      setVisibleNotifications((prev) => [...prev, notif]);

      setTimeout(() => {
        setVisibleNotifications((prev) =>
          prev.filter((n) => n.id !== notif.id)
        );

        // Tell App.jsx to remove
        if (onRemoveNotification) {
          onRemoveNotification(notif.id);
        }
      }, 30000);
    });
  }, [notifications, visibleNotifications, onRemoveNotification]);

  if (visibleNotifications.length === 0) return null;

  return (
    <div className="notification-bar">
      {visibleNotifications.map((n) => (
        <div key={n.id} className="notification">
          {n.message}
        </div>
      ))}
    </div>
  );
};

export default NotificationBar;
