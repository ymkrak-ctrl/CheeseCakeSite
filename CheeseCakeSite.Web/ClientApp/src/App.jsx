import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './Pages/Home';
import Success from './Pages/Success';
import OrderForm from './Pages/OrderForm';
import ViewOrders from './Pages/ViewOrders';
import OrderDetails from './Pages/OrderDetails';


const App = () => {
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/orderform" element={<OrderForm />} />
                <Route path="/success" element={<Success />} />
                <Route path="/orders" element={<ViewOrders />} />
                <Route path="/orders/:id" element={<OrderDetails />} />
            </Routes>
        </Layout>
    );
};

export default App;