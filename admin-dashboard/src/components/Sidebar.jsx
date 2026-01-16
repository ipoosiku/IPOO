import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ isLoggedIn }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('admin_token');
        navigate('/login');
        window.location.reload();
    };

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <h2>IPOO Admin</h2>
            </div>

            {isLoggedIn && (
                <>
                    <nav className="sidebar-nav">
                        <Link to="/dashboard" className="nav-link">
                            📊 Dashboard
                        </Link>
                        <Link to="/analytics" className="nav-link">
                            📈 Analytics
                        </Link>
                        <Link to="/orders" className="nav-link">
                            📋 Orders
                        </Link>
                        <Link to="/products" className="nav-link">
                            📦 Products
                        </Link>
                        <Link to="/inventory" className="nav-link">
                            📦 Inventory
                        </Link>
                        <Link to="/categories" className="nav-link">
                            📂 Categories
                        </Link>
                        <Link to="/customers" className="nav-link">
                            👥 Customers
                        </Link>
                        <Link to="/users" className="nav-link">
                            👨‍💼 Users
                        </Link>
                    </nav>

                    <div className="sidebar-footer">
                        <button onClick={handleLogout} className="btn-logout">
                            Logout
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default Sidebar;
