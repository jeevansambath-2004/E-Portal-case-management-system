import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
    HiOutlineSearch,
    HiOutlineBell,
    HiOutlineMenu,
} from 'react-icons/hi';
import './Header.css';

const pageTitles = {
    '/dashboard': 'Dashboard',
    '/cases': 'Case Management',
    '/cases/new': 'Create New Case',
    '/analytics': 'Analytics',
    '/team': 'Team',
    '/settings': 'Settings',
};

export default function Header({ onMenuToggle }) {
    const location = useLocation();
    const [searchQuery, setSearchQuery] = useState('');
    const [showNotifications, setShowNotifications] = useState(false);

    const currentTitle = pageTitles[location.pathname] ||
        (location.pathname.startsWith('/cases/') ? 'Case Details' : 'E-Portal');

    const notifications = [
        { id: 1, text: 'CASE-008 requires immediate attention', time: '5m ago', unread: true },
        { id: 2, text: 'New comment on CASE-002', time: '15m ago', unread: true },
        { id: 3, text: 'CASE-007 has been resolved', time: '1h ago', unread: false },
        { id: 4, text: 'SLA alert: CASE-005 approaching deadline', time: '2h ago', unread: true },
    ];

    const unreadCount = notifications.filter(n => n.unread).length;

    return (
        <header className="header glass">
            <div className="header-left">
                <button className="btn-icon btn-ghost mobile-menu" onClick={onMenuToggle}>
                    <HiOutlineMenu size={20} />
                </button>
                <div className="page-title-section">
                    <h1 className="page-title">{currentTitle}</h1>
                    <p className="page-date">
                        {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                </div>
            </div>

            <div className="header-right">
                <div className="search-box">
                    <HiOutlineSearch className="search-icon" size={18} />
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search cases, people..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <kbd className="search-kbd">⌘K</kbd>
                </div>

                <div className="notification-wrapper">
                    <button
                        className="btn-icon btn-ghost notification-btn"
                        onClick={() => setShowNotifications(!showNotifications)}
                    >
                        <HiOutlineBell size={20} />
                        {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
                    </button>

                    {showNotifications && (
                        <div className="notification-dropdown animate-scale-in">
                            <div className="notif-header">
                                <h3>Notifications</h3>
                                <button className="btn btn-ghost btn-sm">Mark all read</button>
                            </div>
                            <div className="notif-list">
                                {notifications.map((notif) => (
                                    <div key={notif.id} className={`notif-item ${notif.unread ? 'unread' : ''}`}>
                                        <div className="notif-dot" />
                                        <div className="notif-content">
                                            <p className="notif-text">{notif.text}</p>
                                            <span className="notif-time">{notif.time}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="header-avatar avatar">AM</div>
            </div>
        </header>
    );
}
