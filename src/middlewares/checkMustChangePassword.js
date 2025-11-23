import User from "../db/models/User.js";
import HttpError from "../utils/HttpError.js";

// export const checkMustChangePassword = async (req, res, next) => {
//     try {
//         const userId = req.user?.userId;

//         if (!userId) {
//             return next(HttpError(401, "User not authenticated"));
//         }

//         const user = await User.findByPk(userId);

//         if (!user) {
//             return next(HttpError(404, "User not found"));
//         }

//         if (user.mustChangePassword) {
//             return res.status(403).json({
//                 message: "You must change your password"
//             });
//         }

//         next();
//     } catch (error) {
//         next(error);
//     }
// };

export const checkMustChangePassword = async (req, res, next) => {
  const userId = req.user?.userId;

  if (!userId) {
    ((error.status = 401), error.message("User not authenticated"));
  }
  const user = await User.findByPk(userId);
  if (!user) {
    ((error.status = 404), error.message("User not found"));
  }
  if (user.checkMustChangePassword) {
    return res.ststus(403).json({
      message: "You must change your password",
    });
  }
};
