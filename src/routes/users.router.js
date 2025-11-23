import {Router} from "express";
import { registerUsersController, deleteUserAccountController} from "../controllers/users.controller.js";
import {changePasswordController} from "../controllers/changePasswordController.js";
import {authMiddleware} from "../middlewares/auth.js" 
import { changeEmailController } from "../controllers/changeEmail.controller.js";


const usersRouter = Router()

usersRouter.post("/register", registerUsersController)

// usersRouter.get("/")

// usersRouter.get("/:id")

usersRouter.post("/change-password", changePasswordController, authMiddleware)

usersRouter.post("/delete-account", deleteUserAccountController)

usersRouter.post("/change-email", changeEmailController, authMiddleware)


export default usersRouter;