const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const vendorInfoService = require("../../DL/Vendor/VendorAccept/vendorAccept");

// const secretPassphrase = "c0mPlexP@ssw0rd!";

// const secretKey = crypto
//   .createHmac("sha256", secretPassphrase)
//   .update("unique_salt_for_application")
//   .digest("hex");

router.get("/getVendorsInfo", async (req, res) => {
  try {
    const result = await vendorInfoService.getVendorInfo();

    if (result.status === 200) {
      res.status(200).json({ message: result.message, vendor: result.vendor });
    } else {
      res.status(404).json({ message: result.message, vendor: result.vendor });
    }
    // });
  } catch (error) {
    console.error("Error fetching vendorinfo :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting vendorInfo" });
  }
});

router.get("/getNewlyRegisteredVendors", async (req, res) => {
  try {
    const result = await vendorInfoService.getNewlyRegisteredVendors();

    if (result.status === 200) {
      res.status(200).json({ message: result.message, vendor: result.vendor });
    } else {
      res.status(404).json({ message: result.message, vendor: result.vendor });
    }
    // });
  } catch (error) {
    console.error("Error fetching vendorinfo :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting new vendors" });
  }
});

router.get("/getActiveVendors", async (req, res) => {
  try {
    const result = await vendorInfoService.getActiveVendors();

    if (result.status === 200) {
      res.status(200).json({ message: result.message, vendor: result.vendor });
    } else {
      res.status(404).json({ message: result.message, vendor: result.vendor });
    }
    // });
  } catch (error) {
    console.error("Error fetching vendorinfo :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting active vendors" });
  }
});

router.get("/getRejectedVendors", async (req, res) => {
  try {
    const result = await vendorInfoService.getRejectedVendors();

    if (result.status === 200) {
      res.status(200).json({ message: result.message, vendor: result.vendor });
    } else {
      res.status(404).json({ message: result.message, vendor: result.vendor });
    }
    // });
  } catch (error) {
    console.error("Error fetching vendorinfo :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during getting vendorInfo" });
  }
});

router.put("/acceptVendor", async (req, res) => {
  try {
    const vendorId = req.body;
    const result = await vendorInfoService.acceptVendor(vendorId.vendorId);
    if (result.status === 200) {
      res.status(200).json({ message: result.message });
    } else if (result.status === 404) {
      res.status(404).json({ message: result.message });
    } else {
      res.status(500).json({ message: result.message });
    }
  } catch (error) {
    console.error("Error fetching vendorinfo :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during activating vendor" });
  }
});

router.put("/rejectVendor", async (req, res) => {
  try {
    const vendorId = req.body;
    const result = await vendorInfoService.rejectVendor(vendorId.vendorId);
    if (result.status === 200) {
      res.status(200).json({ message: result.message });
    } else if (result.status === 404) {
      res.status(404).json({ message: result.message });
    } else {
      res.status(500).json({ message: result.message });
    }
  } catch (error) {
    console.error("Error fetching vendorinfo :", error);
    res
      .status(500)
      .json({ message: "Internal Server Error during deactivating vendor" });
  }
});

module.exports = router;
