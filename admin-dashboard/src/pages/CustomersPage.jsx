import React, { useState } from 'react';
import './CustomersPage.css';

// Mock customers data
const mockCustomers = [
    {
        customer_id: 1,
        name: 'Amina Hassan',
        phone: '+254712345678',
        email: 'amina@example.com',
        location: 'Westlands, Nairobi',
        total_orders: 15,
        total_spent: 45230,
        status: 'active',
        joined_date: new Date('2025-01-15'),
        last_order: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    },
    {
        customer_id: 2,
        name: 'James Kipchoge',
        phone: '+254787654321',
        email: 'james@example.com',
        location: 'Karen, Nairobi',
        total_orders: 23,
        total_spent: 78950,
        status: 'active',
        joined_date: new Date('2024-12-01'),
        last_order: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
    },
    {
        customer_id: 3,
        name: 'Sarah Omondi',
        phone: '+254798765432',
        email: 'sarah@example.com',
        location: 'Kilimani, Nairobi',
        total_orders: 8,
        total_spent: 32100,
        status: 'active',
        joined_date: new Date('2025-02-10'),
        last_order: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
    },
    {
        customer_id: 4,
        name: 'David Kariuki',
        phone: '+254712111222',
        email: 'david@example.com',
        location: 'Parklands, Nairobi',
        total_orders: 5,
        total_spent: 18500,
        status: 'inactive',
        joined_date: new Date('2025-01-20'),
        last_order: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    },
    {
        customer_id: 5,
        name: 'Grace Nyambura',
        phone: '+254723333444',
        email: 'grace@example.com',
        location: 'Lavington, Nairobi',
        total_orders: 31,
        total_spent: 120450,
        status: 'active',
        joined_date: new Date('2024-11-05'),
        last_order: new Date(Date.now() - 3 * 60 * 60 * 1000)
    },
    {
        customer_id: 6,
        name: 'Mohammed Ali',
        phone: '+254755555666',
        email: 'mohammed@example.com',
        location: 'Muthaiga, Nairobi',
        total_orders: 12,
        total_spent: 55670,
        status: 'active',
        joined_date: new Date('2025-02-15'),
        last_order: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    },
];

