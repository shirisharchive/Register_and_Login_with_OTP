const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    otp: { type: String },
    otpExpires: { type: Date },
    status: { type: String, enum: ["inactive", "active"], default: "inactive" },
});

module.exports = mongoose.model("User", userSchema);
