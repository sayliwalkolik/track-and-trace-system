const jwt = require("jsonwebtoken");
const axios = require("axios");
const qs = require("qs");
const crypto = require('crypto');
require("dotenv").config();

async function getZoomAccessToken() {
  try {
    const tokenResponse = await axios.post(
      "https://zoom.us/oauth/token",
      qs.stringify({
        grant_type: "account_credentials",
        account_id: process.env.ZOOM_ACCOUNT_ID,
      }),
      {
        auth: {
          username: process.env.ZOOM_CLIENT_ID,
          password: process.env.ZOOM_CLIENT_SECRET,
        },
      }
    );

    return tokenResponse.data.access_token;
  } catch (error) {
    console.log(error.message);
  }
};

function generateSignature(sdkKey, sdkSecret, meetingNumber, role) {
  const timestamp = new Date().getTime() - 30000;
  const msg = Buffer.from(sdkKey + meetingNumber + timestamp + role).toString(
    "base64"
  );
  const hash = crypto
    .createHmac("sha256", sdkSecret)
    .update(msg)
    .digest("base64");
  const signature = Buffer.from(
    `${sdkKey}.${meetingNumber}.${timestamp}.${role}.${hash}`
  ).toString("base64");

  return signature.replace(/=+$/, "");
}

module.exports = {
  getZoomAccessToken,generateSignature
};
