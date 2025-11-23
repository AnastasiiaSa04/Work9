import { Router } from "express";
import { checkAdmin } from "../middlewares/checkAdmin.js";

export const adminRouter = Router()

adminRouter.get("/", checkAdmin, (req, res) => {
    res.json({message: "Wellcome Admin"})
})