import React, { useState, useEffect } from 'react';
import { ordersAPI } from '../services/api';
import './OrdersPage.css';

// Mock orders data for demonstration
const mockOrders = [
    {
        order_id: 1001,
        order_number: 'ORD-20260111-001',
        user: { phone_number: '+254712345678', name: 'John Kamau' },
        items_total: 2850,
        delivery_fee: 150,
        discount_amount: 0,
        total_amount: 3000,
        delivery_address: 'Westlands, Nairobi',
        payment_method: 'mpesa',
        payment_status: 'paid',
        status: 'out_for_delivery',
        created_at: new Date(Date.now() - 2 * 60 * 60 * 1000),
        items: [
            { product_name: 'Jogoo Maize Flour 2Kg', quantity: 2, price: 130 },
            { product_name: 'Exe Wheat Flour 2Kg', quantity: 1, price: 150 }
        ]
    },
    {
        order_id: 1002,
        order_number: 'ORD-20260111-002',
        user: { phone_number: '+254787654321', name: 'Mary Ochieng' },
        items_total: 1500,
        delivery_fee: 150,
        discount_amount: 0,
        total_amount: 1650,
        delivery_address: 'Kilimani, Nairobi',
        payment_method: 'cash',
        payment_status: 'pending',
        status: 'pending',
        created_at: new Date(Date.now() - 30 * 60 * 1000),
        items: [
            { product_name: 'Blueband Original 1Kg', quantity: 1, price: 450 }
        ]
    },
    {
        order_id: 1003,
        order_number: 'ORD-20260111-003',
        user: { phone_number: '+254798765432', name: 'David Mwangi' },
        items_total: 4500,
        delivery_fee: 200,
        discount_amount: 200,
        total_amount: 4500,
        delivery_address: 'CBD, Nairobi',
        payment_method: 'mpesa',
        payment_status: 'paid',
        status: 'delivered',
        created_at: new Date(Date.now() - 24 * 60 * 60 * 1000),
        items: [
            { product_name: 'Blueband Low Fat 1Kg', quantity: 2, price: 290 },
            { product_name: 'Zenta Soap 1Kg', quantity: 1, price: 150 }
        ]
    },
    {
        order_id: 1004,
        order_number: 'ORD-20260111-004',
        user: { phone_number: '+254712111222', name: 'Alice Kipchoge' },
        items_total: 3200,
        delivery_fee: 150,
        discount_amount: 0,
        total_amount: 3350,
        delivery_address: 'Nyaya, Nairobi',
        payment_method: 'mpesa',
        payment_status: 'paid',
        status: 'processing',
        created_at: new Date(Date.now() - 1 * 60 * 60 * 1000),
        items: [
            { product_name: 'Jogoo Maize Flour 2Kg', quantity: 1, price: 130 },
            { product_name: 'Butterfly Atta Wheat 2Kg', quantity: 1, price: 220 }
        ]
    },
    {
        order_id: 1005,
        order_number: 'ORD-20260110-005',
        user: { phone_number: '+254729999888', name: 'Samuel Okonkwo' },
        items_total: 2100,
        delivery_fee: 150,
        discount_amount: 0,
        total_amount: 2250,
        delivery_address: 'South C, Nairobi',
        payment_method: 'cash',
        payment_status: 'pending',
        status: 'cancelled',
        created_at: new Date(Date.now() - 3 * 60 * 60 * 1000),
        items: [
            { product_name: 'Prestige Vanilla 1Kg', quantity: 1, price: 330 }
        ]
    }
];

const OrdersPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedStatus, setSelectedStatus] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedOrder, setSelectedOrder] = useState(null);

    useEffect(() => {
        loadOrders();
    }, [selectedStatus, searchTerm]);

    const loadOrders = async () => {
        try {
            setLoading(true);
            // Try to fetch from API first, fallback to mock data
            try {
                const params = selectedStatus !== 'all' ? { status: selectedStatus } : {};
                const response = await ordersAPI.getAll(params);
                setOrders(response.data.data || []);
            } catch (apiError) {
                console.log('API not available, using mock data');
                setOrders(mockOrders);
            }
        } catch (error) {
            console.error('Error loading orders:', error);
            setOrders(mockOrders);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            await ordersAPI.updateStatus(orderId, newStatus);
            alert('Order status updated!');
            loadOrders();
        } catch (error) {
            console.error('Error updating order:', error);
            // Update mock data if API fails
            const updated = orders.map(o => 
                o.order_id === orderId ? { ...o, status: newStatus } : o
            );
            setOrders(updated);
        }
    };

    // Calculate analytics
    const stats = {
        total: orders.length,
        pending: orders.filter(o => o.status === 'pending').length,
        processing: orders.filter(o => o.status === 'processing').length,
        delivered: orders.filter(o => o.status === 'delivered').length,
        totalRevenue: orders.reduce((sum, o) => sum + parseFloat(o.total_amount || 0), 0),
        todayRevenue: orders
            .filter(o => new Date(o.created_at).toDateString() === new Date().toDateString())
            .reduce((sum, o) => sum + parseFloat(o.total_amount || 0), 0)
    };

    const filteredOrders = orders.filter(order => {
        const matchesSearch = !searchTerm || 
            order.order_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
            order.user.phone_number.includes(searchTerm);
        const matchesStatus = selectedStatus === 'all' || order.status === selectedStatus;
        return matchesSearch && matchesStatus;
    });

    // Download orders as CSV
    const downloadCSV = () => {
        if (filteredOrders.length === 0) {
            alert('No orders to download');
            return;
        }

        let csvContent = 'Order #,Customer Name,Phone,Delivery Address,Items,Subtotal,Delivery Fee,Discount,Total,Payment Method,Payment Status,Order Status,Time\n';
        
        filteredOrders.forEach(order => {
            const items = order.items.map(i => `${i.product_name} (x${i.quantity})`).join('; ');
            const row = [
                order.order_number,
                order.user.name,
                order.user.phone_number,
                order.delivery_address,
                items,
                order.items_total,
                order.delivery_fee,
                order.discount_amount,
                order.total_amount,
                order.payment_method,
                order.payment_status,
                order.status,
                new Date(order.created_at).toLocaleString()
            ];
            csvContent += row.map(cell => `"${cell}"`).join(',') + '\n';
        });

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `orders-${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // Download orders as JSON
    const downloadJSON = () => {
        if (filteredOrders.length === 0) {
            alert('No orders to download');
            return;
        }

        const jsonContent = JSON.stringify(filteredOrders, null, 2);
        const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `orders-${new Date().toISOString().split('T')[0]}.json`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // Generate receipt for single order
    const generateReceipt = (order) => {
        let receiptContent = `
╔════════════════════════════════════════════════════════╗
║                    IPOO DELIVERY ORDER                ║
╚════════════════════════════════════════════════════════╝

ORDER #: ${order.order_number}
DATE: ${new Date(order.created_at).toLocaleString()}

CUSTOMER INFORMATION:
├─ Name: ${order.user.name}
├─ Phone: ${order.user.phone_number}
└─ Address: ${order.delivery_address}

ITEMS ORDERED:
`;
        order.items.forEach((item, index) => {
            receiptContent += `${index + 1}. ${item.product_name}
   Qty: ${item.quantity} × KSh ${item.price} = KSh ${(item.quantity * item.price).toLocaleString()}
`;
        });

        receiptContent += `
SUMMARY:
├─ Subtotal: KSh ${order.items_total.toLocaleString()}
├─ Delivery Fee: KSh ${order.delivery_fee.toLocaleString()}`;
        
        if (order.discount_amount > 0) {
            receiptContent += `\n├─ Discount: -KSh ${order.discount_amount.toLocaleString()}`;
        }

        receiptContent += `
├─ TOTAL: KSh ${order.total_amount.toLocaleString()}
│
└─ Payment: ${order.payment_method === 'cash' ? '💵 CASH' : '📱 M-PESA'} (${order.payment_status})

Status: ${order.status.toUpperCase()}
═══════════════════════════════════════════════════════════
`;
        
        const blob = new Blob([receiptContent], { type: 'text/plain;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `receipt-${order.order_number}.txt`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="orders-page">
            <div className="page-header">
                <div>
                    <h1>📦 Orders Management</h1>
                    <p className="subtitle">Track and manage all customer orders</p>
                </div>
            </div>

            {/* Analytics Cards */}
            <div className="analytics-grid">
                <div className="stat-card total">
                    <h3>Total Orders</h3>
                    <p className="stat-value">{stats.total}</p>
                </div>
                <div className="stat-card pending">
                    <h3>Pending</h3>
                    <p className="stat-value">{stats.pending}</p>
                </div>
                <div className="stat-card processing">
                    <h3>Processing</h3>
                    <p className="stat-value">{stats.processing}</p>
                </div>
                <div className="stat-card delivered">
                    <h3>Delivered</h3>
                    <p className="stat-value">{stats.delivered}</p>
                </div>
                <div className="stat-card revenue">
                    <h3>Today's Revenue</h3>
                    <p className="stat-value">KSh {stats.todayRevenue.toLocaleString()}</p>
                </div>
                <div className="stat-card total-revenue">
                    <h3>Total Revenue</h3>
                    <p className="stat-value">KSh {stats.totalRevenue.toLocaleString()}</p>
                </div>
            </div>

            {/* Filter & Search */}
            <div className="orders-controls">
                <input
                    type="text"
                    placeholder="Search by Order # or Phone..."
                    className="search-box"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <select 
                    value={selectedStatus} 
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="status-filter"
                >
                    <option value="all">All Orders</option>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="processing">Processing</option>
                    <option value="out_for_delivery">Out for Delivery</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                </select>
                <div className="download-buttons">
                    <button className="btn-download csv" onClick={downloadCSV} title="Download as CSV">
                        📥 CSV
                    </button>
                    <button className="btn-download json" onClick={downloadJSON} title="Download as JSON">
                        📥 JSON
                    </button>
                </div>
            </div>

            {/* Orders Table */}
            {loading ? (
                <div className="loading">Loading orders...</div>
            ) : (
                <div className="orders-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Order #</th>
                                <th>Customer</th>
                                <th>Items</th>
                                <th>Total</th>
                                <th>Payment</th>
                                <th>Status</th>
                                <th>Time</th>
                                <th>Action</th>
                                <th>Details</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders.map((order) => (
                                <tr key={order.order_id}>
                                    <td className="order-number">
                                        <strong>{order.order_number}</strong>
                                    </td>
                                    <td>
                                        <div className="customer-info">
                                            <p>{order.user.name}</p>
                                            <small>{order.user.phone_number}</small>
                                        </div>
                                    </td>
                                    <td>
                                        <small>{order.items?.length || 1} item(s)</small>
                                    </td>
                                    <td className="amount">
                                        <strong>KSh {parseFloat(order.total_amount).toLocaleString()}</strong>
                                    </td>
                                    <td>
                                        <span className={`payment-badge ${order.payment_status}`}>
                                            {order.payment_method === 'cash' ? '💵' : '📱'} {order.payment_status}
                                        </span>
                                    </td>
                                    <td>
                                        <span className={`status-badge ${order.status}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="time">
                                        <small>{new Date(order.created_at).toLocaleTimeString()}</small>
                                    </td>
                                    <td>
                                        <select 
                                            value={order.status}
                                            onChange={(e) => handleStatusChange(order.order_id, e.target.value)}
                                            className="status-update"
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="confirmed">Confirmed</option>
                                            <option value="processing">Processing</option>
                                            <option value="out_for_delivery">Out for Delivery</option>
                                            <option value="delivered">Delivered</option>
                                            <option value="cancelled">Cancelled</option>
                                        </select>
                                    </td>
                                    <td>
                                        <button 
                                            className="btn-view-details"
                                            onClick={() => setSelectedOrder(order)}
                                        >
                                            👁️ View
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {filteredOrders.length === 0 && <p className="no-data">No orders found</p>}
                </div>
            )}

            {/* Order Details Modal */}
            {selectedOrder && (
                <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>📋 Order Details</h2>
                            <button className="modal-close" onClick={() => setSelectedOrder(null)}>✕</button>
                        </div>

                        <div className="modal-body">
                            {/* Order Information */}
                            <div className="detail-section">
                                <h3>Order Information</h3>
                                <div className="detail-grid">
                                    <div className="detail-item">
                                        <label>Order Number</label>
                                        <p>{selectedOrder.order_number}</p>
                                    </div>
                                    <div className="detail-item">
                                        <label>Order Status</label>
                                        <p><span className={`status-badge ${selectedOrder.status}`}>{selectedOrder.status}</span></p>
                                    </div>
                                    <div className="detail-item">
                                        <label>Payment Status</label>
                                        <p><span className={`payment-badge ${selectedOrder.payment_status}`}>{selectedOrder.payment_method === 'cash' ? '💵 Cash' : '📱 M-Pesa'} - {selectedOrder.payment_status}</span></p>
                                    </div>
                                    <div className="detail-item">
                                        <label>Order Time</label>
                                        <p>{new Date(selectedOrder.created_at).toLocaleString()}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Customer Information */}
                            <div className="detail-section">
                                <h3>Customer Information</h3>
                                <div className="detail-grid">
                                    <div className="detail-item">
                                        <label>Customer Name</label>
                                        <p>{selectedOrder.user.name}</p>
                                    </div>
                                    <div className="detail-item">
                                        <label>Phone Number</label>
                                        <p>{selectedOrder.user.phone_number}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Delivery Information */}
                            <div className="detail-section">
                                <h3>📍 Delivery Address</h3>
                                <div className="address-box">
                                    <p><strong>{selectedOrder.delivery_address}</strong></p>
                                    {selectedOrder.delivery_notes && (
                                        <p className="notes">Notes: {selectedOrder.delivery_notes}</p>
                                    )}
                                </div>
                            </div>

                            {/* Order Items */}
                            <div className="detail-section">
                                <h3>🛒 Items Ordered</h3>
                                <div className="items-table">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>Product</th>
                                                <th>Quantity</th>
                                                <th>Price</th>
                                                <th>Total</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {selectedOrder.items.map((item, index) => (
                                                <tr key={index}>
                                                    <td>{item.product_name}</td>
                                                    <td>{item.quantity}</td>
                                                    <td>KSh {item.price.toLocaleString()}</td>
                                                    <td><strong>KSh {(item.quantity * item.price).toLocaleString()}</strong></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Order Summary */}
                            <div className="detail-section order-summary">
                                <div className="summary-item">
                                    <span>Items Subtotal:</span>
                                    <strong>KSh {selectedOrder.items_total.toLocaleString()}</strong>
                                </div>
                                <div className="summary-item">
                                    <span>Delivery Fee:</span>
                                    <strong>KSh {selectedOrder.delivery_fee.toLocaleString()}</strong>
                                </div>
                                {selectedOrder.discount_amount > 0 && (
                                    <div className="summary-item discount">
                                        <span>Discount:</span>
                                        <strong>-KSh {selectedOrder.discount_amount.toLocaleString()}</strong>
                                    </div>
                                )}
                                <div className="summary-item total">
                                    <span>Total Amount:</span>
                                    <strong>KSh {selectedOrder.total_amount.toLocaleString()}</strong>
                                </div>
                            </div>
                        </div>

                        <div className="modal-footer">
                            <button 
                                className="btn-download-receipt"
                                onClick={() => generateReceipt(selectedOrder)}
                            >
                                🧾 Download Receipt
                            </button>
                            <button className="btn-close" onClick={() => setSelectedOrder(null)}>Close</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default OrdersPage;
