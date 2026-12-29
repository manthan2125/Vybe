import uploadOnCloudinary from "../config/cloudinary.js";
import Story from "../models/story.model.js";
import User from "../models/user.model.js";



export const uploadStory = async(req, res) => {
    try {
        const user = await User.findById(req.userId)
        if(user.story){
            await Story.findByIdAndDelete(user.story)
            user.story = null
        }

        const {mediaType} = req.body

        let media;
        if(req.file){
            media = await uploadOnCloudinary(req.file.path)
        } else{
            return res.stateus(400).json({message: "media is required"})
        }

        const story = await Story.create({
            author: req.userId, mediaType, media
        })

        user.story = story._id
        await user.save()
        const populatedStory = await Story.findById(story._id).populate("author", "name userName profilesImage").populate("viewers", "name userName profilesImage")
        return res.status(201).json(populatedStory)

    } catch (error) {
        return res.status(500).json({message : "Story Upload Error"})
    }
}

export const viewStory = async(req, res) => {
    try {
        const storyId = req.params.storyId
        const story = await Story.findById(storyId)
        if(!story){
            return res.status(404).json({message : "Story not found"})
        }

        const vierwersIds = story.viewers.map(id => id.toString())
        if(!vierwersIds.includes(req.userId.toString())){
            story.viewers.push(req.userId)
            await story.save()
        }

        const populatedStory = await Story.findById(story._id).populate("author", "name userName profilesImage").populate("viewers", "name userName profilesImage")
        return res.status(200).json(populatedStory)

    } catch (error) {
        return res.status(500).json({message : "Story viewers Error"})
    }
}

export const getStoryByUserName = async(req, res) => {
    try {
        const userName = req.params.userName
        const user = await User.findOne({userName})
        if(!user)  return res.status(404).json({message : "User not found"})
        
        const story = await Story.find({
            author: user._id
        }).populate("viewers author") 
        
        return res.status(200).json(story)
            
    } catch (error) {
        return res.status(500).json({message : "Get Story By UserName Error"})
    }
}