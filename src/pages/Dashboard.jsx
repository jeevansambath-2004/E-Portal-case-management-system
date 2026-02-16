import { Link } from 'react-router-dom';
import {
    HiOutlineFolder,
    HiOutlineClock,
    HiOutlineCheckCircle,
    HiOutlineExclamation,
    HiOutlineTrendingUp,
    HiOutlineArrowRight,
    HiOutlineChatAlt,
    HiOutlinePaperClip,
    HiOutlineUserAdd,
    HiOutlineFlag,
} from 'react-icons/hi';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell
} from 'recharts';
import { dashboardStats, casesTrendData, categoryDistribution, recentActivities, cases } from '../data/mockData';
import './Dashboard.css';

const statCards = [
    { label: 'Total Cases', value: dashboardStats.totalCases, icon: HiOutlineFolder, color: 'var(--primary-500)', bg: 'rgba(99,102,241,.12)' },
    { label: 'Open', value: dashboardStats.openCases, icon: HiOutlineClock, color: 'var(--accent-500)', bg: 'rgba(14,165,233,.12)' },
    { label: 'In Progress', value: dashboardStats.inProgressCases, icon: HiOutlineTrendingUp, color: 'var(--warning-500)', bg: 'rgba(245,158,11,.12)' },
    { label: 'Resolved', value: dashboardStats.resolvedCases, icon: HiOutlineCheckCircle, color: 'var(--success-500)', bg: 'rgba(34,197,94,.12)' },
    { label: 'Urgent', value: dashboardStats.urgentCases, icon: HiOutlineExclamation, color: 'var(--danger-500)', bg: 'rgba(239,68,68,.12)' },
    { label: 'SLA Compliance', value: `${dashboardStats.slaCompliance}%`, icon: HiOutlineTrendingUp, color: 'var(--success-400)', bg: 'rgba(74,222,128,.12)' },
];

const activityIcons = {
    comment: HiOutlineChatAlt,
    status: HiOutlineFlag,
    assignment: HiOutlineUserAdd,
    attachment: HiOutlinePaperClip,
    priority: HiOutlineExclamation,
};

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="chart-tooltip glass">
                <p className="tooltip-label">{label}</p>
                {payload.map((p, i) => (
                    <p key={i} style={{ color: p.color }} className="tooltip-value">
                        {p.name}: <strong>{p.value}</strong>
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

export default function Dashboard() {
    const urgentCases = cases.filter(c => c.priority === 'Urgent' && c.status !== 'Closed');

    return (
        <div className="dashboard animate-fade-in">
            {/* Stat Cards */}
            <div className="stat-grid">
                {statCards.map((stat, i) => (
                    <div key={i} className="stat-card card" style={{ animationDelay: `${i * 60}ms` }}>
                        <div className="stat-icon" style={{ background: stat.bg, color: stat.color }}>
                            <stat.icon size={22} />
                        </div>
                        <div className="stat-info">
                            <span className="stat-value">{stat.value}</span>
                            <span className="stat-label">{stat.label}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="dashboard-charts">
                <div className="chart-card card">
                    <div className="card-header">
                        <h2 className="card-title">Case Trends</h2>
                        <span className="card-subtitle">Last 7 months</span>
                    </div>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={280}>
                            <AreaChart data={casesTrendData}>
                                <defs>
                                    <linearGradient id="openGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                                        <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="resolvedGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#22c55e" stopOpacity={0.3} />
                                        <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.08)" />
                                <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip content={<CustomTooltip />} />
                                <Area type="monotone" dataKey="opened" name="Opened" stroke="#6366f1" fill="url(#openGrad)" strokeWidth={2.5} dot={false} />
                                <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#22c55e" fill="url(#resolvedGrad)" strokeWidth={2.5} dot={false} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="chart-legend">
                        <span className="legend-item"><span className="legend-dot" style={{ background: '#6366f1' }} /> Opened</span>
                        <span className="legend-item"><span className="legend-dot" style={{ background: '#22c55e' }} /> Resolved</span>
                    </div>
                </div>

                <div className="chart-card card">
                    <div className="card-header">
                        <h2 className="card-title">Categories</h2>
                        <span className="card-subtitle">Distribution</span>
                    </div>
                    <div className="chart-container pie-container">
                        <ResponsiveContainer width="100%" height={280}>
                            <PieChart>
                                <Pie
                                    data={categoryDistribution}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={3}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {categoryDistribution.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="pie-legend">
                        {categoryDistribution.map((item, i) => (
                            <div key={i} className="pie-legend-item">
                                <span className="legend-dot" style={{ background: item.color }} />
                                <span className="legend-name">{item.name}</span>
                                <span className="legend-val">{item.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Row */}
            <div className="dashboard-bottom">
                {/* Recent Activity */}
                <div className="activity-card card">
                    <div className="card-header">
                        <h2 className="card-title">Recent Activity</h2>
                        <Link to="/cases" className="btn btn-ghost btn-sm">View All <HiOutlineArrowRight size={14} /></Link>
                    </div>
                    <div className="activity-list">
                        {recentActivities.map((activity) => {
                            const ActivityIcon = activityIcons[activity.type] || HiOutlineChatAlt;
                            return (
                                <div key={activity.id} className="activity-item">
                                    <div className="activity-icon-wrap">
                                        <ActivityIcon size={16} />
                                    </div>
                                    <div className="activity-content">
                                        <p className="activity-msg">
                                            <strong>{activity.user.name}</strong> {activity.message}
                                        </p>
                                        <div className="activity-meta">
                                            <Link to={`/cases/${activity.caseId}`} className="activity-case">{activity.caseId}</Link>
                                            <span className="activity-time">{activity.time}</span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Urgent Cases */}
                <div className="urgent-card card">
                    <div className="card-header">
                        <h2 className="card-title">🔴 Urgent Cases</h2>
                        <span className="card-subtitle">{urgentCases.length} cases</span>
                    </div>
                    <div className="urgent-list">
                        {urgentCases.map((c) => (
                            <Link key={c.id} to={`/cases/${c.id}`} className="urgent-item">
                                <div className="urgent-top">
                                    <span className="urgent-id">{c.id}</span>
                                    <span className="badge badge-urgent">{c.priority}</span>
                                </div>
                                <p className="urgent-title">{c.title}</p>
                                <div className="urgent-meta">
                                    <div className="avatar avatar-sm">{c.assignee.avatar}</div>
                                    <span className="urgent-assignee">{c.assignee.name}</span>
                                    <span className={`badge badge-${c.status.toLowerCase().replace(' ', '-')}`}>{c.status}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
