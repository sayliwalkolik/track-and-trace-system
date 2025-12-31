const express = require("express");
const router = express.Router();
const authService = require("../../DL/Auth/authDL");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const secretPassphrase = "c0mPlexP@ssw0rd!";

const secretKey = crypto
  .createHmac("sha256", secretPassphrase)
  .update("unique_salt_for_application")
  .digest("hex");

router.post("/vendor", async (req, res) => {
  try {
    const { email, password } = req.body;
    const authConfig = await authService.loginUser(email, password);
    if (authConfig.status === 200) {
      res.json({ message: "Login Success", authConfig });
    } else if (authConfig.status === 401) {
      res.json({ Message: "Invalid Credentials" });
    }
  } catch (error) {
    console.error("Error Executing Login", error);
    res.status(500).json({ error: "Internal Server Error in auth controller" });
  }
});

router.post("/companyUser", async (req, res) => {
  try {
    const { email, password } = req.body;
    const authConfig = await authService.loginCompanyUser(email, password);
    if (authConfig.status === 200) {
      res.json({ message: "Login Success", authConfig });
    } else if (authConfig.status === 401) {
      res.json({ Message: "Invalid Credentials" });
    }
  } catch (error) {
    console.error("Error Executing Login", error);
    res.status(500).json({ error: "Internal Server Error in auth controller" });
  }
});

router.get("/protected", (req, res) => {
  try {
    const token = req.headers.authorization;
    if (!token) {
      return res
        .status(401)
        .json({ message: "Unauthorized: Token not provided" });
    }

    jwt.verify(token, secretKey, (err, decoded) => {
      if (err) {
        console.error("Error verifying token:", err);
        return res.status(401).json({ message: "Invalid token", err });
      }

      res.json({ message: "Access granted", user: decoded });
    });
  } catch (error) {
    console.error("Error Executing protected : ", error);
    res.status(500).json({ error: "Internal Server Error in auth controller" });
  }
});

module.exports = router;
