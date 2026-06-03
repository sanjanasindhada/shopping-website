import React from 'react'
import { useNavigate } from 'react-router-dom';
import "./payment.css";
import Checkout from "./Checkout";
import shipping from "../component/Assets/shipping.jpg";
import payment from "../component/Assets/payement.avif";
import review from "../component/Assets/right.png";
import place_order from "../component/Assets/place-order.jpg";
export default function Payment() {
    const navigate = useNavigate();
    const [selectedPayment, setSelectedPayment] = React.useState(() => {
        const savedPayment = localStorage.getItem("payment");
        return savedPayment ? JSON.parse(savedPayment) : "";
    });
    const handlePaymentChange = (e) => {
        setSelectedPayment(e.target.value);

        localStorage.setItem(
            "payment",
            JSON.stringify(e.target.value)
        );
    };
    return (<>
        <Checkout currentStep={2} />
        <div className="payment-container">
            <div className="payment-option">
                <input type="radio" name="payment" value="Cash On Delivery" onChange={handlePaymentChange}
                    checked={selectedPayment === "Cash On Delivery"} />
                <div>
                    <span>Cash on Delivery</span>
                    <p>Pay when you receive the product</p>
                </div>
            </div>

            <div className="payment-option">
                <input type="radio" name="payment" value="UPI" onChange={handlePaymentChange}
                    checked={selectedPayment === "UPI"} />
                < div >
                    <span>UPI</span>
                    <p>Pay using any UPI app</p>
                </div>
            </div>

            <div className="payment-option">
                <input type="radio" name="payment" value="Credit Card" onChange={handlePaymentChange}
                    checked={selectedPayment === "Credit Card"} />
                <div>
                    <span>Credit Card</span>
                    <p>Visa, Mastercard, Rupay</p>
                </div>
            </div>

            <div className="payment-option">
                <input type="radio" name="payment" value="Debit Card" onChange={handlePaymentChange}
                    checked={selectedPayment === "Dedit Card"} />
                <div>
                    <span>Debit Card</span>
                    <p>Visa, Mastercard, Rupay</p>
                </div>
            </div>

            <div className="payment-option">
                <input type="radio" name="payment" value="Net Banking" onChange={handlePaymentChange}
                    checked={selectedPayment === "Net Banking"} />
                <div>
                    <span>Net Banking</span>
                    <p>All major banks supported</p>
                </div>
            </div>
            <button className='review-btn' onClick={() => {
                navigate("/review")
            }} disabled={!selectedPayment}>
                CONTINUE TO REVIEW
            </button>
            <button className="back-btn" onClick={() => navigate("/shipping")}>
                ← BACK TO SHIPPING
            </button>
        </div >
    </>
    )
}
