import React, { useState, useEffect } from 'react';
import './InventoryPage.css';

// Mock inventory data with stock levels
const mockInventory = [
    { product_id: 1, product_name: 'Jogoo Maize Flour 2Kg', stock_level: 2, reorder_level: 10, category: 'Flour & Grains', cost_price: 100, selling_price: 130 },
    { product_id: 2, product_name: 'Exe Wheat Flour 2Kg', stock_level: 0, reorder_level: 8, category: 'Flour & Grains', cost_price: 110, selling_price: 150 },
    { product_id: 3, product_name: 'Blueband Original 1Kg', stock_level: 5, reorder_level: 15, category: 'Spreads', cost_price: 350, selling_price: 450 },
    { product_id: 4, product_name: 'Blueband Low Fat 1Kg', stock_level: 25, reorder_level: 12, category: 'Spreads', cost_price: 220, selling_price: 290 },
    { product_id: 5, product_name: 'Zenta Soap 1Kg', stock_level: 8, reorder_level: 20, category: 'Soap & Bath', cost_price: 110, selling_price: 150 },
    { product_id: 6, product_name: 'Butterfly Atta Wheat 2Kg', stock_level: 45, reorder_level: 15, category: 'Flour & Grains', cost_price: 170, selling_price: 220 },
    { product_id: 7, product_name: 'Prestige Vanilla 1Kg', stock_level: 0, reorder_level: 10, category: 'Spreads', cost_price: 250, selling_price: 330 },
    { product_id: 8, product_name: 'Pembe Maize Flour 2Kg', stock_level: 3, reorder_level: 10, category: 'Flour & Grains', cost_price: 120, selling_price: 150 },
    { product_id: 9, product_name: 'Raha Maize Flour 2Kg', stock_level: 12, reorder_level: 8, category: 'Flour & Grains', cost_price: 160, selling_price: 200 },
    { product_id: 10, product_name: 'Soko Maize Flour 2Kg', stock_level: 30, reorder_level: 12, category: 'Flour & Grains', cost_price: 130, selling_price: 160 },
];

