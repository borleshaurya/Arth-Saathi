const express = require("express");

const router = express.Router();

// ===============================
// MENTORS
// ===============================

const mentors = [
  {
    id: 1,
    name: "Financial Mentor",
    expertise: ["Savings", "Budget Planning", "Financial Literacy"],
    languages: ["Hindi", "Marathi", "English"],
    available: true,
  },

  {
    id: 2,
    name: "Business Mentor",
    expertise: ["Small Business", "Entrepreneurship"],
    languages: ["Hindi", "Marathi"],
    available: true,
  },

  {
    id: 3,
    name: "Loan Guidance Mentor",
    expertise: ["Loans", "EMI", "Credit"],
    languages: ["Hindi", "English"],
    available: true,
  },
];

// ===============================
// REQUESTS
// ===============================

let mentorRequests = [];

// ===============================
// GET MENTORS
// ===============================

router.get("/", (req, res) => {
  res.json({
    success: true,

    mentors,
  });
});

// ===============================
// SEND MENTOR REQUEST
// ===============================

router.post("/request", (req, res) => {
  const {
    name,

    topic,

    language,

    question,
  } = req.body;

  if (!name || !topic || !question) {
    return res.status(400).json({
      success: false,

      message: "Name, topic and question are required",
    });
  }

  const request = {
    id: mentorRequests.length + 1,

    name,

    topic,

    language: language || "English",

    question,

    status: "Pending",

    createdAt: new Date().toISOString(),
  };

  mentorRequests.push(request);

  res.json({
    success: true,

    message: "Mentor request submitted successfully",

    request,
  });
});

// ===============================
// GET REQUESTS
// ===============================

router.get("/requests", (req, res) => {
  res.json({
    success: true,

    requests: mentorRequests,
  });
});

module.exports = router;
