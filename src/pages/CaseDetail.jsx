import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
    HiOutlineArrowLeft,
    HiOutlinePaperClip,
    HiOutlineChatAlt,
    HiOutlineCalendar,
    HiOutlineUser,
    HiOutlineTag,
    HiOutlineFlag,
    HiOutlinePencil,
    HiOutlineDocumentText,
    HiOutlineClock,
    HiOutlinePhotograph,
    HiOutlineUserCircle,
} from 'react-icons/hi';
import { cases } from '../data/mockData';
import './CaseDetail.css';

const mockComments = [
    { id: 1, user: { name: 'Sneha Patel', avatar: 'SP' }, text: 'I have completed the initial review of the evidence. Uploading the forensic analysis report.', time: '2 hours ago' },
    { id: 2, user: { name: 'Arjun Mehta', avatar: 'AM' }, text: 'Good work. Please also check access logs from the past 90 days and flag any anomalies.', time: '1 hour ago' },
    { id: 3, user: { name: 'Vikram Singh', avatar: 'VS' }, text: 'I noticed suspicious login patterns from an unrecognized IP. Details attached in the supplementary report.', time: '45 minutes ago' },
];

const mockTimeline = [
    { id: 1, action: 'Case created', user: 'Arjun Mehta', time: 'Feb 14, 2026 09:30 AM', icon: HiOutlineDocumentText },
    { id: 2, action: 'Assigned to Sneha Patel', user: 'Arjun Mehta', time: 'Feb 14, 2026 09:45 AM', icon: HiOutlineUser },
    { id: 3, action: 'Priority set to Urgent', user: 'Arjun Mehta', time: 'Feb 14, 2026 10:00 AM', icon: HiOutlineFlag },
    { id: 4, action: 'Evidence document uploaded', user: 'Sneha Patel', time: 'Feb 15, 2026 02:30 PM', icon: HiOutlinePaperClip },
    { id: 5, action: 'Forensic analysis report attached', user: 'Sneha Patel', time: 'Feb 16, 2026 11:15 AM', icon: HiOutlinePhotograph },
    { id: 6, action: 'Comment added by Vikram Singh', user: 'Vikram Singh', time: 'Feb 16, 2026 12:00 PM', icon: HiOutlineChatAlt },
];