const InventoryPage = () => {
    const [inventory, setInventory] = useState(mockInventory);
    const [filterStatus, setFilterStatus] = useState('all'); // all, critical, low, ok
    const [searchTerm, setSearchTerm] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editStock, setEditStock] = useState(null);

    // Categorize inventory status
    const getStatus = (item) => {
        if (item.stock_level === 0) return 'critical';
        if (item.stock_level < item.reorder_level) return 'low';
        return 'ok';
    };

    // Filter inventory
    const getFilteredInventory = () => {
        let filtered = inventory;

        if (filterStatus !== 'all') {
            filtered = filtered.filter(item => getStatus(item) === filterStatus);
        }

        if (searchTerm) {
            filtered = filtered.filter(item =>
                item.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.category.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        return filtered.sort((a, b) => {
            const statusOrder = { critical: 0, low: 1, ok: 2 };
            return statusOrder[getStatus(a)] - statusOrder[getStatus(b)];
        });
    };

    // Calculate statistics
    const stats = {
        total: inventory.length,
        critical: inventory.filter(item => getStatus(item) === 'critical').length,
        low: inventory.filter(item => getStatus(item) === 'low').length,
        ok: inventory.filter(item => getStatus(item) === 'ok').length,
        totalValue: inventory.reduce((sum, item) => sum + (item.stock_level * item.cost_price), 0),
        needReorder: inventory.filter(item => item.stock_level <= item.reorder_level).length,
    };

    // Update stock
    const handleStockUpdate = (productId, newStock) => {
        const updated = inventory.map(item =>
            item.product_id === productId
                ? { ...item, stock_level: parseInt(newStock) }
                : item
        );
        setInventory(updated);
        setEditingId(null);
        setEditStock(null);
    };

    // Quick reorder
    const handleQuickReorder = (item) => {
        const suggestedQuantity = item.reorder_level - item.stock_level;
        const cost = suggestedQuantity * item.cost_price;
        alert(`📦 Reorder ${item.product_name}\nSuggested: ${suggestedQuantity} units\nCost: KSh ${cost.toLocaleString()}\n\nImplement your ordering process here`);
    };

    const filteredItems = getFilteredInventory();

    return (
        <div className="inventory-page">
            <div className="page-header">
                <div>
                    <h1>📦 Inventory Management</h1>
                    <p className="subtitle">Track stock levels and manage reorders</p>
                </div>
            </div>

            {/* Alert Cards */}
            <div className="alert-cards">
                <div className="alert critical">
                    <div className="alert-icon">🚨</div>
                    <div className="alert-content">
                        <h3>Out of Stock</h3>
                        <p className="alert-number">{stats.critical}</p>
                        <p className="alert-text">Items out of stock</p>
                    </div>
                </div>
                <div className="alert warning">
                    <div className="alert-icon">⚠️</div>
                    <div className="alert-content">
                        <h3>Low Stock</h3>
                        <p className="alert-number">{stats.low}</p>
                        <p className="alert-text">Below reorder level</p>
                    </div>
                </div>
                <div className="alert success">
                    <div className="alert-icon">✅</div>
                    <div className="alert-content">
                        <h3>In Stock</h3>
                        <p className="alert-number">{stats.ok}</p>
                        <p className="alert-text">Optimal levels</p>
                    </div>
                </div>
                <div className="alert info">
                    <div className="alert-icon">💰</div>
                    <div className="alert-content">
                        <h3>Total Value</h3>
                        <p className="alert-number">KSh {stats.totalValue.toLocaleString()}</p>
                        <p className="alert-text">Current stock value</p>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="inventory-controls">
                <input
                    type="text"
                    placeholder="Search products..."
                    className="search-box"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="status-filter"
                >
                    <option value="all">All Items ({stats.total})</option>
                    <option value="critical">🚨 Out of Stock ({stats.critical})</option>
                    <option value="low">⚠️ Low Stock ({stats.low})</option>
                    <option value="ok">✅ In Stock ({stats.ok})</option>
                </select>
            </div>

            {/* Inventory Table */}
            <div className="inventory-table">
                <table>
                    <thead>
                        <tr>
                            <th>Product Name</th>
                            <th>Category</th>
                            <th>Current Stock</th>
                            <th>Reorder Level</th>
                            <th>Status</th>
                            <th>Stock Value</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredItems.length > 0 ? filteredItems.map((item) => {
                            const status = getStatus(item);
                            const isEditing = editingId === item.product_id;
                            const stockValue = item.stock_level * item.cost_price;
                            const percentOfReorder = item.reorder_level > 0 ? ((item.stock_level / item.reorder_level) * 100).toFixed(0) : 100;

                            return (
                                <tr key={item.product_id} className={`status-${status}`}>
                                    <td className="product-name">{item.product_name}</td>
                                    <td className="category">{item.category}</td>
                                    <td className="stock-level">
                                        {isEditing ? (
                                            <input
                                                type="number"
                                                className="stock-input"
                                                value={editStock}
                                                onChange={(e) => setEditStock(e.target.value)}
                                                autoFocus
                                            />
                                        ) : (
                                            <div className="stock-display">
                                                <span className={`stock-number ${status}`}>{item.stock_level}</span>
                                                <div className="stock-bar">
                                                    <div className={`bar-fill ${status}`} style={{ width: `${Math.min(percentOfReorder, 100)}%` }}></div>
                                                </div>
                                            </div>
                                        )}
                                    </td>
                                    <td className="reorder-level">{item.reorder_level}</td>
                                    <td>
                                        <span className={`status-badge ${status}`}>
                                            {status === 'critical' && '🚨 Out of Stock'}
                                            {status === 'low' && '⚠️ Low Stock'}
                                            {status === 'ok' && '✅ In Stock'}
                                        </span>
                                    </td>
                                    <td className="stock-value">
                                        KSh {stockValue.toLocaleString()}
                                    </td>
                                    <td className="actions">
                                        {isEditing ? (
                                            <div className="action-buttons">
                                                <button
                                                    className="btn-save"
                                                    onClick={() => handleStockUpdate(item.product_id, editStock)}
                                                >
                                                    ✓ Save
                                                </button>
                                                <button
                                                    className="btn-cancel"
                                                    onClick={() => setEditingId(null)}
                                                >
                                                    ✕ Cancel
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="action-buttons">
                                                <button
                                                    className="btn-edit"
                                                    onClick={() => {
                                                        setEditingId(item.product_id);
                                                        setEditStock(item.stock_level);
                                                    }}
                                                >
                                                    ✏️ Edit
                                                </button>
                                                {status !== 'ok' && (
                                                    <button
                                                        className="btn-reorder"
                                                        onClick={() => handleQuickReorder(item)}
                                                    >
                                                        🛒 Order
                                                    </button>
                                                )}
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            );
                        }) : (
                            <tr>
                                <td colSpan="7" className="no-data">No items found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Reorder Summary */}
            {stats.needReorder > 0 && (
                <div className="reorder-summary">
                    <h3>📋 Reorder Summary</h3>
                    <p>{stats.needReorder} products need reordering</p>
                    <button className="btn-generate-list">Generate Purchase Order</button>
                </div>
            )}
        </div>
    );
};

export default InventoryPage;
