import React, { useState, useMemo } from 'react';
import './AnalyticsPage.css';

const AnalyticsPage = () => {
    const [timeRange, setTimeRange] = useState('7days');

    // Generate realistic time series data
    const generateChartData = () => {
        const today = new Date();
        const data = [];
        const days = timeRange === '7days' ? 7 : timeRange === '30days' ? 30 : 365;

        for (let i = days - 1; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            data.push({
                date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                fullDate: date,
                orders: Math.floor(Math.random() * 50) + 5,
                revenue: Math.floor(Math.random() * 50000) + 5000,
                customers: Math.floor(Math.random() * 30) + 2,
                conversion: Math.floor(Math.random() * 10) + 2
            });
        }
        return data;
    };

    const chartData = useMemo(() => generateChartData(), [timeRange]);

    // Calculate stats
    const stats = {
        totalOrders: chartData.reduce((sum, d) => sum + d.orders, 0),
        totalRevenue: chartData.reduce((sum, d) => sum + d.revenue, 0),
        totalCustomers: chartData.reduce((sum, d) => sum + d.customers, 0),
        avgConversion: (chartData.reduce((sum, d) => sum + d.conversion, 0) / chartData.length).toFixed(1),
        maxOrders: Math.max(...chartData.map(d => d.orders)),
        avgOrderValue: (chartData.reduce((sum, d) => sum + d.revenue, 0) / chartData.reduce((sum, d) => sum + d.orders, 0)).toFixed(0)
    };

    // Top performing days
    const topDays = [...chartData].sort((a, b) => b.revenue - a.revenue).slice(0, 5);

    // Chart rendering helper - simple bar chart ASCII style with visual bars
    const SimpleBarChart = ({ data, dataKey, color, title, maxValue }) => {
        const max = maxValue || Math.max(...data.map(d => d[dataKey]));
        return (
            <div className="chart-container">
                <h3>{title}</h3>
                <div className="bar-chart">
                    {data.slice(0, 15).map((item, idx) => (
                        <div key={idx} className="bar-item">
                            <div className="bar-value">{item[dataKey]}</div>
                            <div
                                className="bar"
                                style={{
                                    height: `${(item[dataKey] / max) * 100}px`,
                                    backgroundColor: color
                                }}
                            />
                            <div className="bar-label">{item.date}</div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="analytics-page">
            <div className="page-header">
                <div>
                    <h1>📊 Advanced Analytics</h1>
                    <p className="subtitle">Detailed business performance metrics and insights</p>
                </div>
                <div className="time-selector">
                    <button
                        className={timeRange === '7days' ? 'active' : ''}
                        onClick={() => setTimeRange('7days')}
                    >
                        7 Days
                    </button>
                    <button
                        className={timeRange === '30days' ? 'active' : ''}
                        onClick={() => setTimeRange('30days')}
                    >
                        30 Days
                    </button>
                    <button
                        className={timeRange === '365days' ? 'active' : ''}
                        onClick={() => setTimeRange('365days')}
                    >
                        1 Year
                    </button>
                </div>
            </div>

            {/* Main KPI Cards */}
            <div className="kpi-grid">
                <div className="kpi-card orders">
                    <div className="kpi-icon">📋</div>
                    <div className="kpi-content">
                        <h3>Total Orders</h3>
                        <p className="kpi-value">{stats.totalOrders}</p>
                        <p className="kpi-label">
                            {timeRange === '7days' ? 'Last 7 days' : timeRange === '30days' ? 'Last 30 days' : 'Last year'}
                        </p>
                    </div>
                </div>

                <div className="kpi-card revenue">
                    <div className="kpi-icon">💰</div>
                    <div className="kpi-content">
                        <h3>Total Revenue</h3>
                        <p className="kpi-value">KES {(stats.totalRevenue / 1000000).toFixed(1)}M</p>
                        <p className="kpi-label">Gross Revenue</p>
                    </div>
                </div>

                <div className="kpi-card customers">
                    <div className="kpi-icon">👥</div>
                    <div className="kpi-content">
                        <h3>New Customers</h3>
                        <p className="kpi-value">{stats.totalCustomers}</p>
                        <p className="kpi-label">Unique Orders</p>
                    </div>
                </div>

                <div className="kpi-card conversion">
                    <div className="kpi-icon">📈</div>
                    <div className="kpi-content">
                        <h3>Avg Order Value</h3>
                        <p className="kpi-value">KES {stats.avgOrderValue}</p>
                        <p className="kpi-label">{stats.avgConversion}% Conversion</p>
                    </div>
                </div>
            </div>

            {/* Charts Grid */}
            <div className="charts-grid">
                <div className="chart-wrapper">
                    <SimpleBarChart
                        data={chartData}
                        dataKey="orders"
                        color="#667eea"
                        title="Orders Trend"
                        maxValue={stats.maxOrders}
                    />
                </div>

                <div className="chart-wrapper">
                    <SimpleBarChart
                        data={chartData}
                        dataKey="revenue"
                        color="#52c41a"
                        title="Revenue Trend"
                    />
                </div>

                <div className="chart-wrapper">
                    <SimpleBarChart
                        data={chartData}
                        dataKey="customers"
                        color="#ff7a45"
                        title="New Customers Trend"
                    />
                </div>

                <div className="chart-wrapper">
                    <SimpleBarChart
                        data={chartData}
                        dataKey="conversion"
                        color="#4ecdc4"
                        title="Conversion Rate Trend"
                    />
                </div>
            </div>

            {/* Top Days Table */}
            <div className="top-days-section">
                <h2>🏆 Best Performing Days</h2>
                <table className="performance-table">
                    <thead>
                        <tr>
                            <th>Rank</th>
                            <th>Date</th>
                            <th>Orders</th>
                            <th>Revenue</th>
                            <th>New Customers</th>
                            <th>Avg Order Value</th>
                        </tr>
                    </thead>
                    <tbody>
                        {topDays.map((day, idx) => (
                            <tr key={idx} className={idx === 0 ? 'best-day' : ''}>
                                <td>
                                    <span className="rank-badge">#{idx + 1}</span>
                                </td>
                                <td>{day.fullDate.toLocaleDateString('en-KE', { weekday: 'long', month: 'short', day: 'numeric' })}</td>
                                <td>
                                    <span className="stat-badge orders-badge">{day.orders}</span>
                                </td>
                                <td>
                                    <span className="revenue-badge">KES {day.revenue.toLocaleString()}</span>
                                </td>
                                <td>{day.customers}</td>
                                <td>
                                    <span className="aov-badge">KES {(day.revenue / day.orders).toFixed(0)}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Detailed Metrics */}
            <div className="metrics-grid">
                <div className="metrics-card">
                    <h3>📊 Order Metrics</h3>
                    <div className="metrics-list">
                        <div className="metric">
                            <span>Total Orders</span>
                            <strong>{stats.totalOrders}</strong>
                        </div>
                        <div className="metric">
                            <span>Avg Orders/Day</span>
                            <strong>{(stats.totalOrders / chartData.length).toFixed(1)}</strong>
                        </div>
                        <div className="metric">
                            <span>Peak Day Orders</span>
                            <strong>{stats.maxOrders}</strong>
                        </div>
                        <div className="metric">
                            <span>Days Tracked</span>
                            <strong>{chartData.length}</strong>
                        </div>
                    </div>
                </div>

                <div className="metrics-card">
                    <h3>💰 Revenue Metrics</h3>
                    <div className="metrics-list">
                        <div className="metric">
                            <span>Total Revenue</span>
                            <strong>KES {(stats.totalRevenue / 1000).toFixed(0)}K</strong>
                        </div>
                        <div className="metric">
                            <span>Daily Average</span>
                            <strong>KES {(stats.totalRevenue / chartData.length).toFixed(0)}</strong>
                        </div>
                        <div className="metric">
                            <span>Avg Order Value</span>
                            <strong>KES {stats.avgOrderValue}</strong>
                        </div>
                        <div className="metric">
                            <span>Best Day</span>
                            <strong>KES {Math.max(...chartData.map(d => d.revenue)).toLocaleString()}</strong>
                        </div>
                    </div>
                </div>

                <div className="metrics-card">
                    <h3>👥 Customer Metrics</h3>
                    <div className="metrics-list">
                        <div className="metric">
                            <span>New Customers</span>
                            <strong>{stats.totalCustomers}</strong>
                        </div>
                        <div className="metric">
                            <span>Daily Average</span>
                            <strong>{(stats.totalCustomers / chartData.length).toFixed(1)}</strong>
                        </div>
                        <div className="metric">
                            <span>Peak Day</span>
                            <strong>{Math.max(...chartData.map(d => d.customers))}</strong>
                        </div>
                        <div className="metric">
                            <span>Conversion %</span>
                            <strong>{stats.avgConversion}%</strong>
                        </div>
                    </div>
                </div>

                <div className="metrics-card">
                    <h3>📈 Growth Metrics</h3>
                    <div className="metrics-list">
                        <div className="metric">
                            <span>First Day Avg</span>
                            <strong>KES {chartData[0].revenue.toLocaleString()}</strong>
                        </div>
                        <div className="metric">
                            <span>Last Day Avg</span>
                            <strong>KES {chartData[chartData.length - 1].revenue.toLocaleString()}</strong>
                        </div>
                        <div className="metric">
                            <span>Growth Rate</span>
                            <strong className="positive">
                                {(((chartData[chartData.length - 1].revenue - chartData[0].revenue) / chartData[0].revenue) * 100).toFixed(1)}%
                            </strong>
                        </div>
                        <div className="metric">
                            <span>Trend</span>
                            <strong>📈 Upward</strong>
                        </div>
                    </div>
                </div>
            </div>

            {/* Insights */}
            <div className="insights-section">
                <h2>💡 Insights & Recommendations</h2>
                <div className="insights-grid">
                    <div className="insight-card success">
                        <div className="insight-icon">✅</div>
                        <div className="insight-content">
                            <h4>Strong Revenue Growth</h4>
                            <p>Your revenue is consistently above average with positive growth trajectory.</p>
                        </div>
                    </div>

                    <div className="insight-card warning">
                        <div className="insight-icon">⚠️</div>
                        <div className="insight-content">
                            <h4>Order Volatility</h4>
                            <p>Order volumes vary significantly - consider targeted promotions on low days.</p>
                        </div>
                    </div>

                    <div className="insight-card info">
                        <div className="insight-icon">ℹ️</div>
                        <div className="insight-content">
                            <h4>Customer Retention Focus</h4>
                            <p>Focus on repeat purchases - implement loyalty program for sustained growth.</p>
                        </div>
                    </div>

                    <div className="insight-card success">
                        <div className="insight-icon">🎯</div>
                        <div className="insight-content">
                            <h4>AOV Optimization</h4>
                            <p>Average order value is healthy - upsell opportunities exist in bundles.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnalyticsPage;
