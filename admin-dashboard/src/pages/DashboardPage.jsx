import React, { useState, useEffect } from 'react';
import Notifications from '../components/Notifications';
import './DashboardPage.css';

// Mock data for analytics
const mockOrders = [
    { order_id: 1001, total_amount: 3000, status: 'delivered', created_at: new Date(Date.now() - 2 * 60 * 60 * 1000), items: [{ product_name: 'Jogoo Maize Flour 2Kg', quantity: 2, price: 130 }, { product_name: 'Exe Wheat Flour 2Kg', quantity: 1, price: 150 }] },
    { order_id: 1002, total_amount: 1650, status: 'pending', created_at: new Date(Date.now() - 30 * 60 * 1000), items: [{ product_name: 'Blueband Original 1Kg', quantity: 1, price: 450 }] },
    { order_id: 1003, total_amount: 4500, status: 'delivered', created_at: new Date(Date.now() - 24 * 60 * 60 * 1000), items: [{ product_name: 'Blueband Low Fat 1Kg', quantity: 2, price: 290 }, { product_name: 'Zenta Soap 1Kg', quantity: 1, price: 150 }] },
    { order_id: 1004, total_amount: 3350, status: 'processing', created_at: new Date(Date.now() - 1 * 60 * 60 * 1000), items: [{ product_name: 'Jogoo Maize Flour 2Kg', quantity: 1, price: 130 }, { product_name: 'Butterfly Atta Wheat 2Kg', quantity: 1, price: 220 }] },
    { order_id: 1005, total_amount: 2250, status: 'cancelled', created_at: new Date(Date.now() - 3 * 60 * 60 * 1000), items: [{ product_name: 'Prestige Vanilla 1Kg', quantity: 1, price: 330 }] },
];

const mockProducts = [
    { product_id: 1, product_name: 'Jogoo Maize Flour 2Kg', cost_price: 100, selling_price: 130, stock_status: 'in_stock', category: 'Flour & Grains', orders: 12 },
    { product_id: 2, product_name: 'Exe Wheat Flour 2Kg', cost_price: 110, selling_price: 150, stock_status: 'in_stock', category: 'Flour & Grains', orders: 8 },
    { product_id: 3, product_name: 'Blueband Original 1Kg', cost_price: 350, selling_price: 450, stock_status: 'low_stock', category: 'Spreads', orders: 15 },
    { product_id: 4, product_name: 'Blueband Low Fat 1Kg', cost_price: 220, selling_price: 290, stock_status: 'in_stock', category: 'Spreads', orders: 10 },
    { product_id: 5, product_name: 'Zenta Soap 1Kg', cost_price: 110, selling_price: 150, stock_status: 'in_stock', category: 'Soap & Bath', orders: 7 },
    { product_id: 6, product_name: 'Butterfly Atta Wheat 2Kg', cost_price: 170, selling_price: 220, stock_status: 'in_stock', category: 'Flour & Grains', orders: 5 },
    { product_id: 7, product_name: 'Prestige Vanilla 1Kg', cost_price: 250, selling_price: 330, stock_status: 'out_of_stock', category: 'Spreads', orders: 3 },
];

