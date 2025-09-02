import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken";
import userModel from "../Models/userModel.js";
import "dotenv/config"
import transpoter from "../config/nodemailer.js";

const jwt_secret_key = process.env.JWT_SECRET || "Jaideep&Daswani";
const node_env = process.env.NODE_ENV || "development";
const nodemail_email = process.env.NODEMAIL_EMAIL || "digibuzzgroup@gmail.com";

export const register = async (req, res) => {
    const { name, email, username, password } = req.body;

    if (!name || !email || !password || !username) res.send({ success: false, message: "Missing Details" });

    try {

        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.send({ success: false, message: "User Already Exist" })
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new userModel({ name, email, username, password: hashedPassword })
        await newUser.save()

        const jwtToken = jwt.sign({ id: newUser._id }, jwt_secret_key, { expiresIn: "7d" });
        res.cookie("token", jwtToken, {
            httpOnly: true,
            secure: node_env === 'production',
            sameSite: node_env === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        const mailOptions = {
            from: nodemail_email, 
            to: email,
            subject: "Your Epicurio Account is Created!",
            text: `Welcome ${name} to epicurio. Your Account is Created and now you can access the exclusive features`
        }

        await transpoter.sendMail(mailOptions).then(res => console.log(res));

        return res.send({ success: true });


    } catch (error) {
        return res.send({ success: false, message: error.message })
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) 
        return res.json({ success: false, message: "Missing Details" });

    try {
        const user = await userModel.findOne({ email });
        if (!user) return res.json({ success: false, message: "Invalid Email" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.json({ success: false, message: "Invalid Password" });

        const jwtToken = jwt.sign({ id: user._id }, jwt_secret_key, { expiresIn: "7d" });
        res.cookie("token", jwtToken, {
            httpOnly: true,
            secure: node_env === 'production',
            sameSite: node_env === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.json({ success: true });

    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}

export const logout = async (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: node_env === 'production',
            sameSite: node_env === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        return res.send({ success: true, message: "Logged Out" })
    } catch (error) {
        return res.send({ success: false, message: error.message })
    }
}

export const sendVerifyOtp = async (req, res) => {
    try {
        const userId = req.body.id;
        const user = await userModel.findById(userId)

        if (user.isVerified) {
            return res.json({ success: false, message: "User Already Verified" })
        }

        const otp = String(Math.floor(100000 + Math.random() * 900000));
        user.verifyOtp = otp;
        user.verifyOtpExpireTime = Date.now() + 24 * 60 * 60 * 1000;
        await user.save();

        const mailOptions = {
            from: nodemail_email,
            to: user.email,
            subject: "Verify Your Profile at Epicurio",
            text: `Your One-Time-Password is ${otp}`
        }

        await transpoter.sendMail(mailOptions).then(res => console.log(res));

        return res.json({
            success: true,
            message: "OTP generated successfully"
        });

    } catch (error) {
        res.send({ success: false, message: error.message })
    }
}

export const verifyEmail = async (req, res) => {
  const userId = req.body.id;     
  const otp = req.body.otp || req.query.otp; 

  if (!otp) {
    return res.json({ success: false, message: "No OTP entered" });
  }

  try {
    const user = await userModel.findById(userId);

    if (!user) {
      return res.json({ success: false, message: "User not available" });
    }

    if (!user.verifyOtp || user.verifyOtp !== otp) {
      return res.json({ success: false, message: "Invalid OTP" });
    }

    if (user.verifyOtpExpireTime < Date.now()) {
      return res.json({ success: false, message: "OTP expired" });
    }

    user.isVerified = true;
    user.verifyOtp = "";
    user.verifyOtpExpireTime = 0;

    await user.save();

    return res.json({ success: true, message: "User verified successfully" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const isAuthenticated = async (req, res) =>{
    try {
        return res.json({success : true, message : "User Authenticated"})
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
}

export const resetOtp = async (req, res) =>{
    const {email} = req.body;
    if(!email){
        return res.json({success : false , message : "Email is Empty"})
    }

    try {

        const user = await userModel.findOne({email});
        if(!user) {
            return res.json({success : false, message : "User Not Found"})
        }

        const otp = String(Math.floor(100000 + Math.random() * 900000));
        user.resetOtp = otp;
        user.resetOtpExpireTime = Date.now() + 15 * 60 * 1000;
        await user.save();

        const mailOptions = {
            from: nodemail_email,
            to: user.email,
            subject: "Password Reset Request from Epicurio",
            text: `Your OTP for Resetting the Password is ${otp}. Use this OTP to reset the password`
        }

        await transpoter.sendMail(mailOptions).then(res => console.log(res));

        return res.json({
            success: true,
            message: "Reset OTP generated successfully"
        });
        
    } catch (error) {
        return res.json({success : false, message : error.message})
    }
}

export const resetPassword = async (req, res) =>{
    const {email, otp, newPassword} = req.body;
    if(!email || !otp || !newPassword){
        return res.json({success : false, message : "Fields are Invalid"})
    }
    try {
        
        const user = await userModel.findOne({email});
        if(!user){
            return res.json({success : false, message : "User Not Found"});
        }
        if(user.resetOtp === "" || user.resetOtp !== otp){
            return res.json({success : false, message : "Invalid OTP"})
        }

        if(user.resetOtpExpireTime < Date.now()){
            return res.json({success : false, message : "OTP Expired"})
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        user.resetOtp = "";
        user.resetOtpExpireTime = 0;
        await user.save()

        return res.json({success : true, message : "Passoword Reset Successfully"})

 
    } catch (error) {
        return res.json({success : false, message : error.message})
    }
}   
