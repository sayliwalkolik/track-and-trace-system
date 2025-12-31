const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const quotationService = require("../../DL/Vendor/Quotation/quotation");
const rfqService = require("../../DL/Company/RFQ/prepareRFQ");

router.get("/getQuotations", async (req, res) => {
  try {
    const result = await quotationService.fetchAllQuotation();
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

router.get("/getQuotationsByVendor", async (req, res) => {
  try {
    const { vendorId } = req.query;

    const result = await quotationService.fetchAllQuotationByVendor(vendorId);
    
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

router.get("/getQuotationsByRFQ", async (req, res) => {
  try {
    const { rfqId } = req.query;

    const result = await quotationService.fetchQuotationByRFQ(rfqId);
    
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

router.post("/addNewQuotation", async (req, res) => {
  try {
    const Quotation = req.body;
    const result = await quotationService.addNewQuotation(Quotation);
    
    if (result?.status === 201) {
      res.status(201).json({ message: result?.message });
    } else {
      res.status(422).json({ message: result?.message });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to new Quotation", error: error });
  }
});

router.get("/getAllCSQs", async (req, res) => {
  try {
    const result = await quotationService.fetchAllCSQ();
    
    if (result?.status === 200) {
      const rfqPromises = result.CSQs?.map(async (quote) => {       
        const rfqRes = await rfqService.fetchRFQById(quote.vendor_id, quote.rfq_id);
        const { materialInfo, ...rfqWithoutMaterialInfo } = rfqRes?.RFQ || {}; // Destructure to exclude materialInfo
        return {
          ...quote,
          ...rfqWithoutMaterialInfo, // Merge the rest of the rfq properties
        };
      });

      const combinedResults = await Promise.all(rfqPromises);
      res.status(200).json({ message: result?.message, CSQs: combinedResults });
    } else {
      res
        .status(204)
        .json({ message: result?.message, CSQs: result?.quotation });
    }
  } catch (error) {
    console.error("Error fetching CSQ's :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting CSQ's" });
  }
});

router.get("/getQuoteStatus", async (req, res) => {
  try {
    const { vendorId,role } = req.query;

    const result = await quotationService.getQuoteStatus(vendorId,role);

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
