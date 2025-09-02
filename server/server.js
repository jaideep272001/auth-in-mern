import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import "dotenv/config"
import connectDB from "./config/mongoose.js";
import authRouter from "./Routes/authRoutes.js"
import userRoutes from "./Routes/userRoutes.js";

const port = process.env.PORT || 8000;

let app = express()
app.use(express.json())
app.use(cors({credentials : true, origin: "http://localhost:5173"}))
app.use(cookieParser())
connectDB()

app.use("/api/auth",authRouter)
app.use("/api/user", userRoutes)

app.get("/",(req, res)=>{
    res.send("API Working")
})

app.listen(port, ()=>{
    console.log(`Server Started at http://localhost:${port}`);
})

