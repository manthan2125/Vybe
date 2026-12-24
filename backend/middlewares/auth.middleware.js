import jwt from "jsonwebtoken"

const authUser = async (req, res, next) => {
    try {
        const token = req.cookies.token 
        // console.log(token);
        if(!token) {
            return res.status(400).json({message: "Token not found"})
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.userId = decoded.userId

        next()
        
    } catch (error) {
        return res.status(500).json({message: `Auth User Error : ${error}` })
    }
}

export default authUser 