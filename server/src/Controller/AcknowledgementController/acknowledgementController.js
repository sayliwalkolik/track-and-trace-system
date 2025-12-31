const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const ackService = require("../../DL/Vendor/POAcknowledgement/poAcknowledge");
const rfqService = require("../../DL/Company/RFQ/prepareRFQ");

router.get("/getAcknowledgements", async (req, res) => {
  try {
    const result = await ackService.fetchAllAcknowledgement();
    if (result?.status === 200) {
      const rfqPromises = result.quotation?.map(async (quote) => {       
        const rfqRes = await rfqService.fetchRFQById(quote.vendor_id, quote.rfq_id);
        const { materialInfo, ...rfqWithoutMaterialInfo } = rfqRes?.RFQ || {}; // Destructure to exclude materialInfo
        console.log(rfqRes,'rfq');
        return {
          ...quote,
          ...rfqWithoutMaterialInfo, // Merge the rest of the rfq properties
        };
      });

      const combinedResults = await Promise.all(rfqPromises);
      res.status(200).json({ message: result?.message, Quotations: combinedResults });
    } else {
      res
        .status(204)
        .json({ message: result?.message, Quotations: result?.quotation });
    }
  } catch (error) {
    console.error("Error fetching Acknowledgement's :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting Acknowledgement's" });
  }
});

router.get("/getAcknowledgementByVendor", async (req, res) => {
  try {
    const { vendorId } = req.query;

    const result = await ackService.fetchAllAcknowledgementByVendor(vendorId);
    
    if (result?.status === 200) {
      const rfqPromises = result.quotation?.map(async (quote) => {       
        const rfqRes = await rfqService.fetchRFQById(quote.vendor_id, quote.rfq_id);
        const { materialInfo, ...rfqWithoutMaterialInfo } = rfqRes?.RFQ || {}; // Destructure to exclude materialInfo
        return {
          ...quote,
          ...rfqWithoutMaterialInfo, // Merge the rest of the rfq properties
        };
      });

      const combinedResults = await Promise.all(rfqPromises);
      res.status(200).json({ message: result?.message, Quotations: combinedResults });
    } else {
      res
        .status(204)
        .json({ message: result?.message, Quotations: result?.quotation });
    }
  } catch (error) {
    console.error("Error fetching Acknowledgement's :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting Acknowledgement's" });
  }
});

router.get("/getAcknowledgementByRFQ", async (req, res) => {
  try {
    const { rfqId } = req.query;

    const result = await ackService.fetchAcknowledgementByRFQ(rfqId);
    
    if (result?.status === 200) {
      const rfqPromises = result.quotation?.map(async (quote) => {       
        const rfqRes = await rfqService.fetchRFQById(quote.vendor_id, quote.rfq_id);
        const { materialInfo, ...rfqWithoutMaterialInfo } = rfqRes?.RFQ || {}; // Destructure to exclude materialInfo
        return {
          ...quote,
          ...rfqWithoutMaterialInfo, // Merge the rest of the rfq properties
        };
      });

      const combinedResults = await Promise.all(rfqPromises);
      res.status(200).json({ message: result?.message, Quotations: combinedResults });
    } else {
      res
        .status(204)
        .json({ message: result?.message, Quotations: result?.quotation });
    }
  } catch (error) {
    console.error("Error fetching Quotation's :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting Quotation's" });
  }
});

router.post("/addNewAcknowledgement", async (req, res) => {
  try {
    const purchaseOrder = req.body;
    const result = await ackService.addNewAcknowledgement(purchaseOrder);
    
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

module.exports = router;
