const express = require("express");
const router = express.Router();
const shipService = require("../../DL/Vendor/Shipping/shippingDL");

router.get("/getShippings", async (req, res) => {
  try {
    const result = await shipService.fetchAllShipping();
    if (result?.status === 200) {
      res
        .status(200)
        .json({ message: result?.message, shipping: result?.shipping  });
    } else {
      res
        .status(204)
        .json({ message: result?.message, shipping: result?.shipping });
    }
  } catch (error) {
    console.error("Error fetching Quotation's :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting Quotation's" });
  }
});

router.get("/getShippingByVendor", async (req, res) => {
  try {
    const { vendorId } = req.query;

    const result = await shipService.fetchAllShippingByVendor(vendorId);
    
    if (result?.status === 200) {
      res.status(200).json({ message: result?.message, shipping: result.shipping });
    } else {
      res
        .status(204)
        .json({ message: result?.message, shipping: result?.shipping });
    }
  } catch (error) {
    console.error("Error fetching Shipment's :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting Shipment's" });
  }
});

router.get("/getShippingByRFQ", async (req, res) => {
  try {
    const { rfqId } = req.query;

    const result = await shipService.fetchAllShippingByRFQ(rfqId);
    
    if (result?.status === 200) {
      res.status(200).json({ message: result?.message, shipping: result.shipping });
    } else {
      res
        .status(204)
        .json({ message: result?.message, shipping: result?.shipping });
    }
  } catch (error) {
    console.error("Error fetching Shipment's :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting Shipment's" });
  }
});

router.post("/addNewShipping", async (req, res) => {
  try {
    const shipment = req.body;
    const result = await shipService.addNewShipping(shipment);

    if (result?.status === 201) {
      res.status(201).json({ message: result?.message });
    } else {
      res.status(422).json({ message: result?.message });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to new shipment", error: error });
  }
});

module.exports = router;
