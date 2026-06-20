const { ObjectId } = require("mongodb");
const { getDb } = require("../config/db");

const orders = () => getDb().collection("orders");

const toObjId = (id) => new ObjectId(id);

const addOrder = (doc) => orders().insertOne(doc);

const getOrders = () => orders().find({}).toArray();

const getOrder = (id) => orders().findOne({ _id: toObjId(id) });

const editOrder = (id, changes) =>
  orders().updateOne({ _id: toObjId(id) }, { $set: changes });

const dropOrder = (id) => orders().deleteOne({ _id: toObjId(id) });

module.exports = {
  addOrder,
  getOrders,
  getOrder,
  editOrder,
  dropOrder,
};
