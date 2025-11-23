import jwt from "jsonwebtoken";
import HttpError from "../utils/HttpError.js";

export const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return next(new HttpError(401, "Authorization header missing"));
        }

        const token = authHeader.split(" ")[1];
        if (!token) {
            return next(new HttpError(401, "Token missing"));
        }

        const secret = process.env.JWT_SECRET || "secret"; 
        const decoded = jwt.verify(token, secret);

        req.user = {
            userId: decoded.id,
            email: decoded.email
        };

        next();
    } catch (error) {
        return next(HttpError(401, "Invalid or expired token"));
    }
};
