const orderService = require("../services/order.service");

const notFound = { error: "No order with that id" };

const createOrder = async (req, res) => {
  try {
    const saved = await orderService.createOrder(req.body);
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const items = await orderService.getAllOrders();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getOrderById = async (req, res) => {
  try {
    const item = await orderService.getOrderById(req.params.id);
    if (!item) return res.status(404).json(notFound);
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateOrder = async (req, res) => {
  try {
    const result = await orderService.updateOrder(req.params.id, req.body);
    if (!result.matchedCount) return res.status(404).json(notFound);
    res.json({ message: "Order updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteOrder = async (req, res) => {
  try {
    const result = await orderService.deleteOrder(req.params.id);
    if (!result.deletedCount) return res.status(404).json(notFound);
    res.json({ message: "Order removed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
};