const CustomersPage = () => {
    const [customers, setCustomers] = useState(mockCustomers);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [filterStatus, setFilterStatus] = useState('all');
    const [sortBy, setSortBy] = useState('spent');

    const handleStatusChange = (id, status) => {
        setCustomers(customers.map(c =>
            c.customer_id === id ? { ...c, status } : c
        ));
    };

    const filteredAndSortedCustomers = customers
        .filter(c => {
            const matchesSearch =
                c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                c.phone.includes(searchTerm) ||
                c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                c.location.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesStatus = filterStatus === 'all' || c.status === filterStatus;

            return matchesSearch && matchesStatus;
        })
        .sort((a, b) => {
            if (sortBy === 'spent') return b.total_spent - a.total_spent;
            if (sortBy === 'orders') return b.total_orders - a.total_orders;
            if (sortBy === 'recent') return new Date(b.last_order) - new Date(a.last_order);
            return 0;
        });

    const stats = {
        total: customers.length,
        active: customers.filter(c => c.status === 'active').length,
        inactive: customers.filter(c => c.status === 'inactive').length,
        totalSpent: customers.reduce((sum, c) => sum + c.total_spent, 0),
        totalOrders: customers.reduce((sum, c) => sum + c.total_orders, 0),
        avgValue: (customers.reduce((sum, c) => sum + c.total_spent, 0) / customers.length).toFixed(0)
    };

    const topCustomers = [...customers].sort((a, b) => b.total_spent - a.total_spent).slice(0, 3);

    return (
        <div className="customers-page">
            <div className="page-header">
                <div>
                    <h1>👥 Customers Management</h1>
                    <p className="subtitle">Manage and track customer information</p>
                </div>
            </div>

            {/* Stats */}
            <div className="stats-grid">
                <div className="stat-card total">
                    <h3>Total Customers</h3>
                    <p className="stat-value">{stats.total}</p>
                </div>
                <div className="stat-card active">
                    <h3>Active</h3>
                    <p className="stat-value">{stats.active}</p>
                </div>
                <div className="stat-card spent">
                    <h3>Total Spent</h3>
                    <p className="stat-value">KES {(stats.totalSpent / 1000).toFixed(1)}K</p>
                </div>
                <div className="stat-card orders">
                    <h3>Total Orders</h3>
                    <p className="stat-value">{stats.totalOrders}</p>
                </div>
            </div>

            {/* Top Customers */}
            <div className="top-customers">
                <h2>🏆 Top Customers</h2>
                <div className="top-customers-grid">
                    {topCustomers.map((customer, idx) => (
                        <div key={customer.customer_id} className="top-customer-card">
                            <div className="rank">#{idx + 1}</div>
                            <div className="info">
                                <p className="name">{customer.name}</p>
                                <p className="spent">KES {customer.total_spent.toLocaleString()}</p>
                                <p className="orders">{customer.total_orders} orders</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Controls */}
            <div className="customers-controls">
                <input
                    type="text"
                    placeholder="Search by name, phone, email or location..."
                    className="search-box"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className="control-buttons">
                    <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="filter-select">
                        <option value="all">All Status</option>
                        <option value="active">Active Only</option>
                        <option value="inactive">Inactive Only</option>
                    </select>
                    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="filter-select">
                        <option value="spent">Sort: Highest Spent</option>
                        <option value="orders">Sort: Most Orders</option>
                        <option value="recent">Sort: Most Recent</option>
                    </select>
                </div>
            </div>

            {/* Customers Table */}
            <div className="customers-container">
                <table className="customers-table">
                    <thead>
                        <tr>
                            <th>Customer</th>
                            <th>Contact</th>
                            <th>Location</th>
                            <th>Orders</th>
                            <th>Total Spent</th>
                            <th>Last Order</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredAndSortedCustomers.length > 0 ? (
                            filteredAndSortedCustomers.map(customer => (
                                <tr key={customer.customer_id} className={customer.status}>
                                    <td className="name-cell">
                                        <div className="avatar">{customer.name.charAt(0)}</div>
                                        <div>
                                            <p className="name">{customer.name}</p>
                                            <p className="date">Joined: {new Date(customer.joined_date).toLocaleDateString()}</p>
                                        </div>
                                    </td>
                                    <td>
                                        <p>{customer.phone}</p>
                                        <p className="secondary">{customer.email}</p>
                                    </td>
                                    <td>{customer.location}</td>
                                    <td>
                                        <span className="badge badge-info">{customer.total_orders}</span>
                                    </td>
                                    <td>
                                        <span className="amount">KES {customer.total_spent.toLocaleString()}</span>
                                    </td>
                                    <td>{new Date(customer.last_order).toLocaleDateString()}</td>
                                    <td>
                                        <select
                                            value={customer.status}
                                            onChange={(e) => handleStatusChange(customer.customer_id, e.target.value)}
                                            className={`status-select ${customer.status}`}
                                        >
                                            <option value="active">Active</option>
                                            <option value="inactive">Inactive</option>
                                        </select>
                                    </td>
                                    <td>
                                        <button
                                            className="btn-view"
                                            onClick={() => setSelectedCustomer(customer)}
                                        >
                                            👁️ View
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="8" className="no-data">No customers found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Customer Detail Modal */}
            {selectedCustomer && (
                <div className="modal-overlay" onClick={() => setSelectedCustomer(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{selectedCustomer.name}</h2>
                            <button className="modal-close" onClick={() => setSelectedCustomer(null)}>✕</button>
                        </div>

                        <div className="customer-detail-grid">
                            <div className="detail-section">
                                <h3>📞 Contact Information</h3>
                                <div className="detail-item">
                                    <label>Phone</label>
                                    <p>{selectedCustomer.phone}</p>
                                </div>
                                <div className="detail-item">
                                    <label>Email</label>
                                    <p>{selectedCustomer.email}</p>
                                </div>
                            </div>

                            <div className="detail-section">
                                <h3>📍 Location & Status</h3>
                                <div className="detail-item">
                                    <label>Location</label>
                                    <p>{selectedCustomer.location}</p>
                                </div>
                                <div className="detail-item">
                                    <label>Status</label>
                                    <span className={`status-badge ${selectedCustomer.status}`}>
                                        {selectedCustomer.status === 'active' ? '✅ Active' : '⏸️ Inactive'}
                                    </span>
                                </div>
                            </div>

                            <div className="detail-section">
                                <h3>📊 Order History</h3>
                                <div className="detail-item">
                                    <label>Total Orders</label>
                                    <p className="large">{selectedCustomer.total_orders}</p>
                                </div>
                                <div className="detail-item">
                                    <label>Total Spent</label>
                                    <p className="large">KES {selectedCustomer.total_spent.toLocaleString()}</p>
                                </div>
                            </div>

                            <div className="detail-section">
                                <h3>📅 Timeline</h3>
                                <div className="detail-item">
                                    <label>Joined</label>
                                    <p>{new Date(selectedCustomer.joined_date).toLocaleDateString('en-KE', { 
                                        year: 'numeric', 
                                        month: 'long', 
                                        day: 'numeric' 
                                    })}</p>
                                </div>
                                <div className="detail-item">
                                    <label>Last Order</label>
                                    <p>{new Date(selectedCustomer.last_order).toLocaleString('en-KE')}</p>
                                </div>
                            </div>
                        </div>

                        <div className="modal-footer">
                            <button className="btn-primary" onClick={() => setSelectedCustomer(null)}>Close</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CustomersPage;
