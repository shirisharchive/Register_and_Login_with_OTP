const userSVC = require("../../services/userDataValidation.services");
const DB_Action = require("../../services/DbOperations.service");
const  sendOTPEmail  = require('../utils/sendOTPEmail')
const generateOtp  = require("../utils/generateOtp"); // Correct destructuring import
const bcrypt = require("bcrypt");

class Authentication {

    // --- Register User ---
    registerUser = async (req, res) => {
        try {
            //  Validate input
            const validatedData = await userSVC.registerUser(req.body);

            //  Generate OTP
            const otp =  generateOtp(6)
            validatedData.otp = otp;
            validatedData.otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
            validatedData.status = "inactive";

            //  Save user in DB
            const user = await DB_Action.createUser(validatedData);

            //  Send OTP email
            await sendOTPEmail(validatedData.email, otp);

            //  Respond
            res.status(201).json({
                msg: "User created successfully. OTP sent to email.",
                userId: user._id
            });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    };

    // --- Activate User ---
    activateUser = async (req, res) => {
        try {
            //  Validate input
            const { email, otp, password, confirmPassword } = await userSVC.activateUser(req.body);

            //  Activate user in DB
            const user = await DB_Action.activateUser(email, otp, password, confirmPassword);

            res.status(200).json({
                msg: "User account activated successfully",
                userId: user._id
            });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    };

    // --- Login User ---
    loginUser = async (req, res) => {
        try {
            //  Validate input
            const { email, password } = await userSVC.loginUser(req.body);

            //Check credentials and login
            const user = await DB_Action.loginUser(email, password);

            res.status(200).json({
                msg: "Login successful",
                userId: user._id
            });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    };

    // --- Forgot Password ---
    forgotPassword = async (req, res) => {
        try {
            const { email } = req.body;

            // Generate new OTP for password reset
            const updatedUser = await DB_Action.forgotPassword(email);

            // send OTP email
            await sendOTPEmail(updatedUser.email, updatedUser.otp);

            res.status(200).json({
                msg: "OTP sent to your email for password reset.",
                userId: updatedUser._id
            });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    };
}

const authCTRL= new Authentication();

module.exports = authCTRL;
