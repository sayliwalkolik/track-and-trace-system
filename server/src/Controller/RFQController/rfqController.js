const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const rfqService = require("../../DL/Company/RFQ/prepareRFQ");
const upload = require("../../BL/UploadRFQDocs/rfqDocs");

router.get("/getRFQs", async (req, res) => {
  try {
    const result = await rfqService.fetchAllRFQ();
    if (result?.status === 200) {
      res.status(200).json({ message: result?.message, RFQs: result?.RFQs });
    } else {
      res.status(204).json({ message: result?.message, RFQs: result?.RFQs });
    }
  } catch (error) {
    console.error("Error fetching RFQs :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting RFQs" });
  }
});

router.get("/getRFQsByVendor", async (req, res) => {
  try {
    const { vendorId } = req.query;

    const result = await rfqService.fetchAllRFQByVendor(vendorId);

    if (result?.status === 200) {
      res.status(200).json({ message: result?.message, RFQs: result?.RFQs });
    } else {
      res.status(204).json({ message: result?.message, RFQs: result?.RFQs });
    }
  } catch (error) {
    console.error("Error fetching RFQs :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting RFQs" });
  }
});

router.get("/getRFQById", async (req, res) => {
  try {
    const { vendorId,rfqId } = req.query;

    const result = await rfqService.fetchRFQById(vendorId,rfqId);

    if (result?.status === 200) {
      res.status(200).json({ message: result?.message, RFQs: result?.RFQ });
    } else {
      res.status(204).json({ message: result?.message, RFQs: result?.RFQ });
    }
  } catch (error) {
    console.error("Error fetching RFQs :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting RFQs" });
  }
});

router.post(
  "/addNewRFQ",
  async (req, res) => {
    try {
      const RFQ = req.body;
      const result = await rfqService.addNewRFQ(RFQ);
      if (result?.status === 201) {
        res.status(201).json({ message: result?.message });
      } else {
        res.status(422).json({ message: result?.message });
      }
    } catch (error) {
      console.log(error);
      
      res
        .status(500)
        .json({ message: "Failed to new RFQ", error: error });
    }
  }
);

router.get("/getRFQStatus", async (req, res) => {
  try {
    const { vendorId,role } = req.query;

    const result = await rfqService.getRFQStatus(vendorId,role);

    if (result?.status === 200) {
      res.status(200).json({ message: result?.message, RFQs: result?.RFQ });
    } else {
      res.status(204).json({ message: result?.message, RFQs: result?.RFQ });
    }
  } catch (error) {
    console.error("Error fetching RFQs :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting RFQs" });
  }
});

router.get("/getRFQInsights", async (req, res) => {
  try {
    const result = await rfqService.getRFQInsight();

    if (result?.status === 200) {
      res.status(200).json({ message: result?.message, RFQs: result?.RFQs });
    } else {
      res.status(204).json({ message: result?.message, RFQs: result?.RFQs });
    }
  } catch (error) {
    console.error("Error fetching RFQs :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting RFQs" });
  }
});

module.exports = router;
