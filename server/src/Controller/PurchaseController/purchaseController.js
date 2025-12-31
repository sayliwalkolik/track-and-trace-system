const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const poService = require("../../DL/Company/PurchaseOrder/purchaseOrderDL");
const rfqService = require("../../DL/Company/RFQ/prepareRFQ");

router.get("/getPOs", async (req, res) => {
  try {
    const result = await poService.fetchAllPO();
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
    console.error("Error fetching Quotation's :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting Quotation's" });
  }
});

router.get("/getPOByVendor", async (req, res) => {
  try {
    const { vendorId } = req.query;

    const result = await poService.fetchAllPOByVendor(vendorId);
    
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

router.get("/getPOByRFQ", async (req, res) => {
  try {
    const { rfqId } = req.query;

    const result = await poService.fetchPOByRFQ(rfqId);
    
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

router.post("/addNewPO", async (req, res) => {
  try {
    const purchaseOrder = req.body;
    const result = await poService.addNewPO(purchaseOrder);
    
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

router.get("/getPOStatus", async (req, res) => {
  try {
    const { vendorId,role } = req.query;

    const result = await poService.getPOStatus(vendorId,role);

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

router.get("/getPOShipStatus", async (req, res) => {
  try {
    const { vendorId,role } = req.query;

    const result = await poService.getPOShipStatus(vendorId,role);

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

router.get("/getPOInspectionStatus", async (req, res) => {
  try {
    const { vendorId,role } = req.query;

    const result = await poService.getPOInspectionStatus(vendorId,role);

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

module.exports = router;
