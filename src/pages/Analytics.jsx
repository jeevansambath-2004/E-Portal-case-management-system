import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';
import {
    HiOutlineTrendingUp,
    HiOutlineClock,
    HiOutlineCheckCircle,
    HiOutlineExclamation,
} from 'react-icons/hi';
import { casesTrendData, categoryDistribution, priorityBreakdown, dashboardStats } from '../data/mockData';
import './Analytics.css';

const performanceData = [
    { name: 'Week 1', resolved: 12, target: 15 },
    { name: 'Week 2', resolved: 18, target: 15 },
    { name: 'Week 3', resolved: 14, target: 15 },
    { name: 'Week 4', resolved: 22, target: 15 },
    { name: 'Week 5', resolved: 16, target: 15 },
    { name: 'Week 6', resolved: 20, target: 15 },
];

const teamPerformance = [
    { name: 'Priya Sharma', resolved: 28, pending: 5 },
    { name: 'Rohan Gupta', resolved: 22, pending: 8 },
    { name: 'Sneha Patel', resolved: 34, pending: 3 },
    { name: 'Vikram Singh', resolved: 18, pending: 7 },
    { name: 'Ananya Roy', resolved: 25, pending: 4 },
];

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="chart-tooltip glass">
                <p className="tooltip-label">{label}</p>
                {payload.map((p, i) => (
                    <p key={i} style={{ color: p.color || p.fill }} className="tooltip-value">
                        {p.name}: <strong>{p.value}</strong>
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

const kpiCards = [
    { label: 'Avg. Resolution Time', value: `${dashboardStats.avgResolutionDays} days`, icon: HiOutlineClock, color: '#38bdf8', trend: '-12%', trendUp: false },
    { label: 'SLA Compliance', value: `${dashboardStats.slaCompliance}%`, icon: HiOutlineCheckCircle, color: '#22c55e', trend: '+2.3%', trendUp: true },
    { label: 'Cases This Month', value: '45', icon: HiOutlineTrendingUp, color: '#818cf8', trend: '+18%', trendUp: true },
    { label: 'Escalated Cases', value: '7', icon: HiOutlineExclamation, color: '#f87171', trend: '-5%', trendUp: false },
];

export default function Analytics() {
    return (
        <div className="analytics-page animate-fade-in">
            {/* KPI Cards */}
            <div className="kpi-grid">
                {kpiCards.map((kpi, i) => (
                    <div key={i} className="kpi-card card" style={{ animationDelay: `${i * 80}ms` }}>
                        <div className="kpi-icon" style={{ color: kpi.color, background: `${kpi.color}15` }}>
                            <kpi.icon size={22} />
                        </div>
                        <div className="kpi-data">
                            <span className="kpi-value">{kpi.value}</span>
                            <span className="kpi-label">{kpi.label}</span>
                        </div>
                        <span className={`kpi-trend ${kpi.trendUp ? 'trend-up' : 'trend-down'}`}>
                            {kpi.trend}
                        </span>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div className="analytics-charts-row">
                <div className="chart-card card">
                    <div className="card-header">
                        <h2 className="card-title">Monthly Case Volume</h2>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={casesTrendData} barGap={4}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.08)" />
                            <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar dataKey="opened" name="Opened" fill="#6366f1" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="resolved" name="Resolved" fill="#22c55e" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card card">
                    <div className="card-header">
                        <h2 className="card-title">Priority Breakdown</h2>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={priorityBreakdown}
                                cx="50%"
                                cy="50%"
                                innerRadius={55}
                                outerRadius={95}
                                paddingAngle={4}
                                dataKey="value"
                                stroke="none"
                            >
                                {priorityBreakdown.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="pie-legend">
                        {priorityBreakdown.map((item, i) => (
                            <div key={i} className="pie-legend-item">
                                <span className="legend-dot" style={{ background: item.color }} />
                                <span className="legend-name">{item.name}</span>
                                <span className="legend-val">{item.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="analytics-charts-row">
                <div className="chart-card card">
                    <div className="card-header">
                        <h2 className="card-title">Resolution Performance</h2>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={performanceData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.08)" />
                            <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend />
                            <Line type="monotone" dataKey="resolved" name="Resolved" stroke="#6366f1" strokeWidth={2.5} dot={{ fill: '#6366f1', r: 4 }} />
                            <Line type="monotone" dataKey="target" name="Target" stroke="#f87171" strokeWidth={2} strokeDasharray="8 4" dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card card">
                    <div className="card-header">
                        <h2 className="card-title">Team Performance</h2>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={teamPerformance} layout="vertical" barGap={4}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.08)" />
                            <XAxis type="number" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis type="category" dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} width={100} />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar dataKey="resolved" name="Resolved" fill="#22c55e" radius={[0, 4, 4, 0]} />
                            <Bar dataKey="pending" name="Pending" fill="#f59e0b" radius={[0, 4, 4, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
