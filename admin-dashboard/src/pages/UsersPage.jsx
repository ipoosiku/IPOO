import React, { useState, useEffect } from 'react';
import './UsersPage.css';

// Mock admin users data
const mockUsers = [
    {
        user_id: 1,
        name: 'Admin Master',
        email: 'admin@ipoo.co.ke',
        phone: '+254712345678',
        role: 'super_admin',
        status: 'active',
        created_at: new Date('2025-01-01'),
        last_login: new Date(Date.now() - 1 * 60 * 60 * 1000)
    },
    {
        user_id: 2,
        name: 'John Manager',
        email: 'john@ipoo.co.ke',
        phone: '+254787654321',
        role: 'manager',
        status: 'active',
        created_at: new Date('2025-02-01'),
        last_login: new Date(Date.now() - 2 * 60 * 60 * 1000)
    },
    {
        user_id: 3,
        name: 'Sarah Support',
        email: 'sarah@ipoo.co.ke',
        phone: '+254798765432',
        role: 'support',
        status: 'active',
        created_at: new Date('2025-03-01'),
        last_login: new Date(Date.now() - 5 * 60 * 60 * 1000)
    },
    {
        user_id: 4,
        name: 'Peter Inactive',
        email: 'peter@ipoo.co.ke',
        phone: '+254712111222',
        role: 'operator',
        status: 'inactive',
        created_at: new Date('2025-04-01'),
        last_login: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    },
];

const UsersPage = () => {
    const [users, setUsers] = useState(mockUsers);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        role: 'operator',
        status: 'active'
    });
    const [searchTerm, setSearchTerm] = useState('');

    const roles = {
        super_admin: { label: '👑 Super Admin', color: '#ff6b6b' },
        manager: { label: '📊 Manager', color: '#4ecdc4' },
        operator: { label: '👤 Operator', color: '#95e1d3' },
        support: { label: '💬 Support', color: '#ffd93d' }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (editingId) {
            const updated = users.map(u =>
                u.user_id === editingId ? { ...u, ...formData } : u
            );
            setUsers(updated);
            setEditingId(null);
        } else {
            const newUser = {
                user_id: Math.max(...users.map(u => u.user_id), 0) + 1,
                ...formData,
                created_at: new Date(),
                last_login: null
            };
            setUsers([...users, newUser]);
        }

        setFormData({ name: '', email: '', phone: '', role: 'operator', status: 'active' });
        setShowForm(false);
    };

    const handleEdit = (user) => {
        setFormData({
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
            status: user.status
        });
        setEditingId(user.user_id);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            setUsers(users.filter(u => u.user_id !== id));
        }
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingId(null);
        setFormData({ name: '', email: '', phone: '', role: 'operator', status: 'active' });
    };

    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.phone.includes(searchTerm)
    );

    const stats = {
        total: users.length,
        active: users.filter(u => u.status === 'active').length,
        inactive: users.filter(u => u.status === 'inactive').length,
        admins: users.filter(u => u.role === 'super_admin').length
    };

    return (
        <div className="users-page">
            <div className="page-header">
                <div>
                    <h1>👥 Users Management</h1>
                    <p className="subtitle">Manage admin users and permissions</p>
                </div>
                <button className="btn-primary" onClick={() => setShowForm(true)}>
                    ➕ Add User
                </button>
            </div>

            {/* Stats */}
            <div className="stats-grid">
                <div className="stat-card total">
                    <h3>Total Users</h3>
                    <p className="stat-value">{stats.total}</p>
                </div>
                <div className="stat-card active">
                    <h3>Active</h3>
                    <p className="stat-value">{stats.active}</p>
                </div>
                <div className="stat-card inactive">
                    <h3>Inactive</h3>
                    <p className="stat-value">{stats.inactive}</p>
                </div>
                <div className="stat-card admins">
                    <h3>Admins</h3>
                    <p className="stat-value">{stats.admins}</p>
                </div>
            </div>

            {/* Form */}
            {showForm && (
                <div className="user-form">
                    <h2>{editingId ? 'Edit User' : 'Add New User'}</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Email *</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Phone</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                />
                            </div>
                            <div className="form-group">
                                <label>Role</label>
                                <select name="role" value={formData.role} onChange={handleInputChange}>
                                    <option value="operator">Operator</option>
                                    <option value="support">Support</option>
                                    <option value="manager">Manager</option>
                                    <option value="super_admin">Super Admin</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Status</label>
                                <select name="status" value={formData.status} onChange={handleInputChange}>
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="btn-save">
                                {editingId ? '💾 Update' : '➕ Create'} User
                            </button>
                            <button type="button" className="btn-cancel" onClick={handleCancel}>
                                ✕ Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Search */}
            <div className="users-controls">
                <input
                    type="text"
                    placeholder="Search users by name, email or phone..."
                    className="search-box"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* Users Grid */}
            <div className="users-grid">
                {filteredUsers.length > 0 ? (
                    filteredUsers.map(user => (
                        <div key={user.user_id} className={`user-card ${user.status}`}>
                            <div className="user-header">
                                <div className="user-avatar">{user.name.charAt(0)}</div>
                                <div>
                                    <h3>{user.name}</h3>
                                    <span className="role-badge" style={{ backgroundColor: roles[user.role]?.color }}>
                                        {roles[user.role]?.label}
                                    </span>
                                </div>
                            </div>

                            <div className="user-info">
                                <p>📧 {user.email}</p>
                                <p>📱 {user.phone}</p>
                                <p>📅 Joined: {new Date(user.created_at).toLocaleDateString()}</p>
                                <p>🕐 Last Login: {user.last_login ? new Date(user.last_login).toLocaleString() : 'Never'}</p>
                            </div>

                            <div className="user-status">
                                <span className={`status-badge ${user.status}`}>
                                    {user.status === 'active' ? '✅ Active' : '⏸️ Inactive'}
                                </span>
                            </div>

                            <div className="user-actions">
                                <button className="btn-edit" onClick={() => handleEdit(user)}>✏️ Edit</button>
                                <button className="btn-delete" onClick={() => handleDelete(user.user_id)}>🗑️ Delete</button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="no-data">No users found</div>
                )}
            </div>
        </div>
    );
};

export default UsersPage;