const DashboardPage = () => {
    const [timeRange, setTimeRange] = useState('today'); // today, week, month, all

    // Calculate analytics
    const getDateRange = () => {
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        
        switch(timeRange) {
            case 'today':
                return today;
            case 'week':
                return new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            case 'month':
                return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
            default:
                return new Date(0);
        }
    };

    const filterByDateRange = (orders) => {
        const startDate = getDateRange();
        return orders.filter(o => new Date(o.created_at) >= startDate);
    };

    const filteredOrders = filterByDateRange(mockOrders);

    const stats = {
        totalOrders: filteredOrders.length,
        totalRevenue: filteredOrders.reduce((sum, o) => sum + o.total_amount, 0),
        avgOrderValue: filteredOrders.length > 0 ? (filteredOrders.reduce((sum, o) => sum + o.total_amount, 0) / filteredOrders.length).toFixed(2) : 0,
        deliveredOrders: filteredOrders.filter(o => o.status === 'delivered').length,
        pendingOrders: filteredOrders.filter(o => o.status === 'pending').length,
        processingOrders: filteredOrders.filter(o => o.status === 'processing').length,
    };

    // Calculate profit
    const totalCost = filteredOrders.reduce((sum, order) => {
        return sum + order.items.reduce((itemSum, item) => {
            const product = mockProducts.find(p => p.product_name === item.product_name);
            return itemSum + (product ? product.cost_price * item.quantity : 0);
        }, 0);
    }, 0);

    const profit = stats.totalRevenue - totalCost;
    const profitMargin = stats.totalRevenue > 0 ? ((profit / stats.totalRevenue) * 100).toFixed(1) : 0;

    // Top selling products
    const topProducts = [...mockProducts]
        .sort((a, b) => b.orders - a.orders)
        .slice(0, 5);

    // Category breakdown
    const categoryBreakdown = mockProducts.reduce((acc, product) => {
        const existing = acc.find(c => c.category === product.category);
        if (existing) {
            existing.count += 1;
            existing.totalValue += product.selling_price;
        } else {
            acc.push({
                category: product.category,
                count: 1,
                totalValue: product.selling_price
            });
        }
        return acc;
    }, []).sort((a, b) => b.count - a.count);

    // Inventory status
    const inventoryStatus = {
        inStock: mockProducts.filter(p => p.stock_status === 'in_stock').length,
        lowStock: mockProducts.filter(p => p.stock_status === 'low_stock').length,
        outOfStock: mockProducts.filter(p => p.stock_status === 'out_of_stock').length,
    };

    return (
        <div className="dashboard-page">
            <div className="dashboard-header">
                <div>
                    <h1>📊 Dashboard</h1>
                    <p className="subtitle">Real-time business analytics</p>
                </div>
                <div className="header-controls">
                    <Notifications />
                    <div className="time-range-selector">
                    <button 
                        className={`range-btn ${timeRange === 'today' ? 'active' : ''}`}
                        onClick={() => setTimeRange('today')}
                    >
                        Today
                    </button>
                    <button 
                        className={`range-btn ${timeRange === 'week' ? 'active' : ''}`}
                        onClick={() => setTimeRange('week')}
                    >
                        This Week
                    </button>
                    <button 
                        className={`range-btn ${timeRange === 'month' ? 'active' : ''}`}
                        onClick={() => setTimeRange('month')}
                    >
                        This Month
                    </button>
                    <button 
                        className={`range-btn ${timeRange === 'all' ? 'active' : ''}`}
                        onClick={() => setTimeRange('all')}
                    >
                        All Time
                    </button>
                    </div>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="metrics-grid">
                <div className="metric-card revenue">
                    <div className="metric-icon">💰</div>
                    <div className="metric-content">
                        <p className="metric-label">Total Revenue</p>
                        <p className="metric-value">KSh {stats.totalRevenue.toLocaleString()}</p>
                        <p className="metric-subtext">{stats.totalOrders} orders</p>
                    </div>
                </div>

                <div className="metric-card profit">
                    <div className="metric-icon">📈</div>
                    <div className="metric-content">
                        <p className="metric-label">Total Profit</p>
                        <p className="metric-value">KSh {profit.toLocaleString()}</p>
                        <p className="metric-subtext">{profitMargin}% margin</p>
                    </div>
                </div>

                <div className="metric-card average">
                    <div className="metric-icon">📊</div>
                    <div className="metric-content">
                        <p className="metric-label">Avg Order Value</p>
                        <p className="metric-value">KSh {stats.avgOrderValue}</p>
                        <p className="metric-subtext">per order</p>
                    </div>
                </div>

                <div className="metric-card orders">
                    <div className="metric-icon">📦</div>
                    <div className="metric-content">
                        <p className="metric-label">Total Orders</p>
                        <p className="metric-value">{stats.totalOrders}</p>
                        <p className="metric-subtext">
                            ✅ {stats.deliveredOrders} delivered
                        </p>
                    </div>
                </div>
            </div>

            {/* Order Status Overview */}
            <div className="status-overview">
                <div className="status-card delivered">
                    <h3>Delivered</h3>
                    <p className="status-value">{stats.deliveredOrders}</p>
                    <p className="status-pct">{stats.totalOrders > 0 ? ((stats.deliveredOrders / stats.totalOrders) * 100).toFixed(0) : 0}%</p>
                </div>
                <div className="status-card processing">
                    <h3>Processing</h3>
                    <p className="status-value">{stats.processingOrders}</p>
                    <p className="status-pct">{stats.totalOrders > 0 ? ((stats.processingOrders / stats.totalOrders) * 100).toFixed(0) : 0}%</p>
                </div>
                <div className="status-card pending">
                    <h3>Pending</h3>
                    <p className="status-value">{stats.pendingOrders}</p>
                    <p className="status-pct">{stats.totalOrders > 0 ? ((stats.pendingOrders / stats.totalOrders) * 100).toFixed(0) : 0}%</p>
                </div>
            </div>

            <div className="analytics-row">
                {/* Top Products */}
                <div className="section top-products">
                    <h2>🏆 Top Selling Products</h2>
                    <div className="products-list">
                        {topProducts.map((product, index) => (
                            <div key={product.product_id} className="product-item">
                                <div className="rank">#{index + 1}</div>
                                <div className="product-info">
                                    <p className="product-name">{product.product_name}</p>
                                    <p className="product-category">{product.category}</p>
                                </div>
                                <div className="product-stats">
                                    <p className="orders">{product.orders} orders</p>
                                    <p className="profit">KSh {((product.selling_price - product.cost_price) * product.orders).toLocaleString()}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Inventory Status */}
                <div className="section inventory-status">
                    <h2>📦 Inventory Status</h2>
                    <div className="inventory-breakdown">
                        <div className="inventory-item in-stock">
                            <p className="inventory-label">In Stock</p>
                            <p className="inventory-count">{inventoryStatus.inStock}</p>
                            <div className="inventory-bar" style={{width: `${(inventoryStatus.inStock / mockProducts.length) * 100}%`}}></div>
                        </div>
                        <div className="inventory-item low-stock">
                            <p className="inventory-label">Low Stock</p>
                            <p className="inventory-count">{inventoryStatus.lowStock}</p>
                            <div className="inventory-bar" style={{width: `${(inventoryStatus.lowStock / mockProducts.length) * 100}%`}}></div>
                        </div>
                        <div className="inventory-item out-of-stock">
                            <p className="inventory-label">Out of Stock</p>
                            <p className="inventory-count">{inventoryStatus.outOfStock}</p>
                            <div className="inventory-bar" style={{width: `${(inventoryStatus.outOfStock / mockProducts.length) * 100}%`}}></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Category Distribution */}
            <div className="section category-breakdown">
                <h2>📂 Products by Category</h2>
                <div className="categories-grid">
                    {categoryBreakdown.map(cat => (
                        <div key={cat.category} className="category-card">
                            <h3>{cat.category}</h3>
                            <p className="category-count">{cat.count} products</p>
                            <p className="category-value">KSh {cat.totalValue.toLocaleString()}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
