import express from 'express'
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js";
import dotenv from "dotenv";
import cors from 'cors'
const app = express();



dotenv.config();
app.use(cookieParser());
app.use(express.json());


app.use(
  cors({
    origin: "http://localhost:5173", // your React app URL
    credentials: true, // important for cookies
  })
);

app.get('/',()=>{
    res.send("Hello world")
})

app.use("/api/auth", authRoutes);

export default app;