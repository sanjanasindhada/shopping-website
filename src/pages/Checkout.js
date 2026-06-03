import React from 'react'
import "./Checkout.css";
import shipping from "../component/Assets/shipping.jpg";
import payment from "../component/Assets/payement.avif";
import review from "../component/Assets/right.png";
import place_order from "../component/Assets/place-order.jpg";
export default function Checkout({ currentStep }) {

    return (
        <div className="checkout-steps">
            <div className={`step shipping ${currentStep >= 1 ? 'active' : ''}`}>
                <div className={`inside_shipping  ${currentStep > 1 ? 'completed' : ""}`}>
                    {currentStep > 1 ?
                        (<span className="tick">✓</span>)
                        :
                        (<img src={shipping} alt="Shipping" height="30px" width="30px" />)
                        }
                </div>

                Shipping
            </div>
            <div className={`step-line ${currentStep >= 2 ? 'active-line' : ''}`}></div>
            <div className={`step payment ${currentStep >= 2 ? 'active' : ''}`}>
                <div className={`inside_payment ${currentStep > 2 ? 'completed' : ""}`}>
                    {currentStep > 2 ?
                        (<span className="tick">✓</span>)
                        :
                        (<img src={payment} alt="Payment" height="30px" width="30px" />)
                        }
                </div>

                Payment
            </div>
            <div className={`step-line ${currentStep >= 3 ? 'active-line' : ''}`}></div>
            <div className={`step review ${currentStep >= 3 ? 'active' : ''}`}>
                <div className={`inside_review ${currentStep > 3 ? 'completed' : ""}`}>
                    {currentStep > 3 ?
                        (<span className="tick">✓</span>)
                        :
                        (<img src={review} alt="Review" height="30px" width="30px" />)
                        }
                </div>
                Review
            </div>
            <div className={`step-line ${currentStep >= 4 ? 'active-line' : ''}`}></div>
            <div className={`step place-order ${currentStep >= 4 ? 'active' : ''}`}>
                <div className={`inside_place-order${currentStep > 4 ? 'completed' : ""}`}>
                    {currentStep > 4 ?
                        (<span className="tick">✓</span>)
                        :
                        (<img src={place_order} alt="Place Order" height="30px" width="30px" />)
                        }
                </div>
                Place Order
            </div>
        </div >
    )
}
