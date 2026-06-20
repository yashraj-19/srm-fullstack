const store = require("../models/product.model");

// clean up + sanity-check whatever the client sent before it touches the db
const buildProduct = (raw) => {
  const title = (raw.title || "").trim();
  if (!title) {
    throw new Error("Product title is required");
  }

  const price = Number(raw.price);
  if (!Number.isFinite(price) || price <= 0) {
    throw new Error("Price must be a positive number");
  }

  const stock = Number(raw.stock);

  return {
    title,
    price,
    stock: Number.isFinite(stock) ? stock : 0,
    category: raw.category ? String(raw.category).trim() : "general",
    addedOn: new Date(),
  };
};

const addProduct = (payload) => store.addProduct(buildProduct(payload));

const getCatalog = () => store.getCatalog();

const getProduct = (id) => store.getProduct(id);

const editProduct = (id, payload) => store.editProduct(id, payload);

const dropProduct = (id) => store.dropProduct(id);

module.exports = {
  addProduct,
  getCatalog,
  getProduct,
  editProduct,
  dropProduct,
};
