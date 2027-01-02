import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"]
    },
    userName: {
        type: String,
        required : [true, "Username is required"],
        unique: [true, "Username must be unique"]
    },
    email: {
        type: String,
        required : [true, "Email is required"],
        unique: [true, "Email must be unique"]
    },
    password: {
        type: String,
        required : [true, "Password is required"],
    },
    profileImage: {
        type: String,
    },
    bio: {
        type: String,
    },
    profession: {
        type: String,
    },
    gender: {
        type: String,
        enum: ["male", "female"]
    },
    followers: [  
        {
            type: mongoose.Schema.Types.ObjectId,
            ref : "User"
        }
    ],
    following: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref : "User"
        }
    ],
    posts: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref : "Post"
        }
    ],
    saved: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref : "Post"
        }
    ],
    loops: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref : "Loop"
        }
    ],
    story:{
        type: mongoose.Schema.Types.ObjectId,
        ref : "Story"
    },
    resetOtp: {
        type: String
    },
    otpExpires: {
        type: Date
    },
    isOtpVerified:{
        type: Boolean,
        default: false
    }
},{ timestamps: true}) 

userSchema.set("toJSON", {
    transform: (doc, ret) => {
        delete ret.password
        delete ret.resetOtp
        delete ret.otpExpires
        delete ret.isOtpVerified
        return ret
    }
})

const User = mongoose.model("User",  userSchema)

export default User