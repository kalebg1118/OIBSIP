
import Order from "../models/Order.js";
import Pizza from "../models/Pizza.js";

// Create a new customer order
export const createOrder = async (req, res) => {
    try {
        const {
            customerName,
            phone,
            address,
            items
        } = req.body;

        // Validate customer information
        if (!customerName || !phone || !address) {
            return res.status(400).json({
                success: false,
                message: "Please provide customer name, phone, and address."
            });
        }

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please add at least one pizza."
            });
        }

        let totalAmount = 0;
        const orderItems = [];

        // Validate pizzas and calculate total using database prices
        for (const item of items) {
            const quantity = Number(item.quantity);

            if (!Number.isInteger(quantity) || quantity < 1) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid pizza quantity."
                });
            }

            const pizza = await Pizza.findById(item.pizza);

            if (!pizza) {
                return res.status(404).json({
                    success: false,
                    message: "Pizza not found."
                });
            }

            if (pizza.available === false) {
                return res.status(400).json({
                    success: false,
                    message: `${pizza.name} is unavailable.`
                });
            }

            const price = Number(pizza.price);

            orderItems.push({
                pizza: pizza._id,
                quantity,
                price
            });

            totalAmount += price * quantity;
        }

        const newOrder = new Order({
            customerName,
            phone,
            address,
            items: orderItems,
            totalAmount
        });

        const savedOrder = await newOrder.save();

        res.status(201).json({
            success: true,
            message: "Order created successfully!",
            data: savedOrder
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get all customer orders
export const getOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("items.pizza")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: orders
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Update order status
export const updateOrderStatus = async (req, res) => {
    try {
        const allowedStatuses = [
            "Pending",
            "Preparing",
            "Delivered",
            "Cancelled"
        ];

        const { status } = req.body;

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid order status."
            });
        }

        const updatedOrder = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!updatedOrder) {
            return res.status(404).json({
                success: false,
                message: "Order not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Order status updated successfully!",
            data: updatedOrder
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// Delete an order
export const deleteOrder = async (req, res) => {
    try {
        const deletedOrder = await Order.findByIdAndDelete(
            req.params.id
        );

        if (!deletedOrder) {
            return res.status(404).json({
                success: false,
                message: "Order not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Order deleted successfully!"
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};
