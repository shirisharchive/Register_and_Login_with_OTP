const User=require("../src/models/user.model")
const generateOtp=require("../src/utils/generateOtp")
const bcrypt=require('bcrypt')

class DB_Operation{

    createUser=async(validatedData)=>{
       const user=await User.create(validatedData)
       return user;
    }

    findUserByEmail=async(email)=>{
        const user=await User.findOne({email})
        return user;
    }


     activateUser = async ( email,otp, password, confirmPassword) => {
        if (password !== confirmPassword) throw new Error("Passwords do not match");

        const user = await User.findOne({ email, status: "inactive", otp });
        if (!user) throw new Error("Invalid OTP or user already active");
        if (user.otpExpires < new Date()) throw new Error("OTP expired");

        const hashedPassword = await bcrypt.hash(password, 10);

        const updatedUser = await User.findOneAndUpdate(
            { email, status: "inactive", otp },
            { $set: { status: "active", password: hashedPassword, otp: null, otpExpires: null } },
            { new: true }
        );

        return updatedUser;
    };

     forgotPassword = async (email) => {
        const user = await User.findOne({ email });
        if (!user) throw new Error("User not found");

        const otp = generateOtp();
        const otpExpires = new Date(Date.now() + 10 * 60 * 1000);

        const updatedUser = await User.findOneAndUpdate(
            { email },
            { $set: { otp, otpExpires } },
            { new: true }
        );

        return updatedUser;
    };

    





    loginUser = async (email, password) => {
        const user = await User.findOne({ email });
        if (!user) throw new Error("User not found");

        const match = await bcrypt.compare(password, user.password);
        if (!match) throw new Error("Incorrect password");

        return user;
    };


}
const DB_Action=new DB_Operation();
module.exports=DB_Action;