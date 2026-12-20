import express from "express"
import { getCurrentUser } from "../controllers/user.controller.js";
import authUser from "../middlewares/auth.middleware.js";

const userRouter = express.Router()

userRouter.get("/current", authUser, getCurrentUser)


export default userRouter