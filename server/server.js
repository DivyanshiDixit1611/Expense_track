import express from 'express';
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import expenseRoutes from "./routes/expenses.js";
 dotenv.config();
 const app=express();
 app.use(cors());
 app.use(express.json());
 mongoose.connect(process.env.MONGO_URI).then(()=>console.log("DB connected"));

 app.use("/api/auth",authRoutes);
 app.use("/api/expenses",expenseRoutes);
 app.listen(5000,()=>console.log("server running"));