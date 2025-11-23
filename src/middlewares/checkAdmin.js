import HttpError from "../utils/HttpError.js";

export const checkAdmin = (req, res, next) => {
    const userRole = req.user?.userRole
    if (userRole !== "admin") {
        return (HttpError(403, "Acces denied: admin only"))
    }

}