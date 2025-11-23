import bcrypt from "bcrypt";
import HttpError from "../utils/HttpError.js";
import User from "../db/models/User.js"

export const changeEmailService = async (userId, newEmail, currentPassword) => {

    const user = await User.findByPk(userId);
    if (!user) {
        throw HttpError(404, "User not found");
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
        throw HttpError(400, "Incorrect password");
    }

    const exists = await User.findOne({ where: { email: newEmail } });
    if (exists) {
        throw HttpError(409, "Email already exists");
    }

    user.email = newEmail;
    await user.save();


    return {
        id: user.id,
        email: user.email
    };
};
