import React from 'react';
import { Link } from 'react-router-dom';

const Layout = ({ children }) => {
    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div className="container">
                    <Link className="navbar-brand" to="/">Cheesecake Factory</Link>

                    <div className="navbar-nav ms-auto">
                        <Link className="nav-link" to="/orderform">Order</Link>
                        <Link className="nav-link" to="/orders">View Orders</Link>
                    </div>

                </div>
            </nav>

            <div className="container mt-4">
                {children}
            </div>
        </>
    );
};

export default Layout;
