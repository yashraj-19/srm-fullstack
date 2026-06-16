const express = require("express");
const userRouter = require("./router/user.route");
const productRouter = require("./router/product.route");

const app = express();
app.use(express.json());
app.use("/users", userRouter);
app.use("/products", productRouter);

module.exports = app;
