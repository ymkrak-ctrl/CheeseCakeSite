//add form validation 
//find out how to highlight in red empty fields
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';


const baseFlavors = ['Original', 'Chocolate', 'Strawberry', "Brownie", "Caramel"];
const availableToppings = ['Strawberry', 'Chocolate Chips', 'Caramel Chips', 'Blueberries', 'Oreos', "Caramel Drizzle", "Whipped Cream"];

const basePrice = 49.99;
const toppingPrice = 3.95;


const OrderFormPage = () => {
    const navigate = useNavigate();


    const [order, setOrder] = useState({
        name: '',
        email: '',
        baseFlavor: '',
        toppings: [],
        specialRequests: '',
        quantity: 1,
        deliveryDate: '',
    });

    const onTextChange = e => {
        setOrder({ ...order, [e.target.name]: e.target.value });
    };

    const onCheckboxChange = e => {
        const { value, checked } = e.target;
        setOrder({
            ...order,
            toppings: checked
                ? [...order.toppings, value]
                : order.toppings.filter(t => t !== value)
        });
    };

    const total = () => {
        return (basePrice + (order.toppings.length * toppingPrice)) * order.quantity;
    };

    const onSubmitClick = async () => {
        const { name, email, baseFlavor, toppings, specialRequests, quantity, deliveryDate } = order;

        const fullOrder = {
            name,
            email,
            baseFlavor,
            toppings: toppings.join(', '),
            specialRequests,
            quantity,
            deliveryDate: deliveryDate ? dayjs(deliveryDate).format('YYYY-MM-DD') : null,
            totalPrice: total()
        };
        await axios.post("/api/orders/addorder", fullOrder);
        navigate('/success');
    };



    const { name, email, baseFlavor, toppings, specialRequests, quantity, deliveryDate } = order;

    return (
        <div className="container" style={{ marginTop: 50 }}>
            <div className="row">

                <div className="col-md-6">
                    <h2>Customize Your Cheesecake</h2>

                    <div className="mb-3">
                        <label className="form-label">Name</label>
                        <input type="text" className="form-control" name="name" value={name} onChange={onTextChange} />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input type="email" className="form-control" name="email" value={email} onChange={onTextChange} />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Base Flavor ($49.99)</label>
                        <select className="form-select" name="baseFlavor" value={baseFlavor} onChange={onTextChange}>
                            <option value="">Choose...</option>
                            {baseFlavors.map((flavor, i) => <option key={i} value={flavor}>{flavor}</option>)}
                        </select>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Toppings (+$3.95 each)</label>
                        {availableToppings.map((topping, i) => (
                            <div key={i}>
                                <input
                                    type="checkbox"
                                    value={topping}
                                    checked={toppings.includes(topping)}
                                    onChange={onCheckboxChange}
                                    className="form-check-input me-2"
                                />
                                {topping}
                            </div>
                        ))}
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Special Requests</label>
                        <textarea
                            className="form-control"
                            name="specialRequests"
                            rows={4}
                            value={specialRequests}
                            onChange={onTextChange}
                        ></textarea>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Quantity</label>
                        <input type="number" className="form-control" name="quantity" min="1" value={quantity} onChange={onTextChange} />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Delivery Date</label>
                        <input type="date" className="form-control" name="deliveryDate" value={deliveryDate} onChange={onTextChange} />
                    </div>

                    <button className="btn btn-primary" onClick={onSubmitClick}>
                        Submit Order
                    </button>
                </div>


                <div className="col-md-6">
                    <h2>Live Preview</h2>
                    <div className="card p-3 shadow-sm">
                        <img
                            src="https://react-cheesecake-ordering.lit-projects.com/cheesecake.jpg"
                            alt="Cheesecake preview"
                            className="img-fluid rounded mb-3"
                        />
                        <p><strong>Base:</strong> {baseFlavor || "None selected"}</p>
                        <p><strong>Toppings:</strong> {toppings.length > 0 ? toppings.join(", ") : "None"}</p>
                        <p><strong>Special Requests:</strong> {specialRequests || "None"}</p>
                        <p><strong>Quantity:</strong> {quantity}</p>
                        <p><strong>Delivery Date:</strong> {deliveryDate || "None selected"}</p>
                        <p><strong>Total Price:</strong> ${total().toFixed(2)}</p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default OrderFormPage;