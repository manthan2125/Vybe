import uploadOnCloudinary from "../config/cloudinary.js";
import User from "../models/user.model.js";


export const getCurrentUser = async (req, res) => {
    try {
        const userId = req.userId
        const user = await User.findById(userId).populate("posts posts.author posts.comment saved saved.author")
        if(!user){
            return res.status(400).json({message: "User not found"})
        }

        return res.status(200).json({
            message: "User Fetched successfully",
            user
        })

    } catch (error) {
        return res.status(500).json({message: `Get Current User Error ${error}`})
    }
}

export const suggestedUsers = async (req, res) => {
    try {
        const id = req.userId
        const users = await User.find({
            _id : {$ne : id}
        }).select("-password")
        return res.status(200).json(users)
    } catch (error) {
        return res.status(500).json({message: `Get suggested User Error ${error}`})
    }
}

export const editProfile = async (req, res) => {
    try {
        
        const { name, userName, bio, profession, gender } = req.body
        const user = await User.findById(req.userId).select("-password")
  
        if(!user) return res.status(404).json({message : "User Not Found"})
        
        const sameUserWithGivenUserName = await User.findOne({userName}).select("-password")

        if(sameUserWithGivenUserName && sameUserWithGivenUserName._id != req.userId) return res.status(400).json({message: "userName already exists"})

        // console.log("req.file - ", req.file);
        
        let profileImage;
        if(req.file){
            profileImage = await uploadOnCloudinary(req.file.path)
        }
        user.name=name
        user.userName=userName
        user.bio=bio
        user.profession=profession
        user.gender=gender
        if (profileImage) user.profileImage = profileImage

        await user.save()

        return res.status(200).json(user)
    } catch (error) {
        return res.status(500).json({message: `Edit Profile Error ${error}`})
    }
}

export const getProfile = async (req, res) => {
    try {
        const userName= req.params.userName
        const user = await User.findOne({userName})
        .select("-password")
        .populate("followers following posts")
                
        if(!user) return res.status(404).json({message: "User Not Found"})
        return res.status(200).json(user)
    } catch (error) {
        return res.status(500).json({message: `Get Profile Error ${error}`})
    }
}

export const follow = async (req, res) => {
    try {
        const currentUserId = req.userId
        const targetUserId = req.params.targetUserId

        if(!targetUserId) return res.status(404).json({message : "Target User not Found"})

        if(currentUserId == targetUserId) return res.status(400).json({message : "You can't follow yourself"})
        
        const currentUser = await User.findById(currentUserId)
        const targetUser = await User.findById(targetUserId)

// Already current user target user ko follow kr rha hai

        const isAlreadyFollowing = currentUser.following.includes(targetUserId) 

// Agar current user Target user ko follow kr rha hoga to current user ki following mein target user hoga or target user ki followers mein current user hoga
        if(isAlreadyFollowing){
            currentUser.following = currentUser.following.filter(id => id.toString() != targetUserId)
            targetUser.followers = targetUser.followers.filter(id => id.toString() != currentUserId)
            await currentUser.save()
            await targetUser.save()
            return res.status(200).json({
                following: false,
                message: "Unfollow Successfully"
            })
        } else{
            currentUser.following.push(targetUserId)
            targetUser.followers.push(currentUserId)
            await currentUser.save()
            await targetUser.save()
            return res.status(200).json({
                following: true,
                message: "Follow Successfully"
            })
        }
    } catch (error) {
        return res.status(500).json({message: `Follow Error ${error}`})
    }
}