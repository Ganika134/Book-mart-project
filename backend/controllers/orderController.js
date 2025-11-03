import Order from "../models/order.js";

export const createOrder = async (req, res) => {
  const { items, totalAmount } = req.body;
  const order = new Order({ user: req.user._id, items, totalAmount });
  await order.save();
  res.json(order);
};

export const getOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate("items.book");
  res.json(orders);
};
