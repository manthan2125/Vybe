import express from "express"
import { getCurrentUser, suggestedUsers } from "../controllers/user.controller.js";
import authUser from "../middlewares/auth.middleware.js";

const userRouter = express.Router()

userRouter.get("/current", authUser, getCurrentUser)
userRouter.get("/suggested", authUser, suggestedUsers)


export default userRouter