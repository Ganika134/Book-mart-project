const Cart = require("../models/cart");

// Get user's cart
exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate("books.book");
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

// Add item to cart
exports.addToCart = async (req, res) => {
  try {
    const { bookId, quantity } = req.body;
    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = new Cart({ user: req.user.id, books: [{ book: bookId, quantity }] });
    } else {
      const bookIndex = cart.books.findIndex((b) => b.book.toString() === bookId);
      if (bookIndex > -1) {
        cart.books[bookIndex].quantity += quantity;
      } else {
        cart.books.push({ book: bookId, quantity });
      }
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

// Remove item from cart
exports.removeFromCart = async (req, res) => {
  try {
    const { bookId } = req.params;
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.books = cart.books.filter((b) => b.book.toString() !== bookId);
    await cart.save();

    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};
