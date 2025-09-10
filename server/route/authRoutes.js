import express from "express";
import { login, logout, register, sendVerifyOtp, verifyEmail, authStatus, sendResetOtp, resetPassword } from "../controllers/authController.js";
import userAuth from "../middleware/userAuth.js";

// Use a Router instance rather than a full app instance
const authRouter = express.Router();

// Auth routes (all POST for now)
authRouter.post('/register', register);
authRouter.post('/login', login);
authRouter.post('/logout', logout);
authRouter.post('/send-verify-otp', userAuth, sendVerifyOtp);
authRouter.post('/verify-account', userAuth, verifyEmail);
authRouter.post('/is-auth', userAuth, authStatus);
authRouter.post('/send-reset-otp', userAuth, sendResetOtp);
authRouter.post('/reset-password', userAuth, resetPassword);

export default authRouter;