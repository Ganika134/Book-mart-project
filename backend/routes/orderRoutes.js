import express from "express";
import Order from "../models/order.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { user, items, totalAmount } = req.body;
  const order = new Order({ user, items, totalAmount });
  await order.save();
  res.json(order);
});

export default router;
