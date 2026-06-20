const store = require("../models/order.model");

const buildOrder = (raw) => {
  const userId = raw.userId ? String(raw.userId).trim() : "";
  if (!userId) {
    throw new Error("userId is required");
  }

  const items = Array.isArray(raw.items) ? raw.items : [];
  if (!items.length) {
    throw new Error("Order must contain at least one item");
  }

  const cleanItems = items.map((it) => {
    const productId = it.productId ? String(it.productId).trim() : "";
    const quantity = Number(it.quantity);
    if (!productId) throw new Error("Each item needs a productId");
    if (!Number.isFinite(quantity) || quantity <= 0)
      throw new Error("Each item needs a positive quantity");
    return { productId, quantity };
  });

  const total = Number(raw.total);

  return {
    userId,
    items: cleanItems,
    total: Number.isFinite(total) && total >= 0 ? total : 0,
    status: raw.status ? String(raw.status).trim() : "pending",
    createdOn: new Date(),
  };
};

const createOrder = (payload) => store.addOrder(buildOrder(payload));

const getAllOrders = () => store.getOrders();

const getOrderById = (id) => store.getOrder(id);

const updateOrder = (id, payload) => store.editOrder(id, payload);

const deleteOrder = (id) => store.dropOrder(id);

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
};
