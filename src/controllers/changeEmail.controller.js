import { changeEmailService } from "../servieces/changeEmail.service.js"
import HttpError from "../utils/HttpError.js"

export const changeEmailController = async (req, res, next) => {
    const userId = req.user?.userId
    const {newEmail, currentPassword} = req.body

    if (!userId) {
        throw HttpError(401, "User not authenticated")
    }

    const result = await changeEmailService(userId, newEmail, currentPassword)

    res.status(200).json({
        message: "Email changed successfully",
        user: result
    })
}

