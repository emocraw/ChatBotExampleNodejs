const express = require("express");
const { fetchProductController } = require("../controllers/productController");

const router = express.Router();

router.post("/fetch", fetchProductController);

module.exports = router;
