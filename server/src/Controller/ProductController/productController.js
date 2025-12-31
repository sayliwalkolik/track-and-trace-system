const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const productService = require("../../DL/Company/Product/productDL");

router.get("/getProducts", async (req, res) => {
  try {
    const result = await productService.getProducts();

    if (result.status === 200) {
      res
        .status(200)
        .json({ message: result.message, products: result.products });
    } else {
      res
        .status(204)
        .json({ message: result.message, product: result.products });
    }
  } catch (error) {
    console.error("Error fetching Products :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting products" });
  }
});

router.post("/addProducts", async (req, res) => {
  try {
    const newProduct = req.body;
    const result = await productService.addProducts(newProduct);
    if (result?.status === 201) {
      res.status(201).json({ message: result?.message });
    } else {
      res.status(422).json({ message: result?.message });
    }
  } catch (error) {
    console.error("Error fetching Products :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting products" });
  }
});

module.exports = router;
