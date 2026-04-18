import express from 'express'; 
import authRoute from "./routes/auth.js";
import dotenv from "dotenv";
import connectDB from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use("/api/auth", authRoute);

// Start server + connect DB
app.listen(PORT, async () => {
    console.log(`Server is running on port ${PORT}`);
    await connectDB();
});