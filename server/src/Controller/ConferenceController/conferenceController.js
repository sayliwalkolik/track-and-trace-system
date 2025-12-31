const express = require("express");
const router = express.Router();
const conferenceService = require("../../DL/Company/Conference/conference");
const axios = require("axios");

router.post("/create-meeting", async (req, res) => {
  try {
    const token = await conferenceService.getZoomAccessToken();

    const { user_email, topic, start_time, duration } = req.body;

    const zoomUser = user_email && user_email.trim() ? user_email.trim() : "me";

    const userId = "me";

    const meetingConfig = {
      topic: req.body.topic || "Test Meeting",
      type: 2,
      start_time: req.body.start_time || "2025-08-13T15:00:00Z",
      duration: req.body.duration || 30,
      timezone: "Asia/Kolkata",
      settings: {
        host_video: true,
        participant_video: true,
        join_before_host: false,
      },
    };

    const response = await axios.post(
      `https://api.zoom.us/v2/users/${userId}/meetings`,
      meetingConfig,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json(response.data);
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: err.message });
  }
});

router.get("/list-meetings", async (req, res) => {
  try {
    const token = await conferenceService.getZoomAccessToken();

    const zoomResponse = await fetch("https://api.zoom.us/v2/users/me/meetings", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await zoomResponse.json(); // ✅ Await the JSON parsing

    if (zoomResponse.status === 200) {
      return res.status(200).json(data); // ✅ Send actual parsed JSON
    } else {
      return res.status(204).json(data);
    }
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: error.message });
  }
});


module.exports = router;
