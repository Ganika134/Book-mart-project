import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart } = useContext(CartContext);

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>🛒 Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {cart.map((book, index) => (
            <li
              key={index}
              style={{
                background: "#f8f9fa",
                margin: "10px auto",
                width: "60%",
                padding: "10px",
                borderRadius: "10px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              }}
            >
              <strong>{book.title}</strong> — {book.author} ({book.price})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Cart;
