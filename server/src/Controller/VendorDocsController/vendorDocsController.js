const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const ackService = require("../../DL/Vendor/VendorDocs/vendorDocsDL");

router.post("/addNewVendorDocs", async (req, res) => {
  try {
    const poDocs = req.body;
    const result = await ackService.addNewVendorDocs(poDocs);

    if (result?.status === 201) {
      res.status(201).json({ message: result?.message });
    } else {
      res.status(422).json({ message: result?.message });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to new PO", error: error });
  }
});

router.get("/getVendorDocs", async (req, res) => {
  try {
    const { poId } = req.query;
    const result = await ackService.fetchVendorDocs(poId);

    if (result.status === 200) {
      res.status(200).json({ message: result.message, docs: result.docs });
    } else {
      res.status(204).json({ message: result.message, docs: result.docs });
    }
  } catch (error) {
    console.error("Error fetching Projects :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting Projects" });
  }
});

module.exports = router;
