
import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { rateLimit } from "express-rate-limit";

import connectDB from "./config/db.js";
import pizzaRoutes from "./routes/pizzaRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

// Security middleware
app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_URL
}));

app.use(express.json({ limit: "10kb" }));

app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100
}));

// Health check route
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Pizza Delivery API is running!"
    });
});

// Pizza routes
app.use("/api/pizzas", pizzaRoutes);

// Order routes
app.use("/api/orders", orderRoutes);

// Authentication routes
app.use("/api/auth", authRoutes);

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
