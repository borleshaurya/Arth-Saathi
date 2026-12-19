const express = require("express");

const router = express.Router();

// ===============================
// TEMPORARY DATA
// ===============================

let group = {
  id: "BG001",

  name: "Pragati Bachat Gat",

  monthlySavingTarget: 10000,

  totalSavings: 6000,

  goal: {
    name: "Emergency Fund",
    target: 20000,
    current: 6000,
  },

  members: [
    {
      id: 1,
      name: "Member 1",
      monthlySaving: 500,
    },

    {
      id: 2,
      name: "Member 2",
      monthlySaving: 500,
    },

    {
      id: 3,
      name: "Member 3",
      monthlySaving: 500,
    },
  ],

  transactions: [],
};

// ===============================
// GET GROUP
// ===============================

router.get("/", (req, res) => {
  res.json({
    success: true,
    group,
  });
});

// ===============================
// ADD MEMBER
// ===============================

router.post("/members", (req, res) => {
  const { name, monthlySaving = 500 } = req.body;

  if (!name) {
    return res.status(400).json({
      success: false,
      message: "Member name is required",
    });
  }

  const member = {
    id: group.members.length + 1,

    name,

    monthlySaving: Number(monthlySaving),
  };

  group.members.push(member);

  res.json({
    success: true,
    message: "Member added successfully",
    member,
  });
});

// ===============================
// ADD SAVING
// ===============================

router.post("/saving", (req, res) => {
  const { memberId, amount } = req.body;

  if (!amount || Number(amount) <= 0) {
    return res.status(400).json({
      success: false,
      message: "Valid amount is required",
    });
  }

  const savingAmount = Number(amount);

  group.totalSavings += savingAmount;

  group.goal.current += savingAmount;

  group.transactions.push({
    id: group.transactions.length + 1,

    memberId,

    amount: savingAmount,

    type: "saving",

    date: new Date().toISOString(),
  });

  res.json({
    success: true,

    message: "Saving added successfully",

    totalSavings: group.totalSavings,
  });
});

// ===============================
// TRANSACTIONS
// ===============================

router.get("/transactions", (req, res) => {
  res.json({
    success: true,

    transactions: group.transactions,
  });
});

module.exports = router;
