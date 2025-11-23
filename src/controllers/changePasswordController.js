import bcrypt from "bcrypt";
import User from "../db/models/User.js";
import HttpError from "../utils/HttpError.js";

export const changePasswordController = async (req, res) => {
    const userId = req.user?.userId;
    const { newPassword } = req.body;

    if (!userId) throw HttpError(401, "User not authenticated");

    if (!newPassword || newPassword.length < 6)
        throw HttpError(400, "Password must be at least 6 characters");

    const user = await User.findByPk(userId);
    if (!user) throw HttpError(404, "User not found");

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await user.update({
        password: hashedPassword,
        mustChangePassword: false
    });

    res.status(200).json({ message: "Password changed successfully" });
};