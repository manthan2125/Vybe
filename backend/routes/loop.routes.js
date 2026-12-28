import express from "express"
import authUser from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";
import { comment, getAllLoops, like, uploadLoop } from "../controllers/loop.controller.js";

const loopRouter = express.Router()

loopRouter.post("/upload", authUser, upload.single("media"), uploadLoop)
loopRouter.get("/getAll", authUser, getAllLoops)
loopRouter.get("/like/:loopId", authUser, like)
loopRouter.post("/comment/:loopId", authUser, comment)


export default loopRouter