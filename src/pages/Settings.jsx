import { useState } from 'react';
import {
    HiOutlineUser,
    HiOutlineBell,
    HiOutlineShieldCheck,
    HiOutlineColorSwatch,
    HiOutlineGlobe,
} from 'react-icons/hi';
import './Settings.css';

const tabs = [
    { id: 'profile', label: 'Profile', icon: HiOutlineUser },
    { id: 'notifications', label: 'Notifications', icon: HiOutlineBell },
    { id: 'security', label: 'Security', icon: HiOutlineShieldCheck },
    { id: 'appearance', label: 'Appearance', icon: HiOutlineColorSwatch },
    { id: 'general', label: 'General', icon: HiOutlineGlobe },
];

export default function Settings() {
    const [activeTab, setActiveTab] = useState('profile');
    const [profile, setProfile] = useState({
        name: 'Arjun Mehta',
        email: 'arjun@eportal.com',
        phone: '+91 98765 43210',
        department: 'Legal',
        role: 'Admin',
        bio: 'Senior legal counsel and system administrator for E-Portal Case Management. 10+ years experience in corporate law and compliance.',
    });

    const [notifications, setNotifications] = useState({
        emailAlerts: true,
        caseUpdates: true,
        slaWarnings: true,
        teamActivity: false,
        weeklyDigest: true,
    });

    const handleProfileChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    const toggleNotification = (key) => {
        setNotifications({ ...notifications, [key]: !notifications[key] });
    };

    return (
        <div className="settings-page animate-fade-in">
            <div className="settings-layout">
                {/* Settings Tabs */}
                <div className="settings-tabs">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            <tab.icon size={18} />
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </div>

                {/* Settings Content */}
                <div className="settings-content">
                    {activeTab === 'profile' && (
                        <div className="settings-panel animate-fade-in">
                            <h2 className="settings-panel-title">Profile Settings</h2>
                            <p className="settings-panel-desc">Manage your personal information and preferences</p>

                            <div className="settings-profile-header">
                                <div className="avatar avatar-lg">AM</div>
                                <div>
                                    <h3>{profile.name}</h3>
                                    <p>{profile.role} · {profile.department}</p>
                                </div>
                                <button className="btn btn-secondary btn-sm">Change Avatar</button>
                            </div>

                            <div className="settings-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Full Name</label>
                                        <input type="text" name="name" className="form-input" value={profile.name} onChange={handleProfileChange} />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Email</label>
                                        <input type="email" name="email" className="form-input" value={profile.email} onChange={handleProfileChange} />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Phone</label>
                                        <input type="text" name="phone" className="form-input" value={profile.phone} onChange={handleProfileChange} />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Department</label>
                                        <input type="text" name="department" className="form-input" value={profile.department} onChange={handleProfileChange} />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Bio</label>
                                    <textarea name="bio" className="form-textarea" value={profile.bio} onChange={handleProfileChange} rows={4} />
                                </div>
                                <div className="settings-actions">
                                    <button className="btn btn-primary">Save Changes</button>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'notifications' && (
                        <div className="settings-panel animate-fade-in">
                            <h2 className="settings-panel-title">Notification Preferences</h2>
                            <p className="settings-panel-desc">Choose how and when you want to be notified</p>

                            <div className="notification-settings">
                                {Object.entries(notifications).map(([key, value]) => (
                                    <div key={key} className="notif-setting-item">
                                        <div className="notif-setting-info">
                                            <span className="notif-setting-label">
                                                {key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}
                                            </span>
                                            <span className="notif-setting-desc">
                                                {key === 'emailAlerts' && 'Receive email notifications for important updates'}
                                                {key === 'caseUpdates' && 'Get notified when cases you follow are updated'}
                                                {key === 'slaWarnings' && 'Receive warnings when SLA deadlines are approaching'}
                                                {key === 'teamActivity' && 'Notifications about team member activities'}
                                                {key === 'weeklyDigest' && 'Weekly summary of all case activities'}
                                            </span>
                                        </div>
                                        <button
                                            className={`toggle-switch ${value ? 'active' : ''}`}
                                            onClick={() => toggleNotification(key)}
                                        >
                                            <div className="toggle-thumb" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'security' && (
                        <div className="settings-panel animate-fade-in">
                            <h2 className="settings-panel-title">Security</h2>
                            <p className="settings-panel-desc">Manage your account security settings</p>

                            <div className="settings-form">
                                <div className="form-group">
                                    <label className="form-label">Current Password</label>
                                    <input type="password" className="form-input" placeholder="Enter current password" />
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">New Password</label>
                                        <input type="password" className="form-input" placeholder="Enter new password" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Confirm Password</label>
                                        <input type="password" className="form-input" placeholder="Confirm new password" />
                                    </div>
                                </div>
                                <div className="settings-actions">
                                    <button className="btn btn-primary">Update Password</button>
                                </div>
                            </div>

                            <div className="security-section">
                                <h3>Two-Factor Authentication</h3>
                                <p>Add an extra layer of security to your account</p>
                                <button className="btn btn-accent">Enable 2FA</button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'appearance' && (
                        <div className="settings-panel animate-fade-in">
                            <h2 className="settings-panel-title">Appearance</h2>
                            <p className="settings-panel-desc">Customize the look and feel of the application</p>

                            <div className="theme-selector">
                                <div className="theme-option selected">
                                    <div className="theme-preview dark-preview" />
                                    <span>Dark Mode</span>
                                </div>
                                <div className="theme-option">
                                    <div className="theme-preview light-preview" />
                                    <span>Light Mode</span>
                                </div>
                                <div className="theme-option">
                                    <div className="theme-preview system-preview" />
                                    <span>System</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'general' && (
                        <div className="settings-panel animate-fade-in">
                            <h2 className="settings-panel-title">General Settings</h2>
                            <p className="settings-panel-desc">Configure general application preferences</p>

                            <div className="settings-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label">Language</label>
                                        <select className="form-select">
                                            <option>English</option>
                                            <option>Hindi</option>
                                            <option>Tamil</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Timezone</label>
                                        <select className="form-select">
                                            <option>IST (UTC+5:30)</option>
                                            <option>UTC</option>
                                            <option>EST (UTC-5)</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Date Format</label>
                                    <select className="form-select">
                                        <option>DD/MM/YYYY</option>
                                        <option>MM/DD/YYYY</option>
                                        <option>YYYY-MM-DD</option>
                                    </select>
                                </div>
                                <div className="settings-actions">
                                    <button className="btn btn-primary">Save Preferences</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
