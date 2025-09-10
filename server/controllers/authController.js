import transporter from "../config/nodeMailer.js";
import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// Register
export const register = async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ success: false, message: "Missing details" });
    }
    try {
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ success: false, message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await userModel.create({ name, email, password: hashedPassword });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '7d' });
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });


        const mailOption = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: "Welcome to Mernauth 🎉 — Your account is ready",
            text: `Hi ${user.name},

            Welcome to Mernauth! We’re so excited to have you join us.
            Your account has been successfully created, and you’re now part of our community.

            Take a moment to explore, and get ready to enjoy everything we’ve built for you.
            If you ever need help, we’re just an email away.

            Thanks for choosing us,
            The Mernauth Team`,
            html: `
            <!doctype html>
            <html>
            <head>
                <meta charset="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
                <title>Welcome to Mernauth</title>
            </head>
            <body style="margin:0;padding:0;background-color:#f4f6fb;font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; -webkit-font-smoothing:antialiased; -moz-osx-font-smoothing:grayscale;">
                <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
                <tr>
                    <td align="center" style="padding:30px 16px;">
                    <table width="600" cellpadding="0" cellspacing="0" role="presentation" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 30px rgba(20,30,70,0.06);">
                        <!-- Header / Hero -->
                        <tr>
                        <td style="background: linear-gradient(120deg,#6c5ce7 0%, #00b894 100%);padding:28px 28px 22px;color:#fff;text-align:center;">
                            <h1 style="margin:0;font-size:22px;line-height:1.1;font-weight:700;">Welcome to Mernauth, ${user.name} 🎉</h1>
                            <p style="margin:8px 0 0;font-size:14px;opacity:0.95;">We’re thrilled you’re here — your new account is ready to explore.</p>
                        </td>
                        </tr>

                        <!-- Body -->
                        <tr>
                        <td style="padding:26px 28px 16px;color:#0f172a;">
                            <p style="margin:0 0 12px;font-size:15px;line-height:1.6;">
                            Hi <strong style="color:#111827;">${user.name}</strong>,
                            </p>

                            <p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#374151;">
                            Welcome to <strong>Mernauth</strong> — your new little corner of the internet where things just work. Your account has been created successfully and you now have access to everything we’ve built with care.
                            </p>

                            <ul style="margin:0 0 18px 18px;padding:0 0 0 6px;color:#374151;font-size:15px;line-height:1.6;">
                            <li>Personalized dashboard to manage your settings</li>
                            <li>Secure authentication and quick account recovery</li>
                            <li>Helpful guides and 24/7 support if you get stuck</li>
                            </ul>

                            <p style="margin:0 0 12px;font-size:14px;color:#6b7280;line-height:1.6;">
                            If you ever need help, reply to this email or visit our Help Center. We're just an email away and happy to help.
                            </p>

                            <p style="margin:0;font-size:14px;color:#6b7280;">Thanks for choosing us,<br><strong>The Mernauth Team</strong></p>
                        </td>
                        </tr>

                        <!-- Footer -->
                        <tr>
                        <td style="background:#fbfdff;padding:18px 28px 28px;color:#9ca3af;font-size:13px;text-align:center;">
                            <p style="margin:6px 0 8px;">Need help? Contact us at <a href="mailto:support@mernauth.example.com" style="color:#6c5ce7;text-decoration:none;">support@mernauth.example.com</a></p>
                            <p style="margin:6px 0 0;color:#b0b7c3;">© ${new Date().getFullYear()} Mernauth. All rights reserved.</p>
                        </td>
                        </tr>
                    </table>

                    <!-- Small note for clients that prefer plain text -->
                    <table width="600" cellpadding="0" cellspacing="0" role="presentation" style="max-width:600px;margin-top:14px;">
                        <tr>
                        <td style="text-align:center;font-size:12px;color:#9aa4ba;">
                            If you didn't create an account with this email, you can safely ignore this message.
                        </td>
                        </tr>
                    </table>
                    </td>
                </tr>
                </table>
            </body>
            </html>
            `
        };


        try {
            if (process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SENDER_EMAIL) {
                await transporter.sendMail(mailOption);
                console.log('Welcome email sent successfully');
            } else {
                console.log('Welcome email skipped - SMTP credentials not configured');
            }
        } catch (emailError) {
            console.warn('Welcome email failed to send:', emailError.message);
        }

        return res.status(201).json({ success: true, message: 'User registered successfully' });

    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Login
