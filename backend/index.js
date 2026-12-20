import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js";
import cors from "cors"
import authRouter from "./routes/auth.routes.js";
dotenv.config()


const app = express();
const port = process.env.PORT || 3000

app.use(cors({
    origin: "http://localhost:5173",
    withCredentials : true
}))
app.use(express.json())
app.use(cookieParser())


app.use("/api/auth", authRouter)


app.listen(port, () => {
    connectDB()
    console.log(`Server is started at port : ${port}`);
    
})
