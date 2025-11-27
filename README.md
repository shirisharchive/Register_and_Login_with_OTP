# Register_and_Login_with_OTP
1> Make .env file and include


        DB_URL=mongodb://127.0.0.1:27017/YourDBNAME
        EMAIL_USER=YOUR GMAIL ID
        EMAIL_PASS=APP PASSWORD

To have EMAIL_PASS you should enable 2FA.

2> Install all the necessary libraries from npm

3>Mechanism:

userValidates the data through userDataValidation.js------>validate Data is uploaded into Database through DbOperationService.js

Controller is responsible for overall operation handling since functions operate there

models have Schema of database

ROutes have routing

utils have method to generateOTP and sendEmail. Email is sent using Nodemailer

# Noted:dotenv file is required. And use ----> require("dotenv").config();     To import dotenv
