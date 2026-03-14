const express = require("express");
const productRoutes = require("./productRoutes");

const router = express.Router();

router.use("/product", productRoutes);

module.exports = router;
