
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api"
});

// Automatically attach Admin JWT token
API.interceptors.request.use((config) => {
    const token = sessionStorage.getItem("adminToken");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Get all pizzas
export const getPizzas = async () => {
    const response = await API.get("/pizzas");
    return response.data;
};

export default API;
// Create a new customer order
export const createOrder = async (orderData) => {
    const response = await API.post("/orders", orderData);
    return response.data;
};

// Admin login
export const adminLogin = async (loginData) => {
    const response = await API.post("/auth/login", loginData);
    return response.data;
};
