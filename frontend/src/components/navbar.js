import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { FaHome, FaBook, FaShoppingCart, FaKey, FaRegClipboard } from "react-icons/fa";

const Navbar = () => {
  const { cart } = useContext(CartContext);

  return (
    <nav
      style={{
        backgroundColor: "#2C3E50",
        padding: "12px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "white",
      }}
    >
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link to="/" style={linkStyle}><FaHome /> Home</Link>
        <Link to="/catalog" style={linkStyle}><FaBook /> Books</Link>
        <Link to="/cart" style={linkStyle}><FaShoppingCart /> Cart ({cart.length})</Link>
        <Link to="/login" style={linkStyle}><FaKey /> Login</Link>
        <Link to="/register" style={linkStyle}><FaRegClipboard /> Register</Link>
      </div>
    </nav>
  );
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
  display: "flex",
  alignItems: "center",
  gap: "5px",
};

export default Navbar;
