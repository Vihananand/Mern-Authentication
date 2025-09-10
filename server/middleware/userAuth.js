import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
    const token = req.cookies?.token;
    if (!token) {
        return res.status(401).json({ success: false, message: "Auth token missing" });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev_secret');
        if (!decoded?.id) {
            return res.status(401).json({ success: false, message: "Invalid token" });
        }
        // Attach userId without mutating req.body (which may be undefined)
        req.userId = decoded.id;
        return next();
    } catch (error) {
        return res.status(401).json({ success: false, message: "Token verification failed" });
    }
};

export default userAuth;