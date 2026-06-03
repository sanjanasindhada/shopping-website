import React from "react";
import "./ShippingAddress.css";
import Checkout from "./Checkout";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function ShippingAddress() {
    const navigate = useNavigate();
    const [shipping, setShipping] = useState(() => {
        const savedShipping = localStorage.getItem("shipping");

        return savedShipping
            ? JSON.parse(savedShipping)
            : {
                name: "",
                phone: "",
                email: "",
                address: "",
                city: "",
                state: "",
                pincode: "",
                country: ""
            };
    });
    const handleChange = (e) => { setShipping({ ...shipping, [e.target.name]: e.target.value }) };
    return (
        <div className="shipping-container">
            <Checkout currentStep={1} />
            <div className="shipping-card">
                <h2>Shipping Address</h2>

                <div className="row">
                    <div className="input-group">
                        <label>Full Name</label>
                        <input type="text" placeholder="Rahul Sharma" name="name" value={shipping.name} onChange={handleChange} />
                    </div>

                    <div className="input-group">
                        <label>Phone Number</label>
                        <input type="text" placeholder="9876543210" name="phone" value={shipping.phone} onChange={handleChange} />
                    </div>
                </div>

                <div className="input-group">
                    <label>Email Address</label>
                    <input type="email" placeholder="rahul@gmail.com" name="email" value={shipping.email} onChange={handleChange} />
                </div>

                <div className="input-group">
                    <label>Address</label>
                    <input
                        type="text"
                        placeholder="123, Green Park, Near Metro Station"
                        name="address"
                        onChange={handleChange}
                        value={shipping.address}
                    />
                </div>

                <div className="row">
                    <div className="input-group">
                        <label>City</label>
                        <input type="text" placeholder="New Delhi" name="city" value={shipping.city} onChange={handleChange} />
                    </div>

                    <div className="input-group">
                        <label>State</label>
                        <input type="text" placeholder="Delhi" name="state" value={shipping.state} onChange={handleChange} />
                    </div>

                    <div className="input-group">
                        <label>Pincode</label>
                        <input type="text" placeholder="110016" name="pincode" value={shipping.pincode} onChange={handleChange} />
                    </div>

                    <div className="input-group">
                        <label>Country</label>
                        <select value={shipping.country} onChange={handleChange} name="country">
                            <option value="">select country</option>
                            <option>India</option>
                            <option>USA</option>
                            <option>UK</option>
                        </select>
                    </div>
                </div>

                <button className="continue-btn" disabled={!shipping.name || !shipping.phone || !shipping.email || !shipping.address
                    || !shipping.city || !shipping.state || !shipping.pincode || !shipping.country}
                    onClick={() => {
                        localStorage.setItem("shipping", JSON.stringify(shipping));
                        navigate("/Payment")
                    }} >
                    CONTINUE TO PAYMENT
                </button>
            </div>
        </div>
    );
}