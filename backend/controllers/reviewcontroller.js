import Review from "../models/review.js";

// 🔹 Add a new review
export const addReview = async (req, res) => {
  try {
    const { bookId, rating, comment } = req.body;

    // Ensure the user is logged in
    if (!req.user) return res.status(401).json({ message: "Not authorized" });

    const review = await Review.create({
      user: req.user._id,
      book: bookId,
      rating,
      comment,
    });

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🔹 Get all reviews for a specific book
export const getReviews = async (req, res) => {
  try {
    const { id } = req.params; // book ID
    const reviews = await Review.find({ book: id }).populate("user", "name");
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
