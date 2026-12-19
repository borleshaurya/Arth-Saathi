const express = require("express");
const axios = require("axios");

const router = express.Router();

const SARVAM_URL = "https://api.sarvam.ai/translate";

// ===============================
// TRANSLATE TEXT
// ===============================

router.post("/", async (req, res) => {
  try {
    const {
      text,
      sourceLanguage = "auto",
      targetLanguage = "mr-IN",
    } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Text is required",
      });
    }

    if (!process.env.SARVAM_API_KEY) {
      return res.status(500).json({
        success: false,
        message: "Sarvam API key is not configured",
      });
    }

    const response = await axios.post(
      SARVAM_URL,
      {
        input: text,
        source_language_code: sourceLanguage,
        target_language_code: targetLanguage,
      },
      {
        headers: {
          "api-subscription-key": process.env.SARVAM_API_KEY,

          "Content-Type": "application/json",
        },
      },
    );

    res.json({
      success: true,
      originalText: text,
      translatedText: response.data.translated_text,
      sourceLanguage: response.data.source_language_code,
      targetLanguage,
    });
  } catch (error) {
    console.error("Translation error:", error.response?.data || error.message);

    res.status(error.response?.status || 500).json({
      success: false,

      message: error.response?.data?.error?.message || "Translation failed",
    });
  }
});

module.exports = router;
