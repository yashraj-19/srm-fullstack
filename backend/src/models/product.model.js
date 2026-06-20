const { ObjectId } = require("mongodb");
const { getDb } = require("../config/db");

// everything product-related sits in the "products" collection
const catalog = () => getDb().collection("products");

const toObjId = (id) => new ObjectId(id);

const addProduct = (doc) => catalog().insertOne(doc);

const getCatalog = () => catalog().find({}).toArray();

const getProduct = (id) => catalog().findOne({ _id: toObjId(id) });

const editProduct = (id, changes) =>
  catalog().updateOne({ _id: toObjId(id) }, { $set: changes });

const dropProduct = (id) => catalog().deleteOne({ _id: toObjId(id) });

module.exports = {
  addProduct,
  getCatalog,
  getProduct,
  editProduct,
  dropProduct,
};
