const express = require("express");
const router = express.Router();
const mspService = require("../../DL/Vendor/MSP/msp");
const botService = require("../../DL/Company/chatbot/chatbot");

router.get("/getMSPs", async (req, res) => {
  try {
    const result = await mspService.fetchAllMSP();
    
    if (result.status === 200) {
      res.status(200).json({ message: result.message, msp: result.msp });
    } else {
      res.status(204).json({ message: result.message, msp: result.msp });
    }
  } catch (error) {
    console.error("Error fetching Projects :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting Projects" });
  }
});

router.get("/getMSPByPOView", async (req, res) => {
  try {
    const { poId } = req.query;
    const result = await mspService.fetchMSPByPOView(poId);

    if (result.status === 200) {
      res.status(200).json({ message: result.message, msp: result.msp });
    } else {
      res.status(204).json({ message: result.message, msp: result.msp });
    }
  } catch (error) {
    console.error("Error fetching Projects :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting Projects" });
  }
});

router.get("/getMSPByPOUpdate", async (req, res) => {
  try {
    const { poId } = req.query;
    const result = await mspService.fetchMSPByPOUpdate(poId);

    if (result.status === 200) {
      res.status(200).json({ message: result.message, msp: result.msp });
    } else {
      res.status(204).json({ message: result.message, msp: result.msp });
    }
  } catch (error) {
    console.error("Error fetching Projects :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting Projects" });
  }
});

router.get("/getMSPByVendor", async (req, res) => {
  try {
    const { vendorId } = req.query;
    const result = await mspService.fetchMSPByVendor(vendorId);

    if (result.status === 200) {
      res.status(200).json({ message: result.message, msp: result.msp });
    } else {
      res.status(204).json({ message: result.message, msp: result.msp });
    }
  } catch (error) {
    console.error("Error fetching Projects :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting Projects" });
  }
});

router.post("/addNewMSP", async (req, res) => {
  try {
    const mspArray = req.body;

    if (!Array.isArray(mspArray) || mspArray.length === 0) {
      return res
        .status(400)
        .json({ message: "MSP data must be a non-empty array" });
    }

    const results = [];

    for (const msp of mspArray) {
      const result = await mspService.addMSP(msp);

      // You can collect individual results (for success/failure reporting)
      results.push({
        input: msp,
        status: result?.status,
        message: result?.message,
      });
    }

    // Check if any failed
    const hasFailure = results.some((r) => r.status !== 201);

    res.status(hasFailure ? 207 : 201).json({
      message: hasFailure
        ? "Some MSP records failed to insert"
        : "All MSP records inserted successfully",
      results,
    });
  } catch (error) {
    console.error("Error adding MSPs:", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during adding MSPs" });
  }
});

router.post("/updateMSP", async (req, res) => {
  try {
    const mspArray = req.body;

    if (!Array.isArray(mspArray) || mspArray.length === 0) {
      return res
        .status(400)
        .json({ message: "MSP data must be a non-empty array" });
    }

    const results = [];

    for (const msp of mspArray) {
      const result = await mspService.updateMSP(msp);

      // You can collect individual results (for success/failure reporting)
      results.push({
        input: msp,
        status: result?.status,
        message: result?.message,
      });
    }

    // Check if any failed
    const hasFailure = results.some((r) => r.status !== 201);

    res.status(hasFailure ? 207 : 201).json({
      message: hasFailure
        ? "Some MSP records failed to insert"
        : "All MSP records inserted successfully",
      results,
    });
  } catch (error) {
    console.error("Error adding MSPs:", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during adding MSPs" });
  }
});

router.get("/fetchLogsByMSP", async (req, res) => {
  try {
    const { poId } = req.query;
    const result = await mspService.fetchLogs(poId);

    if (result.status === 200) {
      res.status(200).json({ message: result.message, log: result.logs });
    } else {
      res.status(204).json({ message: result.message, log: result.logs });
    }
  } catch (error) {
    console.error("Error fetching Projects :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting Projects" });
  }
});

router.post("/chat", async (req, res) => {
  try {
    const message  = req.body;
    const result = await botService.getChatbotResponse(message.text);
    return res.json({status : 200 , result});
  } catch (error) {
    console.error("Error adding MSPs:", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during adding MSPs" });
  }
});

module.exports = router;
