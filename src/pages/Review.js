import React from 'react'
import Checkout from './Checkout'
import "./review.css";
import all_product from '../component/Assets/all_product';
import { useNavigate } from 'react-router-dom';
import amount from "../component/Assets/amount.png";
export default function Review() {
  const navigate = useNavigate();
  const shipping = JSON.parse(localStorage.getItem("shipping"));
  const payment = JSON.parse(localStorage.getItem("payment"));
  const subtotal = JSON.parse(localStorage.getItem("subtotal"));
  const product = JSON.parse(localStorage.getItem("cartItem"));
  console.log(product);
  console.log(payment);
  console.log(shipping)
  console.log("subtotal : ", subtotal);
  return (
    <><Checkout currentStep={3} />
      <div className='review-container'>
        <div className='add'>
          <p className='add_head'>Shipping Address</p>
          <p >{shipping?.name}</p>
          <p >{shipping?.phone}</p>
          <p >{shipping?.address}</p>
          <p >{shipping?.city}<span>, </span> {shipping?.state}<span> - </span>{shipping?.pincode}</p>
          <p >{shipping?.country}</p>
          <button className='edit-btn' onClick={() => {
            navigate("/shipping")
          }}>Edit</button>
        </div>
        <div className='payment-method'>
          <p className='payment-head'>Payment Method</p>
          <img />
          <p style={{ fontSize: "15px", fontWeight: "600" }} className='payment-value'><img src={amount} alt='' />  {payment}</p>
          <button className='edit-btn' onClick={() => {
            navigate("/Payment")
          }}>Edit</button>
        </div>
        <div className='order_summary'>
          <p className='order-head'>Order Summary</p>
          <div className="subtotal">
            <p>Subtotal</p>
            <span>${subtotal}</span>
          </div>
          <div className="shipping_fee">
            <p>Shipping Fee</p>
            <p>{subtotal > 100 ? "Free" : "$5.99"}</p>
          </div>
          <div className="platform_fee">
            <p>Platform Fee</p>
            <span>$2.99</span>
          </div>
          <div className="total">
            <p>Total</p>
            <span>${(parseFloat(subtotal) + (subtotal > 100 ? 0 : 5.99) + 2.99).toFixed(2)}</span>
          </div>
        </div>
      </div>
      <div className="order_item">
        <p className='orders'><h4>Order Items</h4></p>
        <div className="order_items_list">
          {
            Object.entries(product).map(([cartId, item]) => {
              const productId = Number(cartId.split("_")[0]);
              const productData = all_product.find((p) => p.id === productId);
              if (!productData) return null;
              return (
                <>
                  <div className="order_item_card" key={cartId}>
                    <img src={productData.image} alt={productData.name} alt="" width="100" />
                    <div className="item_details">
                      <p className='item_name'>{productData.name}</p>
                      <div className="item_quantity">
                        <p>Size: {item.size}</p>
                        <p>Quantity: {item.quantity}</p>
                        <div className="item_price">
                          <p> ${productData.new_price}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )
            })
          }
        </div>
        <button className="back-btn" onClick={() => navigate("/Review")}>
          ← BACK TO REVIEW
        </button>
        <button style={{marginLeft:"148px"}} className='review-btn' onClick={() => {
          navigate("/Order")
        }}>
         PLACE ORDER
        </button>
      </div>
    </>
  )
}
