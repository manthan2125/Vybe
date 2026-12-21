import User from "../models/user.model.js";
import bcrypt from "bcryptjs"
import generateToken from "../config/token.js"

export const signUp = async (req, res) => {
    try{
        const { name, email, password, userName } = req.body

        const findByEmail = await User.findOne({email})
        if(findByEmail){
            return res.status(400).json({ message: "Email already exist !"})
        }

        const findByUserName = await User.findOne({userName})
        if(findByUserName){
            return res.status(400).json({ message: "UserName already exist !"})
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await User.create({
            name,
            userName,
            email,
            password: hashedPassword
        })

        const token = await generateToken(user._id)
        // console.log(token);
        
        res.cookie("token", token,{
            httpOnly: true,
            maxAge: 10*365*24*60*60*1000,
            secure: false,
            sameSite: "Strict"
        })

        return res.status(201).json({
            message: "User created successfully",
            user,
            token
        })
    } catch(error){
        return res.status(500).json({message : `SignUp error ${error}`})
    }
}

export const signIn = async (req, res) => {
    try{
        const { password, userName } = req.body

        const user = await User.findOne({userName})
        if(!user){
            return res.status(400).json({ message: "User not found !"})
        }

        const isPasswordMatched = await bcrypt.compare(password, user.password)
        if(!isPasswordMatched){
            return res.status(400).json({message: "Incorrect password"})
        }

        const token = await generateToken(user._id)

        res.cookie("token", token,{
            httpOnly: true,
            maxAge: 7*24*60*60*1000,
            secure: false,
            sameSite: "Strict"
        })  

        return res.status(200).json({
            message: "Login successfully",
            user,
            token
        })
    } catch(error){
        return res.status(500).json({message : `SignIn error ${error}`})
    }
}

export const signOut = async (req, res) => {
    try {
        res.clearCookie("token")
        return res.status(200).json({message : "SignOut successfully"})
    } catch (error) {
        return res.status(500).json({message : `SignOut error ${error}`})
    }
}