const express = require("express");

const router = express.Router();

// ===============================
// FAQ DATABASE
// ===============================

const faqs = [
  {
    id: 1,
    category: "schemes",
    question: "How can I find government schemes?",
    answer:
      "Open the Government Schemes section and enter your occupation and location to find schemes that may be relevant to you.",
  },

  {
    id: 2,
    category: "loan",
    question: "How can I understand a loan?",
    answer:
      "ArthSaathi can help you understand loan amount, interest, repayment period and EMI before you make a financial decision.",
  },

  {
    id: 3,
    category: "savings",
    question: "How can I save money?",
    answer:
      "Start by tracking your income and expenses, setting a monthly savings target and avoiding unnecessary expenses.",
  },

  {
    id: 4,
    category: "bachat",
    question: "What is Bachat Gat?",
    answer:
      "A Bachat Gat is a self-help savings group in which members save regularly and work together toward financial goals.",
  },

  {
    id: 5,
    category: "mentor",
    question: "How can I contact a mentor?",
    answer:
      "Open Mentor Connectivity, select your area of financial help and submit a mentor request.",
  },

  {
    id: 6,
    category: "fraud",
    question: "What should I do if I suspect a financial scam?",
    answer:
      "Do not share passwords, PINs, OTPs or banking credentials. Verify the organization through official channels before taking action.",
  },
];

// ===============================
// GET ALL FAQs
// ===============================

router.get("/faqs", (req, res) => {
  res.json({
    success: true,
    faqs,
  });
});

// ===============================
// SEARCH FAQ
// ===============================

router.get("/search", (req, res) => {
  const query = (req.query.q || "").toLowerCase().trim();

  if (!query) {
    return res.json({
      success: true,
      results: faqs,
    });
  }

  const results = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(query) ||
      faq.answer.toLowerCase().includes(query) ||
      faq.category.toLowerCase().includes(query),
  );

  res.json({
    success: true,
    results,
  });
});

module.exports = router;
