const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// ===============================
// ROUTES
// ===============================

const translateRoutes = require("./routes/translate");
const voiceRoutes = require("./routes/voice");
const customerCareRoutes = require("./routes/customerCare");
const bachatGatRoutes = require("./routes/bachatGat");
const mentorRoutes = require("./routes/mentor");

// ===============================
// API ROUTES
// ===============================

app.use("/api/translate", translateRoutes);
app.use("/api/voice", voiceRoutes);
app.use("/api/customer-care", customerCareRoutes);
app.use("/api/bachat-gat", bachatGatRoutes);
app.use("/api/mentor", mentorRoutes);

// ===============================
// HEALTH CHECK
// ===============================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "ArthSaathi Backend is running",
    version: "1.0.0",
  });
});

// ===============================
// 404 HANDLER
// ===============================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found",
  });
});

// ===============================
// ERROR HANDLER
// ===============================

app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

// ===============================
// START SERVER
// ===============================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`ArthSaathi backend running on port ${PORT}`);
});
