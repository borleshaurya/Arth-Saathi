const express = require("express");
const multer = require("multer");
const axios = require("axios");
const FormData = require("form-data");

const router = express.Router();

// Store uploaded audio temporarily in memory

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

// ===============================
// SPEECH TO TEXT
// ===============================

router.post("/speech-to-text", upload.single("audio"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Audio file is required",
      });
    }

    if (!process.env.SARVAM_API_KEY) {
      return res.status(500).json({
        success: false,
        message: "Sarvam API key is not configured",
      });
    }

    const formData = new FormData();

    formData.append("file", req.file.buffer, {
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });

    formData.append("model", "saaras:v3");

    formData.append("mode", "transcribe");

    const response = await axios.post(
      "https://api.sarvam.ai/speech-to-text",

      formData,

      {
        headers: {
          ...formData.getHeaders(),

          "api-subscription-key": process.env.SARVAM_API_KEY,
        },
      },
    );

    res.json({
      success: true,

      transcript: response.data.transcript,

      language: response.data.language_code,
    });
  } catch (error) {
    console.error(
      "Speech recognition error:",
      error.response?.data || error.message,
    );

    res.status(error.response?.status || 500).json({
      success: false,

      message:
        error.response?.data?.error?.message || "Speech recognition failed",
    });
  }
});

module.exports = router;
