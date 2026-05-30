import React from 'react'
import "./Checkout.css";
import shipping from "../component/Assets/shipping.jpg";
import payment from "../component/Assets/payement.avif";
import review from "../component/Assets/right.png";
import place_order from "../component/Assets/place-order.jpg";
export default function Checkout() {
    return (
        <div className="checkout-steps">
            <div className="shipping">
                <div className="inside_shipping" ><img src={shipping} alt="Shipping" height="30px" width="30px" /></div>
                Shipping
                <hr/>
            </div>
            <div className="Payment">
                <div className="inside_payment"><img src={payment} alt="Payment" height="30px" width="30px" /></div>
                Payment
            </div>
            <div className="review">
                <div className="inside_review"><img src={review} alt="Review" height="30px" width="30px" /></div>
                Review
            </div>
            <div className="place-order">
                <div className="inside_place-order"><img src={place_order} alt="Place Order" height="30px" width="30px" /></div>
                Place Order
            </div>
        </div>
    )
}
