const express = require("express");
const authCTRL = require("../controllers/userData.Controller");
const authRouter = express.Router();

authRouter.post("/register", authCTRL.registerUser);
authRouter.post("/activate", authCTRL.activateUser);
authRouter.post("/login", authCTRL.loginUser);
authRouter.post("/forgot-password", authCTRL.forgotPassword);

module.exports = authRouter;