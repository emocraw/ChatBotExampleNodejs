const { fetchProduct } = require("../services/productService");

async function fetchProductController(req, res) {
  const payload = req.body || {};
  const data = await fetchProduct(payload);

  if (!data) {
    return res.status(502).json({
      message: "Unable to fetch product data from external API",
    });
  }

  return res.status(200).json(data);
}

module.exports = {
  fetchProductController,
};
