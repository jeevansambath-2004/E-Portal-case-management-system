import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
    HiOutlineSearch,
    HiOutlineFilter,
    HiOutlinePlus,
    HiOutlinePaperClip,
    HiOutlineChatAlt,
    HiOutlineCalendar,
    HiOutlineViewGrid,
    HiOutlineViewList,
} from 'react-icons/hi';
import { cases } from '../data/mockData';
import './CaseList.css';

const statusOptions = ['All', 'Open', 'In Progress', 'Resolved', 'Closed'];
const priorityOptions = ['All', 'Urgent', 'High', 'Medium', 'Low'];

export default function CaseList() {
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [priorityFilter, setPriorityFilter] = useState('All');
    const [viewMode, setViewMode] = useState('table');

    const filtered = useMemo(() => {
        return cases.filter((c) => {
            const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) ||
                c.id.toLowerCase().includes(search.toLowerCase()) ||
                c.category.toLowerCase().includes(search.toLowerCase());
            const matchStatus = statusFilter === 'All' || c.status === statusFilter;
            const matchPriority = priorityFilter === 'All' || c.priority === priorityFilter;
            return matchSearch && matchStatus && matchPriority;
        });
    }, [search, statusFilter, priorityFilter]);

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    };

    return (
        <div className="case-list-page animate-fade-in">
            {/* Toolbar */}
            <div className="cl-toolbar">
                <div className="cl-toolbar-left">
                    <div className="cl-search">
                        <HiOutlineSearch size={18} className="cl-search-icon" />
                        <input
                            type="text"
                            placeholder="Search cases..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="form-input cl-search-input"
                        />
                    </div>
                    <div className="cl-filters">
                        <HiOutlineFilter size={16} className="filter-icon" />
                        <select className="form-select cl-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                            {statusOptions.map(o => <option key={o} value={o}>{o === 'All' ? 'All Status' : o}</option>)}
                        </select>
                        <select className="form-select cl-select" value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
                            {priorityOptions.map(o => <option key={o} value={o}>{o === 'All' ? 'All Priority' : o}</option>)}
                        </select>
                    </div>
                </div>
                <div className="cl-toolbar-right">
                    <div className="view-toggle">
                        <button className={`btn-icon btn-ghost ${viewMode === 'table' ? 'active-view' : ''}`} onClick={() => setViewMode('table')}>
                            <HiOutlineViewList size={18} />
                        </button>
                        <button className={`btn-icon btn-ghost ${viewMode === 'grid' ? 'active-view' : ''}`} onClick={() => setViewMode('grid')}>
                            <HiOutlineViewGrid size={18} />
                        </button>
                    </div>
                    <Link to="/cases/new" className="btn btn-primary">
                        <HiOutlinePlus size={16} /> New Case
                    </Link>
                </div>
            </div>

            {/* Result count */}
            <p className="cl-results">{filtered.length} case{filtered.length !== 1 ? 's' : ''} found</p>

            {/* Table View */}
            {viewMode === 'table' && (
                <div className="table-wrapper">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Case ID</th>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Status</th>
                                <th>Priority</th>
                                <th>Assignee</th>
                                <th>Due Date</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((c) => (
                                <tr key={c.id}>
                                    <td><Link to={`/cases/${c.id}`} className="case-id-link">{c.id}</Link></td>
                                    <td>
                                        <Link to={`/cases/${c.id}`} className="case-title-link">{c.title}</Link>
                                    </td>
                                    <td><span className="case-category">{c.category}</span></td>
                                    <td><span className={`badge badge-${c.status.toLowerCase().replace(' ', '-')}`}>{c.status}</span></td>
                                    <td><span className={`badge badge-${c.priority.toLowerCase()}`}>{c.priority}</span></td>
                                    <td>
                                        <div className="case-assignee">
                                            <div className="avatar avatar-sm">{c.assignee.avatar}</div>
                                            <span>{c.assignee.name}</span>
                                        </div>
                                    </td>
                                    <td className="case-date">{formatDate(c.dueDate)}</td>
                                    <td>
                                        <div className="case-meta-icons">
                                            <span title="Attachments"><HiOutlinePaperClip size={14} /> {c.attachments}</span>
                                            <span title="Comments"><HiOutlineChatAlt size={14} /> {c.comments}</span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Grid View */}
            {viewMode === 'grid' && (
                <div className="case-grid">
                    {filtered.map((c) => (
                        <Link key={c.id} to={`/cases/${c.id}`} className="case-card card">
                            <div className="case-card-top">
                                <span className="case-card-id">{c.id}</span>
                                <span className={`badge badge-${c.priority.toLowerCase()}`}>{c.priority}</span>
                            </div>
                            <h3 className="case-card-title">{c.title}</h3>
                            <p className="case-card-cat">{c.category}</p>
                            <div className="case-card-bottom">
                                <div className="case-assignee">
                                    <div className="avatar avatar-sm">{c.assignee.avatar}</div>
                                    <span>{c.assignee.name}</span>
                                </div>
                                <span className={`badge badge-${c.status.toLowerCase().replace(' ', '-')}`}>{c.status}</span>
                            </div>
                            <div className="case-card-footer">
                                <span className="case-card-date"><HiOutlineCalendar size={13} /> {formatDate(c.dueDate)}</span>
                                <div className="case-meta-icons">
                                    <span><HiOutlinePaperClip size={13} /> {c.attachments}</span>
                                    <span><HiOutlineChatAlt size={13} /> {c.comments}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}

            {filtered.length === 0 && (
                <div className="empty-state">
                    <HiOutlineSearch size={48} />
                    <h3>No cases found</h3>
                    <p>Try adjusting your search or filter criteria</p>
                </div>
            )}
        </div>
    );
}
