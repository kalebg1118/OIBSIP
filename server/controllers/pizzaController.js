
import Pizza from "../models/Pizza.js";

// Get all pizzas
export const getPizzas = async (req, res) => {
    try {
        const pizzas = await Pizza.find();

        res.status(200).json({
            success: true,
            count: pizzas.length,
            data: pizzas
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get one pizza by ID
export const getPizzaById = async (req, res) => {
    try {
        const pizza = await Pizza.findById(req.params.id);

        if (!pizza) {
            return res.status(404).json({
                success: false,
                message: "Pizza not found"
            });
        }

        res.status(200).json({
            success: true,
            data: pizza
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Add a new pizza
export const createPizza = async (req, res) => {
    try {
        const pizza = await Pizza.create(req.body);

        res.status(201).json({
            success: true,
            data: pizza
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Update a pizza
export const updatePizza = async (req, res) => {
    try {
        const pizza = await Pizza.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!pizza) {
            return res.status(404).json({
                success: false,
                message: "Pizza not found"
            });
        }

        res.status(200).json({
            success: true,
            data: pizza
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};
