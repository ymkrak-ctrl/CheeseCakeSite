import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import dayjs from "dayjs"

function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    loadOrder();
  }, []);

  const loadOrder = async () => {
    const { data } = await axios.get(`/api/orders/getorderbyid?id=${id}`);
    setOrder(data);
  };

  if (!order) {
    return <div className="container mt-4">Loading...</div>;
  }

  return (
    <div className="container mt-4">
      <h2>Order Details</h2>
      <div className="card p-4 shadow">
        <p><span className="fw-bold">Name:</span> {order.name}</p>
        <p><span className="fw-bold">Email:</span> {order.email}</p>
        <p><span className="fw-bold">Base Flavor:</span> {order.baseFlavor}</p>
        <p><span className="fw-bold">Toppings:</span> {order.toppings}</p>
        <p><span className="fw-bold">Special Requests:</span> {order.specialRequests}</p>
        <p><span className="fw-bold">Quantity:</span> {order.quantity}</p>
              <p><span className="fw-bold">Delivery Date:</span> {dayjs(order.deliveryDate).format("MMMM D, YYYY")}</p>
        <p><span className="fw-bold">Total Price:</span> ${order.totalPrice.toFixed(2)}</p>
      </div>

      <Link to="/orders" className="btn btn-secondary mt-3">Back to Orders</Link>
    </div>
  );
}

export default OrderDetails;