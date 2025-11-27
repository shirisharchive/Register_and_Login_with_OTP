require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const router = require("./src/routes");


const app = express();
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.DB_URL).then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));


app.use(router)
// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
