import { NavLink, useLocation } from 'react-router-dom';
import {
    HiOutlineViewGrid,
    HiOutlineFolder,
    HiOutlineChartBar,
    HiOutlineUserGroup,
    HiOutlineCog,
    HiOutlinePlus,
    HiOutlineChevronLeft,
    HiOutlineScale,
} from 'react-icons/hi';
import './Sidebar.css';

const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: HiOutlineViewGrid },
    { path: '/cases', label: 'Cases', icon: HiOutlineFolder },
    { path: '/cases/new', label: 'New Case', icon: HiOutlinePlus },
    { path: '/analytics', label: 'Analytics', icon: HiOutlineChartBar },
    { path: '/team', label: 'Team', icon: HiOutlineUserGroup },
    { path: '/settings', label: 'Settings', icon: HiOutlineCog },
];

export default function Sidebar({ isOpen, onToggle }) {
    const location = useLocation();

    return (
        <aside className={`sidebar ${isOpen ? 'open' : 'collapsed'}`}>
            {/* Brand */}
            <div className="sidebar-brand">
                <div className="brand-icon">
                    <HiOutlineScale size={22} />
                </div>
                {isOpen && (
                    <div className="brand-text">
                        <span className="brand-name">E-Portal</span>
                        <span className="brand-sub">Case Management</span>
                    </div>
                )}
                <button className="sidebar-toggle" onClick={onToggle} title={isOpen ? 'Collapse' : 'Expand'}>
                    <HiOutlineChevronLeft className={`toggle-icon ${!isOpen ? 'rotated' : ''}`} />
                </button>
            </div>

            {/* Navigation */}
            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `nav-item ${isActive ? 'active' : ''}`
                        }
                        title={item.label}
                    >
                        <item.icon className="nav-icon" size={20} />
                        {isOpen && <span className="nav-label">{item.label}</span>}
                        {isOpen && location.pathname === item.path && <div className="nav-indicator" />}
                    </NavLink>
                ))}
            </nav>

            {/* Footer */}
            {isOpen && (
                <div className="sidebar-footer">
                    <div className="sidebar-user">
                        <div className="avatar">AM</div>
                        <div className="user-info">
                            <span className="user-name">Arjun Mehta</span>
                            <span className="user-role">Admin</span>
                        </div>
                    </div>
                </div>
            )}
        </aside>
    );
}
