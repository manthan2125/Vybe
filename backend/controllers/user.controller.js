import User from "../models/user.model.js";


export const getCurrentUser = async (req, res) => {
    try {
        const userId = req.userId
        const user = await User.findById(userId)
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