export default function CaseDetail() {
    const { id } = useParams();
    const caseData = cases.find(c => c.id === id);
    const [activeTab, setActiveTab] = useState('details');
    const [newComment, setNewComment] = useState('');
    const [comments, setComments] = useState(mockComments);

    if (!caseData) {
        return (
            <div className="case-not-found animate-fade-in">
                <h2>Case not found</h2>
                <p>The case with ID <strong>{id}</strong> does not exist.</p>
                <Link to="/cases" className="btn btn-primary">Back to Cases</Link>
            </div>
        );
    }

    const formatDate = (dateStr) =>
        new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });

    const handleAddComment = () => {
        if (!newComment.trim()) return;
        setComments([...comments, {
            id: comments.length + 1,
            user: { name: 'Arjun Mehta', avatar: 'AM' },
            text: newComment,
            time: 'Just now',
        }]);
        setNewComment('');
    };

    return (
        <div className="case-detail animate-fade-in">
            {/* Breadcrumb / Back */}
            <div className="cd-header">
                <Link to="/cases" className="cd-back">
                    <HiOutlineArrowLeft size={18} />
                    <span>Back to Cases</span>
                </Link>
                <div className="cd-actions">
                    <button className="btn btn-secondary">
                        <HiOutlinePencil size={16} /> Edit Case
                    </button>
                    <button className="btn btn-primary">
                        <HiOutlineFlag size={16} /> Update Status
                    </button>
                </div>
            </div>

            {/* Title Section */}
            <div className="cd-title-section">
                <div className="cd-title-top">
                    <span className="cd-case-id">{caseData.id}</span>
                    <span className={`badge badge-${caseData.status.toLowerCase().replace(' ', '-')}`}>{caseData.status}</span>
                    <span className={`badge badge-${caseData.priority.toLowerCase()}`}>{caseData.priority}</span>
                </div>
                <h1 className="cd-title">{caseData.title}</h1>
                <div className="cd-tags">
                    {caseData.tags.map((tag) => (
                        <span key={tag} className="cd-tag">
                            <HiOutlineTag size={12} /> {tag}
                        </span>
                    ))}
                </div>
            </div>

            {/* Content Grid */}
            <div className="cd-content">
                {/* Main Content */}
                <div className="cd-main">
                    {/* Tabs */}
                    <div className="cd-tabs">
                        {['details', 'comments', 'timeline', 'attachments'].map((tab) => (
                            <button
                                key={tab}
                                className={`cd-tab ${activeTab === tab ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </div>

                    {/* Details Tab */}
                    {activeTab === 'details' && (
                        <div className="cd-tab-content animate-fade-in">
                            <div className="cd-description card">
                                <h3>Description</h3>
                                <p>{caseData.description}</p>
                            </div>
                        </div>
                    )}

                    {/* Comments Tab */}
                    {activeTab === 'comments' && (
                        <div className="cd-tab-content animate-fade-in">
                            <div className="cd-comments">
                                {comments.map((comment) => (
                                    <div key={comment.id} className="comment-item">
                                        <div className="avatar">{comment.user.avatar}</div>
                                        <div className="comment-body">
                                            <div className="comment-header">
                                                <strong>{comment.user.name}</strong>
                                                <span className="comment-time">{comment.time}</span>
                                            </div>
                                            <p className="comment-text">{comment.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="comment-input-box">
                                <div className="avatar">AM</div>
                                <div className="comment-input-wrapper">
                                    <textarea
                                        className="form-textarea comment-textarea"
                                        placeholder="Add a comment..."
                                        value={newComment}
                                        onChange={(e) => setNewComment(e.target.value)}
                                        rows={3}
                                    />
                                    <button className="btn btn-primary btn-sm" onClick={handleAddComment}>
                                        Post Comment
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Timeline Tab */}
                    {activeTab === 'timeline' && (
                        <div className="cd-tab-content animate-fade-in">
                            <div className="cd-timeline">
                                {mockTimeline.map((event, i) => (
                                    <div key={event.id} className="timeline-item">
                                        <div className="timeline-line" />
                                        <div className="timeline-icon">
                                            <event.icon size={16} />
                                        </div>
                                        <div className="timeline-content">
                                            <p className="timeline-action">{event.action}</p>
                                            <div className="timeline-meta">
                                                <span className="timeline-user"><HiOutlineUserCircle size={13} /> {event.user}</span>
                                                <span className="timeline-time"><HiOutlineClock size={13} /> {event.time}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Attachments Tab */}
                    {activeTab === 'attachments' && (
                        <div className="cd-tab-content animate-fade-in">
                            <div className="cd-attachments">
                                {[
                                    { name: 'forensic_analysis_report.pdf', size: '2.4 MB', date: 'Feb 16, 2026' },
                                    { name: 'access_logs_jan_feb.xlsx', size: '1.1 MB', date: 'Feb 15, 2026' },
                                    { name: 'incident_summary.docx', size: '450 KB', date: 'Feb 14, 2026' },
                                ].map((file, i) => (
                                    <div key={i} className="attachment-item card">
                                        <div className="attachment-icon">
                                            <HiOutlineDocumentText size={24} />
                                        </div>
                                        <div className="attachment-info">
                                            <span className="attachment-name">{file.name}</span>
                                            <span className="attachment-meta">{file.size} · {file.date}</span>
                                        </div>
                                        <button className="btn btn-ghost btn-sm">Download</button>
                                    </div>
                                ))}
                                <button className="btn btn-secondary">
                                    <HiOutlinePaperClip size={16} /> Upload Attachment
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Sidebar Info */}
                <div className="cd-sidebar">
                    <div className="cd-info-card card">
                        <h3 className="cd-info-title">Case Information</h3>
                        <div className="cd-info-list">
                            <div className="cd-info-row">
                                <span className="cd-info-label"><HiOutlineUser size={14} /> Assignee</span>
                                <div className="cd-info-value">
                                    <div className="avatar avatar-sm">{caseData.assignee.avatar}</div>
                                    <span>{caseData.assignee.name}</span>
                                </div>
                            </div>
                            <div className="cd-info-row">
                                <span className="cd-info-label"><HiOutlineUserCircle size={14} /> Reporter</span>
                                <div className="cd-info-value">
                                    <div className="avatar avatar-sm">{caseData.reporter.avatar}</div>
                                    <span>{caseData.reporter.name}</span>
                                </div>
                            </div>
                            <div className="cd-info-row">
                                <span className="cd-info-label"><HiOutlineTag size={14} /> Category</span>
                                <span className="cd-info-value">{caseData.category}</span>
                            </div>
                            <div className="cd-info-row">
                                <span className="cd-info-label"><HiOutlineCalendar size={14} /> Created</span>
                                <span className="cd-info-value">{formatDate(caseData.createdAt)}</span>
                            </div>
                            <div className="cd-info-row">
                                <span className="cd-info-label"><HiOutlineClock size={14} /> Updated</span>
                                <span className="cd-info-value">{formatDate(caseData.updatedAt)}</span>
                            </div>
                            <div className="cd-info-row">
                                <span className="cd-info-label"><HiOutlineCalendar size={14} /> Due Date</span>
                                <span className="cd-info-value cd-due">{formatDate(caseData.dueDate)}</span>
                            </div>
                            <div className="cd-info-row">
                                <span className="cd-info-label"><HiOutlinePaperClip size={14} /> Attachments</span>
                                <span className="cd-info-value">{caseData.attachments} files</span>
                            </div>
                            <div className="cd-info-row">
                                <span className="cd-info-label"><HiOutlineChatAlt size={14} /> Comments</span>
                                <span className="cd-info-value">{caseData.comments}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
