import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    HiOutlinePlus,
    HiOutlineArrowLeft,
} from 'react-icons/hi';
import { users, caseCategories } from '../data/mockData';
import './CreateCase.css';

const priorityOptions = ['Low', 'Medium', 'High', 'Urgent'];

export default function CreateCase() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        title: '',
        description: '',
        category: '',
        priority: 'Medium',
        assignee: '',
        dueDate: '',
        tags: '',
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, this would POST to an API
        alert('Case created successfully!');
        navigate('/cases');
    };

    return (
        <div className="create-case-page animate-fade-in">
            <button className="cd-back" onClick={() => navigate(-1)}>
                <HiOutlineArrowLeft size={18} />
                <span>Back</span>
            </button>

            <div className="cc-container">
                <div className="cc-header">
                    <div className="cc-header-icon">
                        <HiOutlinePlus size={24} />
                    </div>
                    <div>
                        <h1 className="cc-title">Create New Case</h1>
                        <p className="cc-subtitle">Fill in the details to open a new case</p>
                    </div>
                </div>

                <form className="cc-form" onSubmit={handleSubmit}>
                    <div className="cc-form-grid">
                        {/* Title */}
                        <div className="form-group cc-full">
                            <label className="form-label">Case Title *</label>
                            <input
                                type="text"
                                name="title"
                                className="form-input"
                                placeholder="Enter a descriptive case title..."
                                value={form.title}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* Description */}
                        <div className="form-group cc-full">
                            <label className="form-label">Description *</label>
                            <textarea
                                name="description"
                                className="form-textarea"
                                placeholder="Provide detailed information about the case..."
                                value={form.description}
                                onChange={handleChange}
                                rows={5}
                                required
                            />
                        </div>

                        {/* Category */}
                        <div className="form-group">
                            <label className="form-label">Category *</label>
                            <select
                                name="category"
                                className="form-select"
                                value={form.category}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select category</option>
                                {caseCategories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

                        {/* Priority */}
                        <div className="form-group">
                            <label className="form-label">Priority *</label>
                            <div className="priority-selector">
                                {priorityOptions.map(p => (
                                    <button
                                        key={p}
                                        type="button"
                                        className={`priority-option ${form.priority === p ? 'selected' : ''} priority-${p.toLowerCase()}`}
                                        onClick={() => setForm({ ...form, priority: p })}
                                    >
                                        {p}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Assignee */}
                        <div className="form-group">
                            <label className="form-label">Assign To</label>
                            <select
                                name="assignee"
                                className="form-select"
                                value={form.assignee}
                                onChange={handleChange}
                            >
                                <option value="">Select assignee</option>
                                {users.map(user => (
                                    <option key={user.id} value={user.id}>{user.name} — {user.role}</option>
                                ))}
                            </select>
                        </div>

                        {/* Due Date */}
                        <div className="form-group">
                            <label className="form-label">Due Date</label>
                            <input
                                type="date"
                                name="dueDate"
                                className="form-input"
                                value={form.dueDate}
                                onChange={handleChange}
                            />
                        </div>

                        {/* Tags */}
                        <div className="form-group cc-full">
                            <label className="form-label">Tags</label>
                            <input
                                type="text"
                                name="tags"
                                className="form-input"
                                placeholder="Comma-separated tags (e.g. finance, urgent, confidential)"
                                value={form.tags}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="cc-actions">
                        <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary btn-lg">
                            <HiOutlinePlus size={18} /> Create Case
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
