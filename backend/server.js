import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import noteRoutes from "./routes/noteRoutes.js";

dotenv.config();


mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("Mongodb connected"));


const app = express();
app.use(cors(
    {
        origin:"http://localhost:5173"
    }
));
app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/notes",noteRoutes);


app.listen(5000,()=>console.log("Server running on port 5000"))