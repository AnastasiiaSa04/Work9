import { registerUser, deleteUserAccount } from "../servieces/users.service.js"
import HttpError from "../utils/HttpError.js"
import userSchema from "../schemas/user.schema.js"


export const registerUsersController = async(req, res) => {
    const {error} = userSchema.safeParse(req.body)
    if (error) {
        const {message} = JSON.parse(error.message)[0]
        throw HttpError(400, message)
    }
    const result = await registerUser(req.body)
    res.status(201).json(result)
}



export const deleteUserAccountController = async (req, res) => {
    const userId = req.user?.userId;
    const { password } = req.body;

    if (!userId) {
        throw HttpError(401, "User not authenticated");
    }

    if (!password) {
        throw HttpError(400, "Password is required");
    }

    const result = await deleteUserAccount({ userId, password });

    res.status(200).json(result);
};
