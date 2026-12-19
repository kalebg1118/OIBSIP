
import express from "express";

import {
    createOrder,
    getOrders,
    updateOrderStatus,
    deleteOrder
} from "../controllers/orderController.js";

import { verifyAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Customers can create orders without admin login
router.post("/", createOrder);

// Admin-only routes
router.get("/", verifyAdmin, getOrders);
router.put("/:id", verifyAdmin, updateOrderStatus);
router.delete("/:id", verifyAdmin, deleteOrder);

export default router;
