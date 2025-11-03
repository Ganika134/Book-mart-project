import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const BookCard = ({ book }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div
      className="book-card"
      style={{
        backgroundImage: `url(${book.coverImage})`,
        backgroundSize: "cover",
        height: "300px",
        borderRadius: "10px",
        overflow: "hidden",
        margin: "15px",
        position: "relative",
        color: "#fff",
        boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(0,0,0,0.6)",
          padding: "15px",
          position: "absolute",
          bottom: 0,
          width: "100%",
        }}
      >
        <h5>{book.title}</h5>
        <p>{book.author}</p>
        <p>₹{book.price}</p>
        <button
          onClick={() => addToCart(book)}
          style={{
            backgroundColor: "#1976d2",
            border: "none",
            padding: "8px 12px",
            color: "white",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          🛒 Add to Cart
        </button>
      </div>
    </div>
  );
};

export default BookCard;
