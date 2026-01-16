import React, { useState, useEffect } from 'react';
import './CategoriesPage.css';

// Mock categories data
const mockCategories = [
    { 
        category_id: 1, 
        category_name: 'Flour & Grains', 
        slug: 'flour-grains',
        description: 'Wheat flour, maize flour and grain products',
        product_count: 15,
        status: 'active',
        created_at: new Date('2025-01-01')
    },
    { 
        category_id: 2, 
        category_name: 'Spreads', 
        slug: 'spreads',
        description: 'Margarine, butter and spread products',
        product_count: 12,
        status: 'active',
        created_at: new Date('2025-01-01')
    },
    { 
        category_id: 3, 
        category_name: 'Soap & Bath', 
        slug: 'soap-bath',
        description: 'Bar soaps and bathing products',
        product_count: 8,
        status: 'active',
        created_at: new Date('2025-01-05')
    },
    { 
        category_id: 4, 
        category_name: 'Household', 
        slug: 'household',
        description: 'Cleaning and household products',
        product_count: 10,
        status: 'active',
        created_at: new Date('2025-01-10')
    },
    { 
        category_id: 5, 
        category_name: 'Snacks & Confectionery', 
        slug: 'snacks',
        description: 'Snacks, candies and confectionery items',
        product_count: 5,
        status: 'inactive',
        created_at: new Date('2025-01-15')
    },
];

const CategoriesPage = () => {
    const [categories, setCategories] = useState(mockCategories);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        category_name: '',
        slug: '',
        description: '',
        status: 'active'
    });
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const updated = { ...prev, [name]: value };
            // Auto-generate slug from category name
            if (name === 'category_name') {
                updated.slug = value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
            }
            return updated;
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (editingId) {
            // Update existing category
            const updated = categories.map(cat =>
                cat.category_id === editingId
                    ? { ...cat, ...formData }
                    : cat
            );
            setCategories(updated);
            setEditingId(null);
        } else {
            // Add new category
            const newCategory = {
                category_id: Math.max(...categories.map(c => c.category_id), 0) + 1,
                ...formData,
                product_count: 0,
                created_at: new Date()
            };
            setCategories([...categories, newCategory]);
        }

        setFormData({ category_name: '', slug: '', description: '', status: 'active' });
        setShowForm(false);
    };

    const handleEdit = (category) => {
        setFormData({
            category_name: category.category_name,
            slug: category.slug,
            description: category.description,
            status: category.status
        });
        setEditingId(category.category_id);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this category?')) {
            setCategories(categories.filter(cat => cat.category_id !== id));
        }
    };

    const handleCancel = () => {
        setShowForm(false);
        setEditingId(null);
        setFormData({ category_name: '', slug: '', description: '', status: 'active' });
    };

    // Filter categories
    const filteredCategories = categories.filter(cat => {
        const matchesSearch = cat.category_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            cat.slug.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'all' || cat.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    // Calculate stats
    const stats = {
        total: categories.length,
        active: categories.filter(c => c.status === 'active').length,
        inactive: categories.filter(c => c.status === 'inactive').length,
        totalProducts: categories.reduce((sum, c) => sum + c.product_count, 0),
        topCategory: categories.reduce((max, c) => c.product_count > max.product_count ? c : max, categories[0])
    };

    return (
        <div className="categories-page">
            <div className="page-header">
                <div>
                    <h1>📂 Categories Management</h1>
                    <p className="subtitle">Organize and manage product categories</p>
                </div>
                <button 
                    className="btn-primary"
                    onClick={() => setShowForm(true)}
                >
                    ➕ Add Category
                </button>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
                <div className="stat-card total">
                    <h3>Total Categories</h3>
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
                <div className="stat-card products">
                    <h3>Total Products</h3>
                    <p className="stat-value">{stats.totalProducts}</p>
                </div>
                <div className="stat-card top">
                    <h3>Top Category</h3>
                    <p className="stat-value">{stats.topCategory?.category_name}</p>
                    <p className="stat-subtext">{stats.topCategory?.product_count} products</p>
                </div>
            </div>

            {/* Add/Edit Form */}
            {showForm && (
                <div className="category-form">
                    <h2>{editingId ? 'Edit Category' : 'Add New Category'}</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Category Name *</label>
                            <input
                                type="text"
                                name="category_name"
                                value={formData.category_name}
                                onChange={handleInputChange}
                                placeholder="e.g., Flour & Grains"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Slug (URL-friendly) *</label>
                            <input
                                type="text"
                                name="slug"
                                value={formData.slug}
                                onChange={handleInputChange}
                                placeholder="Auto-generated"
                                required
                            />
                            <small>Auto-generated from category name</small>
                        </div>

                        <div className="form-group">
                            <label>Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                placeholder="Describe this category..."
                                rows="3"
                            ></textarea>
                        </div>

                        <div className="form-group">
                            <label>Status</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleInputChange}
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="btn-save">
                                {editingId ? '💾 Update' : '➕ Create'} Category
                            </button>
                            <button type="button" className="btn-cancel" onClick={handleCancel}>
                                ✕ Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Search & Filter */}
            <div className="categories-controls">
                <input
                    type="text"
                    placeholder="Search categories..."
                    className="search-box"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="status-filter"
                >
                    <option value="all">All Categories ({stats.total})</option>
                    <option value="active">✅ Active ({stats.active})</option>
                    <option value="inactive">⏸️ Inactive ({stats.inactive})</option>
                </select>
            </div>

            {/* Categories Grid */}
            <div className="categories-grid">
                {filteredCategories.length > 0 ? (
                    filteredCategories.map(category => (
                        <div key={category.category_id} className={`category-card ${category.status}`}>
                            <div className="card-header">
                                <h3>{category.category_name}</h3>
                                <span className={`status-badge ${category.status}`}>
                                    {category.status === 'active' ? '✅ Active' : '⏸️ Inactive'}
                                </span>
                            </div>

                            <p className="slug">/{category.slug}</p>
                            <p className="description">{category.description}</p>

                            <div className="card-stats">
                                <div className="stat">
                                    <span className="label">Products</span>
                                    <span className="value">{category.product_count}</span>
                                </div>
                                <div className="stat">
                                    <span className="label">Created</span>
                                    <span className="value">{new Date(category.created_at).toLocaleDateString()}</span>
                                </div>
                            </div>

                            <div className="card-actions">
                                <button 
                                    className="btn-edit"
                                    onClick={() => handleEdit(category)}
                                >
                                    ✏️ Edit
                                </button>
                                <button 
                                    className="btn-delete"
                                    onClick={() => handleDelete(category.category_id)}
                                >
                                    🗑️ Delete
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="no-data">No categories found</div>
                )}
            </div>
        </div>
    );
};

export default CategoriesPage;
