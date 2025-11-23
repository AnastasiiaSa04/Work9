import User from "../db/models/User.js";
import bcrypt from "bcrypt"

export const registerUser = async (payload) => {
    const {email, password} = payload;

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
        email,
        password: hashedPassword
    })

    return {
        id: newUser.id,
        email: newUser.email
    }
}


export const deleteUserAccount = async ({ userId, password }) => {
    const user = await User.findByPk(userId);
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw HttpError(400, "Incorrect password");
    }

    await user.destroy();
    return { message: "Account deleted successfully" };
};
