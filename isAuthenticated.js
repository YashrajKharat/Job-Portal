import jwt from "jsonwebtoken";

const isAuthenticated = async (req, res, next) => {
    const token = req.cookies?.token;
    
    if (!token) {
        return res.status(401).json({
            message: "User Not Authenticated",
            success: false,
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.SECRET_KEY);

        req.id = decoded.userId;
        next();
    } catch (error) {
        console.error("Authentication Error:", error);

        let message = "Authentication Failed";
        if (error.name === "TokenExpiredError") {
            message = "Token Expired";
        } else if (error.name === "JsonWebTokenError") {
            message = "Invalid Token";
        }

        return res.status(401).json({
            message,
            success: false,
        });
    }
};

export default isAuthenticated;
