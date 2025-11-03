import express from "express";
import { addReview, getReviews } from "../controllers/reviewcontroller.js";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();
router.post("/", protect, addReview);
router.get("/:id", getReviews);
export default router;
