import express from "express"
import authUser from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";
import { comment, getAllPosts, like, saved, uploadPost } from "../controllers/post.controller.js";

const postRouter = express.Router()

postRouter.post("/upload", authUser, upload.single("media"), uploadPost)
postRouter.get("/getAll", authUser, getAllPosts)
postRouter.post("/like/:postId", authUser, like)
postRouter.post("/comment/:postId", authUser, comment)
postRouter.post("/saved/:postId", authUser, saved)

export default postRouter