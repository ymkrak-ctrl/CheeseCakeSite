import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import dayjs from "dayjs";

function ViewOrders() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        const { data } = await axios.get("/api/orders/getorders");
        setOrders(data);
    };

    return (
        <div className="container mt-4">
            <h2>All Cheesecake Orders</h2>
            <table className="table table-bordered table-striped mt-3">
                <thead className="table-dark">
                    <tr>
                        <th>Name</th>
                        <th>Base Flavor</th>
                        <th>Toppings</th>
                        <th>Qty</th>
                        <th>Delivery Date</th>
                        <th>Total Price</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((o, index) => (
                        <tr key={index}>
                            <td>{o.name}</td>
                            <td>{o.baseFlavor}</td>
                            <td>{o.toppings}</td>
                            <td>{o.quantity}</td>
                            <td>{dayjs(o.deliveryDate).format("MM/DD/YYYY")}</td>
                            <td>${o.totalPrice.toFixed(2)}</td>
                            <td>
                                <Link to={`/orders/${o.id}`} className="btn btn-sm btn-info">
                                    View Details
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ViewOrders;
