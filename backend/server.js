import "dotenv/config";
import express from "express";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import  productRoutes from "./routes/productRoutes.js";
import globalErrorMiddleware from "./middleware/errorMiddleware.js";

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 8080;


connectDB();

app.get("/", (req, res) => {
    res.send("Hello Server");
})

app.use("/auth", authRoutes);
app.use("/api", categoryRoutes);
app.use("/api", productRoutes);


app.use(globalErrorMiddleware);


app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
});