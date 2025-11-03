import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { FaHome, FaBook, FaShoppingCart, FaKey, FaRegClipboard } from "react-icons/fa";
import { GiBookshelf } from "react-icons/gi";

const Header = () => {
  const { cart } = useContext(CartContext);

  return (
    <header
      style={{
        backgroundColor: "#2C3E50",
        color: "white",
        padding: "15px 25px",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Title */}
      <h1
        style={{
          color: "#F1C40F",
          fontSize: "28px",
          marginBottom: "10px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <GiBookshelf /> Online Bookstore
      </h1>

      {/* Navigation */}
      <nav
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "30px",
        }}
      >
        <Link to="/" style={linkStyle}><FaHome /> Home</Link>
        <Link to="/catalog" style={linkStyle}><FaBook /> Books</Link>
        <Link to="/cart" style={linkStyle}><FaShoppingCart /> Cart ({cart.length})</Link>
        <Link to="/login" style={linkStyle}><FaKey /> Login</Link>
        <Link to="/register" style={linkStyle}><FaRegClipboard /> Register</Link>
      </nav>
    </header>
  );
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
  display: "flex",
  alignItems: "center",
  gap: "6px",
  fontSize: "17px",
};

export default Header;
