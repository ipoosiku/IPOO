import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import AnalyticsPage from './pages/AnalyticsPage';
import ProductsPage from './pages/ProductsPage';
import OrdersPage from './pages/OrdersPage';
import InventoryPage from './pages/InventoryPage';
import CategoriesPage from './pages/CategoriesPage';
import CustomersPage from './pages/CustomersPage';
import UsersPage from './pages/UsersPage';
import './App.css';

function App() {
    // DISABLED SIGN-IN: Set to true to bypass login (keep LoginPage code for later re-enabling)
    const [isLoggedIn, setIsLoggedIn] = useState(true);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // DISABLED: Comment out authentication check
        // const token = localStorage.getItem('admin_token');
        // setIsLoggedIn(!!token);
        setLoading(false);
    }, []);

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    return (
        <BrowserRouter>
            <div className="app">
                <Sidebar isLoggedIn={isLoggedIn} />
                <div className="main-content">
                    <Routes>
                        <Route 
                            path="/login" 
                            element={<LoginPage onLogin={() => setIsLoggedIn(true)} />} 
                        />
                        <Route 
                            path="/dashboard" 
                            element={isLoggedIn ? <DashboardPage /> : <Navigate to="/login" />} 
                        />
                        <Route 
                            path="/analytics" 
                            element={isLoggedIn ? <AnalyticsPage /> : <Navigate to="/login" />} 
                        />
                        <Route 
                            path="/products" 
                            element={isLoggedIn ? <ProductsPage /> : <Navigate to="/login" />} 
                        />
                        <Route 
                            path="/orders" 
                            element={isLoggedIn ? <OrdersPage /> : <Navigate to="/login" />} 
                        />
                        <Route 
                            path="/inventory" 
                            element={isLoggedIn ? <InventoryPage /> : <Navigate to="/login" />} 
                        />
                        <Route 
                            path="/categories" 
                            element={isLoggedIn ? <CategoriesPage /> : <Navigate to="/login" />} 
                        />
                        <Route 
                            path="/customers" 
                            element={isLoggedIn ? <CustomersPage /> : <Navigate to="/login" />} 
                        />
                        <Route 
                            path="/users" 
                            element={isLoggedIn ? <UsersPage /> : <Navigate to="/login" />} 
                        />
                        <Route 
                            path="/" 
                            element={isLoggedIn ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} 
                        />
                    </Routes>
                </div>
            </div>
        </BrowserRouter>
    );
}

export default App;
