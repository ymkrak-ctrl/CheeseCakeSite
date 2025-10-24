import React from 'react';
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="container" style={{ marginTop: 200 }}>
            <div className="text-center">
            <h1>Welcome to the Cheesecake Factory</h1>
            <button onClick={() => navigate('/orderform')} className="btn btn-primary mb-3">
                Click here to order
            </button>
            </div>
        </div>
    );
};

export default Home;