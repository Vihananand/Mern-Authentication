import userModel from "../models/userModel.js";

export const getUserData = async (req, res) => {
    try {
        const userId = req.userId;
        if (!userId) {
            return res.status(401).json({ success: false, message: "Not authenticated" });
        }
        
        const user = await userModel.findById(userId).select('-password -verifyOtp -resetOtp -resetOtpExptresAt -verifOtpExpireAt');
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        
        return res.json({
            success: true,
            userData: {
                id: user._id,
                name: user.name,
                email: user.email,
                isAccountVerified: user.isAccountVerified,
            }
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

export default getUserData;