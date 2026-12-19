
import mongoose from "mongoose";

const pizzaSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        price: {
            type: Number,
            required: true,
            min: 0
        },

        image: {
            type: String,
            required: true
        },

        category: {
            type: String,
            required: true,
            enum: ["Classic", "Vegetarian", "Special"]
        },

        available: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

const Pizza = mongoose.model("Pizza", pizzaSchema);

export default Pizza;
