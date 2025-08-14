import jwt from "jsonwebtoken";

export const authenticateUser = (req, res, next) => {
    let token = req.headers.authorization?.split(" ")[1]; // Get token from headers

    if (!token && req.cookies.token) {
        token = req.cookies.token; // Check if token is stored in cookies
    }

    if (!token) {
        return res.status(401).json({ success: false, message: "Unauthorized: No token provided" });
    }

    try {
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        req.user = { id: decoded.userId || decoded.id }; // Ensure userId is extracted correctly
        next();
    } catch (error) {
        return res.status(401).json({ success: false, message: "Invalid token" });
    }
};
