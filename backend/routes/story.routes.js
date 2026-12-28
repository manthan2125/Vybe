import express from "express"
import authUser from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";
import { getStoryByUserName, uploadStory, viewStory } from "../controllers/story.controller.js";

const storyRouter = express.Router()

storyRouter.post("/upload", authUser, upload.single("media"), uploadStory)
storyRouter.get("/getByUserName/:userName", authUser, getStoryByUserName)
storyRouter.get("/view/:storyId", authUser, viewStory)


export default storyRouter