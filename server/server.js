import authRouter from "./route/authRoutes.js"
import userRouter from "./route/userRoutes.js";
import connectDB from "./config/mongodb.js";
import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 3000;
connectDB();

app.use(express.json());
app.use(cookieParser());
app.use(cors({ 
  credentials: true,
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] // Allow frontend origins
}));

app.get("/", (req, res) => {
    res.send("API WORKING!!");
})

// API Endpoints
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);

app.listen(PORT, () => {
    console.log(`Running Server at port: ${PORT}`);
});