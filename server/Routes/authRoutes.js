import express from "express";
import cors from "cors"
import { login, logout, register, sendVerifyOtp, verifyEmail, isAuthenticated, resetOtp, resetPassword } from "../Controllers/authController.js";
import userAuth from "../Middleware/userAuth.js";
let app = express();
app.use(express.json());
const authRouter = express.Router()

authRouter.post("/register", register)
authRouter.post("/login", login)
authRouter.post("/logout", logout)
authRouter.post("/verifyotp", userAuth, sendVerifyOtp)
authRouter.post("/verify-account", userAuth, verifyEmail)
authRouter.post("/is-auth", userAuth, isAuthenticated)
authRouter.post("/send-reset-otp", resetOtp)
authRouter.post("/reset-password", resetPassword)

export default authRouter; 