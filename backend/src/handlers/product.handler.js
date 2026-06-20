const catalog = require("../services/product.service");

const notFound = { error: "No product with that id" };

const addProduct = async (req, res) => {
  try {
    const saved = await catalog.addProduct(req.body);
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const getCatalog = async (req, res) => {
  try {
    const items = await catalog.getCatalog();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getProduct = async (req, res) => {
  try {
    const item = await catalog.getProduct(req.params.id);
    if (!item) {
      return res.status(404).json(notFound);
    }
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const editProduct = async (req, res) => {
  try {
    const result = await catalog.editProduct(req.params.id, req.body);
    if (!result.matchedCount) {
      return res.status(404).json(notFound);
    }
    res.json({ message: "Product updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const dropProduct = async (req, res) => {
  try {
    const result = await catalog.dropProduct(req.params.id);
    if (!result.deletedCount) {
      return res.status(404).json(notFound);
    }
    res.json({ message: "Product removed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  addProduct,
  getCatalog,
  getProduct,
  editProduct,
  dropProduct,
};
