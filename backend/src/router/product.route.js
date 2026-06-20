const express = require("express");
const router = express.Router();
const catalog = require("../handlers/product.handler");

router.post("/", catalog.addProduct);
router.get("/", catalog.getCatalog);
router.get("/:id", catalog.getProduct);
router.put("/:id", catalog.editProduct);
router.delete("/:id", catalog.dropProduct);

module.exports = router;
