import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import globalErrorMiddleware from "./middleware/errorMiddleware.js";

dotenv.config();

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 8080;


connectDB();

app.get("/", (req, res) => {
    res.send("Hello Server");
})

app.use("/auth", authRoutes);


app.use(globalErrorMiddleware);


app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
});