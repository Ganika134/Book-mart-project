import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [accountNo, setAccountNo] = useState("");
  const [phone, setPhone] = useState("");

  if (!cart || cart.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h3>Your cart is empty 🛒</h3>
      </div>
    );
  }

  const totalAmount = cart.reduce((total, item) => {
    const numericPrice = Number(item.price.replace(/[^0-9]/g, ""));
    return total + numericPrice;
  }, 0);

  const handlePayment = () => {
    if (!paymentMethod) {
      toast.error("⚠️ Please select a payment method!");
      return;
    }

    if (
      (paymentMethod === "Credit Card" || paymentMethod === "Debit Card") &&
      (!accountNo || !phone)
    ) {
      toast.error("⚠️ Please enter account number and phone number!");
      return;
    }

    toast.success(
      `✅ Payment of ₹${totalAmount} successful via ${paymentMethod}! 🎉`,
      { position: "top-center", autoClose: 2500 }
    );
  };

  return (
    <div style={{ padding: "40px", maxWidth: "900px", margin: "0 auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>🛍️ Your Shopping Cart</h2>

      {/* Cart Table */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          boxShadow: "0 0 8px rgba(0,0,0,0.2)",
        }}
      >
        <thead style={{ backgroundColor: "#007bff", color: "white" }}>
          <tr>
            <th style={thStyle}>Book Name</th>
            <th style={thStyle}>Author</th>
            <th style={thStyle}>Price (₹)</th>
            <th style={thStyle}>Remove</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item, index) => (
            <tr key={index}>
              <td style={tdStyle}>{item.title}</td>
              <td style={tdStyle}>{item.author}</td>
              <td style={tdStyle}>{item.price}</td>
              <td style={tdStyle}>
                <button onClick={() => removeFromCart(item.id)} style={removeBtn}>
                  ❌ Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Payment Section */}
      <div style={summaryBox}>
        <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
          💳 Choose Your Payment Method
        </h3>

        <div style={paymentOptions}>
          <label style={radioLabel}>
            <input
              type="radio"
              name="payment"
              value="PhonePe / UPI"
              onChange={(e) => setPaymentMethod(e.target.value)}
            />{" "}
            📱 PhonePe / UPI
          </label>
          <label style={radioLabel}>
            <input
              type="radio"
              name="payment"
              value="Credit Card"
              onChange={(e) => setPaymentMethod(e.target.value)}
            />{" "}
            💳 Credit Card
          </label>
          <label style={radioLabel}>
            <input
              type="radio"
              name="payment"
              value="Debit Card"
              onChange={(e) => setPaymentMethod(e.target.value)}
            />{" "}
            🏦 Debit Card
          </label>
        </div>

        {/* ✅ WORKING QR CODE FOR PHONEPE / UPI */}
        {paymentMethod === "PhonePe / UPI" && (
          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <h4>📷 Scan to Pay with PhonePe / UPI</h4>
            <img
              src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=demo@upi&pn=OnlineBookStore&am=500"
              alt="UPI QR Code"
              style={{
                width: "180px",
                height: "180px",
                marginTop: "10px",
                border: "2px solid #007bff",
                borderRadius: "10px",
              }}
            />
          </div>
        )}

        {/* CARD DETAILS */}
        {(paymentMethod === "Credit Card" || paymentMethod === "Debit Card") && (
          <div style={{ marginTop: "25px", textAlign: "center" }}>
            <label style={inputLabel}>💳 Account Number:</label>
            <input
              type="text"
              placeholder="Enter your account number"
              value={accountNo}
              onChange={(e) => setAccountNo(e.target.value)}
              style={inputBox}
            />
            <br />
            <label style={inputLabel}>📞 Phone Number:</label>
            <input
              type="text"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={inputBox}
            />
          </div>
        )}

        <div style={amountBox}>
          <p><strong>Total Amount:</strong> ₹{totalAmount}</p>
          <p><strong>Amount to be Paid:</strong> ₹{totalAmount}</p>
        </div>

        <button
          style={payButton}
          onClick={handlePayment}
          onMouseOver={(e) => (e.target.style.background = "#218838")}
          onMouseOut={(e) => (e.target.style.background = "#28a745")}
        >
          💸 Proceed to Payment
        </button>
      </div>
    </div>
  );
};

// 🎨 Styles
const thStyle = { padding: "10px", border: "1px solid #ddd" };
const tdStyle = { padding: "10px", border: "1px solid #ddd", textAlign: "center" };
const removeBtn = {
  background: "#dc3545",
  color: "white",
  border: "none",
  borderRadius: "6px",
  padding: "6px 10px",
  cursor: "pointer",
};
const summaryBox = {
  marginTop: "40px",
  background: "linear-gradient(135deg, #e3f2fd, #f8f9fa)",
  padding: "30px",
  borderRadius: "15px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
};
const paymentOptions = {
  display: "flex",
  justifyContent: "space-around",
  marginTop: "15px",
  marginBottom: "20px",
};
const radioLabel = {
  fontSize: "18px",
  fontWeight: "500",
  display: "flex",
  alignItems: "center",
  gap: "6px",
  cursor: "pointer",
};
const inputLabel = {
  display: "block",
  marginTop: "10px",
  fontSize: "16px",
  fontWeight: "500",
};
const inputBox = {
  width: "60%",
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  margin: "8px 0",
  fontSize: "16px",
};
const amountBox = {
  background: "#fff",
  padding: "15px",
  borderRadius: "10px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  textAlign: "center",
  marginTop: "20px",
};
const payButton = {
  background: "#28a745",
  color: "white",
  border: "none",
  borderRadius: "8px",
  padding: "12px 25px",
  cursor: "pointer",
  fontSize: "18px",
  fontWeight: "bold",
  display: "block",
  margin: "0 auto",
  transition: "0.3s",
};

export default Cart;
