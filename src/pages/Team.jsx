import {
    HiOutlineMail,
    HiOutlineOfficeBuilding,
    HiOutlineShieldCheck,
} from 'react-icons/hi';
import { users } from '../data/mockData';
import './Team.css';

const roleColors = {
    'Admin': { bg: 'rgba(239,68,68,.12)', color: '#f87171' },
    'Case Manager': { bg: 'rgba(99,102,241,.12)', color: '#818cf8' },
    'Investigator': { bg: 'rgba(245,158,11,.12)', color: '#fbbf24' },
    'Analyst': { bg: 'rgba(34,197,94,.12)', color: '#4ade80' },
};

const teamStats = [
    { label: 'Total Members', value: users.length },
    { label: 'Departments', value: 5 },
    { label: 'Active Cases', value: 67 },
    { label: 'Avg Response', value: '2.4h' },
];

export default function Team() {
    return (
        <div className="team-page animate-fade-in">
            {/* Team Stats */}
            <div className="team-stats">
                {teamStats.map((stat, i) => (
                    <div key={i} className="team-stat card">
                        <span className="team-stat-value">{stat.value}</span>
                        <span className="team-stat-label">{stat.label}</span>
                    </div>
                ))}
            </div>

            {/* Team Grid */}
            <div className="team-grid">
                {users.map((user) => {
                    const roleStyle = roleColors[user.role] || roleColors['Analyst'];
                    return (
                        <div key={user.id} className="team-card card">
                            <div className="team-card-top">
                                <div className="avatar avatar-lg">{user.avatar}</div>
                                <span className="team-role-badge" style={{ background: roleStyle.bg, color: roleStyle.color }}>
                                    <HiOutlineShieldCheck size={13} /> {user.role}
                                </span>
                            </div>
                            <h3 className="team-name">{user.name}</h3>
                            <div className="team-details">
                                <span className="team-detail">
                                    <HiOutlineMail size={14} /> {user.email}
                                </span>
                                <span className="team-detail">
                                    <HiOutlineOfficeBuilding size={14} /> {user.department}
                                </span>
                            </div>
                            <div className="team-card-actions">
                                <button className="btn btn-ghost btn-sm">View Profile</button>
                                <button className="btn btn-secondary btn-sm">Assign Case</button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
