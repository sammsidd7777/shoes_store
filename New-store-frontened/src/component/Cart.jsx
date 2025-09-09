import React, { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Link } from "react-router-dom";
import { useRazorpay } from "react-razorpay";
import {loadStripe} from '@stripe/stripe-js';

const Cart = () => {
  const { Razorpay } = useRazorpay(); // Destructure Razorpay from the hook
  const [product, setProduct] = useState([]);
  const [totalproduct, setTotalProduct] = useState();
  const [totalPice, setTotalPice] = useState();
  const [ProductQunitity, setProductQunitity] = useState();

  // Fetch cart data
  const cartItem = async () => {
    try {
      const response = await fetch("http://localhost:5000/cart/all", { credentials: "include" });

      if (!response.ok) {
        const errorData = await response.json();
        console.log("Error fetching cart data:", errorData.message || "Unknown error");
      } else {
        console.log("Successfully fetched cart data.");
        const data = await response.json();
        setProduct(data.message.Cartdata);
        setTotalProduct(data.message.totalprodcut);
        setTotalPice(data.message.totalPrice);
        console.log(data.message);
      }
    } catch (error) {
      console.log("Error:", error.message || error);
    }
  };

  // Handle deleting a cart item
  const handalDeleteCartItem = async (item) => {
    let x = item.productId;
    try {
      let response = await fetch("http://localhost:5000/cart/Deletecartitem/" + x, { credentials: "include" });
      if (!response.ok) {
        console.log("Error deleting cart item.");
      }

      const data = await response.json();
      setTimeout(() => {
        cartItem();
      }, 2000);
      console.log(data);
    } catch (error) {
      console.log(error.message);
    }
  };


  // Handle buying now and initiate payment





  const handlebuyKnow = async (id, num) => {

    // console.log(id,count)

    try {
      const Id = id;
      const Num = num


      const response = await fetch(`http://localhost:5000/payment/CreateOrder/${Id}/${Num}`, { credentials: "include" });

      if (!response.ok) {
        throw new Error('Failed to create order');
      }

      let order = await response.json();
      order = order.message;

   

      const options = {
        key: import.meta.env.VITE_RAZ_KEY_ID, // Razorpay key from .env file
        amount: order.amount,
        currency: order.currency,
        name: "samm-mart",
        description: "Payment for order",
        order_id: order.id,
        handler: async (response) => {
          try {
            await fetch("http://localhost:5000/payment/VerifiyPayment", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });
            alert("Payment successful!");
          } catch (error) {
            alert("Payment failed: " + error.message);
          }
        },
      };

      const rzpay = new Razorpay(options);
      rzpay.open();
    } catch (error) {
      console.log(error.message);
    }
  };



  const handlebuyAll = async () => {
    // try {
    //   const stripe = await loadStripe('pk_test_51RLLtSFTLl6LtGsSYdbvYyzcNcR85d9lmeMvTYOmDejQ19pXxQT6hUCYEQA07nG78mxGDCekcxirLZEXJbvle4x600aDJoy9To');
  
    //   const response = await fetch("http://localhost:5000/payment/create-checkout-session", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     credentials: "include"
    //   });
  
    //   const session = await response.json();
  
    //   // Redirect to Stripe Checkout
    //   const result = await stripe.redirectToCheckout({ sessionId: session.id });
  
    //   if (result.error) {
    //     console.error(result.error.message);
    //   }
  
    // } catch (error) {
    //   console.error('Checkout error:', error.message);
    // }
  };
  















  const handleUpdateNumber = async (id, num) => {


    const cartItemId = id;
    const quantity = num;



    try {

      const response = await fetch(`http://localhost:5000/cart/updateQuntity/${cartItemId}/${quantity}`, { credentials: "include" });

      if (!response) {
        throw new Error(error);
      }
      else {
        cartItem()
      }
    } catch (error) {
      console.log("error")
    }
  }






  // UseEffect to load cart data when component mounts
  useEffect(() => {
    cartItem();
  }, []);

  return (
    <div className="Card-page">
      <Header />

      <div>
        <h2 style={{ margin: "6vw 0vw 1vw 2vw", fontSize: "2vw", letterSpacing: "0.2vw" }}>Your Shopping Cart</h2>
        {product.length === 0 ? (
          <p>Your cart is empty!</p>
        ) : (
          <div className="cart-section">
            <div className="card-display">
              {product.map((item) => (
                <div key={item.productId} className="cart-card">
                  <img src={"http://localhost:5000/images/" + item.productImg[0]} alt={item.productTitle} />
                  <div className="cart-product-info">
                    <h3>{item.productTitle}</h3>
                    <p>Price: ${item.productPrice}</p>
                    <p id="quantity"> {item.quantity}</p>
                  </div>
                  <div className="card-cart-icon">
                    <p>
                      <i className="fa-solid fa-trash" onClick={() => handalDeleteCartItem(item)}></i>
                    </p>
                    <p>
                      <i className="fa-solid fa-plus" onClick={() => handleUpdateNumber(item._id, item.quantity + 1)}></i>
                      <i className="fa-solid fa-minus" onClick={() => handleUpdateNumber(item._id, item.quantity - 1)}></i>
                    </p>
                    <p>
                      <i className="fa-regular fa-money-bill-1" onClick={() => handlebuyKnow(item.productId, item.quantity)}></i>
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="summary">
              <div className="summary-heading">
                <h1>Price details</h1>
              </div>

              <div className="summary-detail">
                <h3>Product Quantity:</h3> <h2>{totalproduct}</h2>
                <h3>Discount:</h3> <h2>0</h2>
                <h3>Delivery Charges:</h3> <h2>0</h2>
              </div>
              <div className="billing-amount">
                <h3 onClick={handlebuyAll}>Total Bill Amount:</h3> <h2>{totalPice}</h2>

              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Cart;
