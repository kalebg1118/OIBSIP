
import express from "express";

import {
    getPizzas,
    getPizzaById,
    createPizza,
    updatePizza
} from "../controllers/pizzaController.js";

const router = express.Router();

// GET all pizzas
router.get("/", getPizzas);

// GET one pizza
router.get("/:id", getPizzaById);

// POST create pizza
router.post("/", createPizza);

// PUT update pizza
router.put("/:id", updatePizza);

export default router;
