import React, { useContext } from 'react'
import right_tick from "../component/Assets/right_tick.png";
import "./Order.css";
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/Shopcontextprovider';
export default function Order() {
    const { setCartItem } = useContext(ShopContext);
    const handleContinueShopping = () => {
        setCartItem({});
        localStorage.removeItem("cartItem");
        localStorage.removeItem("shipping");
        localStorage.removeItem("payment");
        localStorage.removeItem("subtotal");

        navigate("/");
    };
    const navigate = useNavigate();
    const generateOrderId = () => {
        return "ORD" + Date.now();
    };
    const orderId = generateOrderId();
    console.log(generateOrderId)
    return (
        <div className='order_details'>
            <div className='order'>
                <img src={right_tick} alt='' height="250px" width="500px" />
            </div>
            <div className='order_info'>
                <h1>Order Placed Successfully!</h1>
                <p>Thankyou for Shopping with us.</p>
            </div>
            <div className='order-id'>
                <p>Order ID</p>
                <p style={{ color: "green" }}>#{orderId}</p>
            </div>
            <div className='deliveryDate'>
                <p >Estimated Delivery</p>
                <p>3 - 5 buisness Days</p>
                <button onClick={handleContinueShopping}><span>🛒</span>CONTINUE SHOPPING</button>
            </div>

        </div >
    )
}
