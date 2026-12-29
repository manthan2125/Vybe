import express from "express"
import { editProfile, follow, getCurrentUser, getProfile, suggestedUsers } from "../controllers/user.controller.js";
import authUser from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";

const userRouter = express.Router()

userRouter.get("/current", authUser, getCurrentUser)
userRouter.get("/suggested", authUser, suggestedUsers)
userRouter.post("/editProfile", authUser, upload.single("profileImage"), editProfile)
userRouter.get("/getProfile/:userName", authUser, getProfile)
userRouter.get("/follow/:targetUserId", authUser, follow)

export default userRouter