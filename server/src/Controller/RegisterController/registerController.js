const express = require("express");
const router = express.Router();
const regService = require("../../DL/Register/registerDL");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const upload = require("../../DL/Register/upload");

router.post("/vendor", async (req, res) => {
  upload(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ message: err });
    }
    try {
      const vendor = req.body;
      if (req.file) {
        console.log(req.file.path, "path");
        vendor.additionalInfo = req.file.path;
      }

      try {
        const result = await regService.registerVendor(vendor);
        if (result.status === 201) {
          res.status(201).json({ message: "New Vendor Registered" });
        } else {
          res.status(409).json({ message: "Failed To Register New Vendor" });
        }
      } catch (error) {
        console.error("Error during vendor registration:", error);
        res
          .status(500)
          .json({ message: "Internal Server Error during registration" });
      }
    } catch (error) {
      console.error("Error Registering New Vendor:", error);
      res
        .status(500)
        .json({ error: "Internal Server Error in register controller" });
    }
  });
});

router.post("/companyUser", async (req, res) => {
  try {
    const user = req.body;
    const result = await regService.registerCompanyUser(user);
    if (result.status === 201) {
      res.status(201).json({ message: "New Companay User Registered" });
    } else {
      res.status(409).json({ message: "Failed To Register New Company User" });
    }
  } catch (error) {
    console.error("Error during company user registration:", error);
    res
      .status(500)
      .json({ message: "Internal Server Error in register controller" });
  }
});

module.exports = router;
