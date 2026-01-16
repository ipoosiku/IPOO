import React, { useState, useEffect } from 'react';
import './Notifications.css';

const Notifications = () => {
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            type: 'order',
            title: 'New Order Received',
            message: 'Order #1234 from Amina Hassan has been placed',
            timestamp: new Date(Date.now() - 5 * 60 * 1000),
            read: false,
            icon: '📋'
        },
        {
            id: 2,
            type: 'inventory',
            title: 'Low Stock Alert',
            message: 'Samosa (Beef) is running low - 12 units remaining',
            timestamp: new Date(Date.now() - 15 * 60 * 1000),
            read: false,
            icon: '⚠️'
        },
        {
            id: 3,
            type: 'customer',
            title: 'New Customer',
            message: 'Grace Nyambura joined your platform',
            timestamp: new Date(Date.now() - 30 * 60 * 1000),
            read: false,
            icon: '👥'
        },
        {
            id: 4,
            type: 'success',
            title: 'Order Completed',
            message: 'Order #1233 has been successfully delivered',
            timestamp: new Date(Date.now() - 60 * 60 * 1000),
            read: true,
            icon: '✅'
        }
    ]);

    const [isOpen, setIsOpen] = useState(false);
    const unreadCount = notifications.filter(n => !n.read).length;

    const handleMarkAsRead = (id) => {
        setNotifications(notifications.map(n =>
            n.id === id ? { ...n, read: true } : n
        ));
    };

    const handleMarkAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    const handleDelete = (id) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    const handleClear = () => {
        setNotifications([]);
    };

    const getNotificationColor = (type) => {
        switch (type) {
            case 'order': return '#667eea';
            case 'inventory': return '#faad14';
            case 'customer': return '#52c41a';
            case 'success': return '#1890ff';
            default: return '#666';
        }
    };

    return (
        <div className="notifications-widget">
            <button 
                className="notification-bell"
                onClick={() => setIsOpen(!isOpen)}
            >
                🔔
                {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
            </button>

            {isOpen && (
                <div className="notifications-panel">
                    <div className="notifications-header">
                        <h3>Notifications</h3>
                        {unreadCount > 0 && (
                            <button className="btn-read-all" onClick={handleMarkAllAsRead}>
                                Mark all as read
                            </button>
                        )}
                    </div>

                    <div className="notifications-list">
                        {notifications.length > 0 ? (
                            notifications.map(notification => (
                                <div
                                    key={notification.id}
                                    className={`notification-item ${notification.read ? 'read' : 'unread'}`}
                                    onClick={() => handleMarkAsRead(notification.id)}
                                >
                                    <div 
                                        className="notification-icon"
                                        style={{ backgroundColor: getNotificationColor(notification.type) }}
                                    >
                                        {notification.icon}
                                    </div>
                                    <div className="notification-content">
                                        <h4>{notification.title}</h4>
                                        <p>{notification.message}</p>
                                        <span className="notification-time">
                                            {notification.timestamp.toLocaleTimeString([], {
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </span>
                                    </div>
                                    <button
                                        className="btn-delete"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleDelete(notification.id);
                                        }}
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))
                        ) : (
                            <div className="no-notifications">
                                <p>No notifications</p>
                            </div>
                        )}
                    </div>

                    {notifications.length > 0 && (
                        <div className="notifications-footer">
                            <button className="btn-clear" onClick={handleClear}>
                                Clear All
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Notifications;