export const login = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password are required' });
    }
    try {
        const user = await userModel.findOne({ email });
        if (!user) return res.status(404).json({ success: false, message: 'Email not found' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ success: false, message: 'Incorrect password' });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '7d' });
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.json({ success: true, message: 'Logged in successfully' });

    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Logout
export const logout = (req, res) => {
    try {
        res.cookie('token', '', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            expires: new Date(0)
        });
        return res.json({ success: true, message: 'Logged out' });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Send verification otp to user's email
export const sendVerifyOtp = async (req, res) => {
    try {
        const userId = req.userId;
        const user = await userModel.findById(userId);

        if (user.isAccountVerified) {
            return res.json({ success: true, message: "Account Already Verified" });
        }

        const otp = Math.floor(100000 + Math.random() * 900000);

        user.verifyOtp = otp;
        user.verifOtpExpireAt = Date.now() + 2 * 60 * 60 * 1000;

        await user.save();

        const expiryDate = new Date(user.verifOtpExpireAt);
        const expiryString = expiryDate.toLocaleString("en-IN", {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
        });

        const mailOption = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: "Mernauth OTP Verification",
            // Plain-text version intentionally does NOT include the OTP
            text: `Hi ${user.name},

            We've sent an OTP to you in this email. It will expire in 2 hours (${expiryString}).
            If you did not request this, you can ignore this email.

            Thanks,
            Mernauth Team`,
            // HTML contains the OTP (large, Gmail-friendly inline CSS)
            html: `
            <!doctype html>
            <html>
            <head>
                <meta charset="utf-8" />
                <meta name="viewport" content="width=device-width,initial-scale=1" />
            </head>
            <body style="margin:0;padding:0;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 0;">
                <tr>
                    <td align="center">
                    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;">
                        <tr>
                        <td style="padding:28px;text-align:center;">
                            <h1 style="margin:0;font-size:24px;color:#111827;">Hi ${user.name},</h1>
                            <p style="margin:12px 0 24px;font-size:15px;color:#374151;">
                            Use the OTP below to verify your Mernauth account. It is valid for <strong>2 hours</strong>.
                            </p>

                            <!-- Big OTP block -->
                            <div style="display:inline-block;background:linear-gradient(90deg,#eef2ff,#f0f9ff);padding:18px 28px;border-radius:8px;box-shadow:0 6px 18px rgba(15,23,42,0.06);">
                            <p style="margin:0;font-size:36px;letter-spacing:6px;font-weight:700;color:#0f172a;">
                                ${otp}
                            </p>
                            </div>

                            <p style="margin:20px 0 6px;font-size:14px;color:#6b7280;">
                            Exact expiry time:
                            </p>
                            <p style="margin:0;font-size:15px;color:#374151;font-weight:600;">
                            ${expiryString}
                            </p>

                            <hr style="border:none;border-top:1px solid #e6edf3;margin:26px 0;" />

                            <p style="margin:0;font-size:13px;color:#9ca3af;">
                            If you didn't request this, just ignore the message or contact support.
                            </p>

                            <p style="margin-top:18px;font-size:13px;color:#9ca3af;">— Mernauth Team</p>
                        </td>
                        </tr>
                    </table>
                    </td>
                </tr>
                </table>
            </body>
            </html>
            `,
        };

        try {
            if (process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SENDER_EMAIL) {
                await transporter.sendMail(mailOption);
                console.log("Verification OTP sent sucessfully!!")
            } else {
                console.log("Verification OTP email skipped - SMTP credentials not configured")
            }
        } catch (emailError) {
            console.warn('Verification OTP email failed to send:', emailError.message);
        }

        return res.json({ success: true, message: "OTP sent successfully" });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

//Function to verify email with otp sent
export const verifyEmail = async (req, res) => {
    const userId = req.userId;
    const { otp } = req.body;
    if (!otp) {
        return res.status(400).json({ success: false, message: "OTP missing" });
    }


    try {
        const user = await userModel.findById(userId);

        if (!user) {
            return res
                .status(409)
                .json({ success: false, message: "User Not Found" });
        }

        if (!user.verifyOtp || String(user.verifyOtp) !== String(otp)) {
            return res.status(409).json({ success: false, message: "Invalid OTP" });
        }

        if (user.verifOtpExpireAt < Date.now()) {
            return res
                .status(409)
                .json({
                    success: false,
                    message: "OTP expired. Please request a new one.",
                });
        }

        user.isAccountVerified = true;
        user.verifyOtp = "";
        user.verifOtpExpireAt = 0;

        await user.save();

        return res.json({ success: true, message: "Account Verified" });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Auth status endpoint (use with userAuth middleware)
export const authStatus = async (req, res) => {
    try {
        const userId = req.userId;

        if (!userId) {
            return res.status(401).json({ success: false, authenticated: false, message: "Not authenticated" });
        }

        const user = await userModel.findById(userId).select('-password -verifyOtp -resetOtp -resetOtpExptresAt -verifOtpExpireAt');

        if (!user) {
            return res.status(404).json({ success: false, authenticated: false, message: "User not found" });
        }

        return res.json({
            success: true,
            authenticated: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                isAccountVerified: user.isAccountVerified
            }
        });

    } catch (error) {
        return res.status(500).json({ success: false, authenticated: false, message: error.message });
    }
};

// Send password reset OTP (public)
export const sendResetOtp = async (req, res) => {
    const { email } = req.body;
    if (!email) {
        return res.status(400).json({ success: false, message: "Email is required" });
    }

    try {
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        const otp = Math.floor(100000 + Math.random() * 900000);
        user.resetOtp = otp;
        user.resetOtpExptresAt = Date.now() + 2 * 60 * 60 * 1000; // 2 hours
        await user.save();

        const expiryString = new Date(user.resetOtpExptresAt).toLocaleString("en-IN", {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
        });

        const mailOption = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: "Mernauth Password Reset OTP",
            text: `Hi ${user.name},\n\nIf you did not request this, ignore this email.\n\n— Mernauth Team`,
            html: `
            <!doctype html>
            <html>
            <head>
                <meta charset="utf-8" />
                <meta name="viewport" content="width=device-width,initial-scale=1" />
            </head>
            <body style="margin:0;padding:0;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 0;">
                <tr>
                    <td align="center">
                    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;">
                        <tr>
                        <td style="padding:28px;text-align:center;">
                            <h1 style="margin:0;font-size:24px;color:#111827;">Hi ${user.name},</h1>
                            <p style="margin:12px 0 24px;font-size:15px;color:#374151;">
                            You requested to reset your password. Use the OTP below to proceed. 
                            It is valid for <strong>2 hours</strong>.
                            </p>

                            <!-- Big OTP block -->
                            <div style="display:inline-block;background:linear-gradient(90deg,#eef2ff,#f0f9ff);padding:18px 28px;border-radius:8px;box-shadow:0 6px 18px rgba(15,23,42,0.06);">
                            <p style="margin:0;font-size:36px;letter-spacing:6px;font-weight:700;color:#0f172a;">
                                ${otp}
                            </p>
                            </div>

                            <p style="margin:20px 0 6px;font-size:14px;color:#6b7280;">
                            Exact expiry time:
                            </p>
                            <p style="margin:0;font-size:15px;color:#374151;font-weight:600;">
                            ${expiryString}
                            </p>

                            <hr style="border:none;border-top:1px solid #e6edf3;margin:26px 0;" />

                            <p style="margin:0;font-size:13px;color:#9ca3af;">
                            If you didn’t request a password reset, just ignore this message or contact support.
                            </p>

                            <p style="margin-top:18px;font-size:13px;color:#9ca3af;">— Mernauth Team</p>
                        </td>
                        </tr>
                    </table>
                    </td>
                </tr>
                </table>
            </body>
            </html>
            `,
        };

        try {
            if (process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SENDER_EMAIL) {
                await transporter.sendMail(mailOption);
                console.log("Password reset OTP send sucessfully")
            } else {
                console.log("Welcome email skipped - SMTP credentials not configured");
            }
        } catch (emailError) {
            console.warn('Password reset OTP email failed to send:', emailError.message);
        }

        return res.json({ success: true, message: "Password reset OTP sent successfully" });

    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// Verify reset OTP & update password (public)
export const resetPassword = async (req, res) => {
    const { email, otp, newPassword } = req.body;
    if (!email || !otp || !newPassword) {
        return res.status(400).json({ success: false, message: "Email, OTP and newPassword are required" });
    }

    try {
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        if (!user.resetOtp || String(user.resetOtp) !== String(otp)) {
            return res.status(400).json({ success: false, message: "Invalid OTP" });
        }

        if (user.resetOtpExptresAt < Date.now()) {
            return res.status(400).json({ success: false, message: "OTP expired" });
        }

        const hashed = await bcrypt.hash(newPassword, 10);
        user.password = hashed;
        user.resetOtp = '';
        user.resetOtpExptresAt = 0;
        await user.save();

        const mailOption = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: "Mernauth Password Reset Successful",
            text: `Hi ${user.name},

            Your password has been successfully reset. 🎉  
            If this was you, no further action is needed.  

            If you did not perform this action, please contact our support team immediately.

            — Mernauth Team`,
            html: `
            <!doctype html>
            <html>
            <head>
                <meta charset="utf-8" />
                <meta name="viewport" content="width=device-width,initial-scale=1" />
            </head>
            <body style="margin:0;padding:0;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 0;">
                <tr>
                    <td align="center">
                    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;">
                        <tr>
                        <td style="padding:28px;text-align:center;">
                            <h1 style="margin:0;font-size:24px;color:#111827;">Password Reset Successful ✅</h1>
                            <p style="margin:16px 0 24px;font-size:15px;color:#374151;">
                            Hi <strong>${user.name}</strong>,<br/><br/>
                            Your password has been <strong>successfully updated</strong>.  
                            You can now sign in securely with your new password.
                            </p>

                            <!-- Success badge -->
                            <div style="display:inline-block;background:linear-gradient(90deg,#ecfdf5,#f0fdf4);padding:18px 28px;border-radius:8px;box-shadow:0 6px 18px rgba(15,23,42,0.06);">
                            <p style="margin:0;font-size:18px;font-weight:600;color:#065f46;">
                                🎉 Your account is secure again!
                            </p>
                            </div>

                            <p style="margin:24px 0 0;font-size:14px;color:#6b7280;">
                            If this was <strong>not you</strong>, please <a href="mailto:support@mernauth.com" style="color:#2563eb;text-decoration:none;">contact support</a> immediately.
                            </p>

                            <hr style="border:none;border-top:1px solid #e6edf3;margin:26px 0;" />

                            <p style="margin:0;font-size:13px;color:#9ca3af;">
                            Thanks for keeping your account safe.
                            </p>
                            <p style="margin-top:8px;font-size:13px;color:#9ca3af;">— Mernauth Team</p>
                        </td>
                        </tr>
                    </table>
                    </td>
                </tr>
                </table>
            </body>
            </html>
            `,
        };

        try {
            if (process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SENDER_EMAIL) {
                await transporter.sendMail(mailOption);
                console.log("Password reset sucessfully")
            } else {
                console.log("Welcome email skipped - SMTP credentials not configured");
            }
        } catch (emailError) {
            console.warn('Password reset email failed to send:', emailError.message);
        }

        return res.json({ success: true, message: "Password reset successful" });

    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
