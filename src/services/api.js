
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;
const API = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json"
    }
});

// Get all expenses
export const getAllExpenses = () => {
    return API.get("/getExpenses");
};

// Add expense
export const addExpense = (expense) => {
    return API.post("/crExp", expense);
};

// Get expense by ID
export const getExpenseById = (id) => {
    return API.get(`/getExpId/${id}`);
};

// Update expense
export const updateExpense = (id, expense) => {
    return API.put(`/updExById/${id}`, expense);
};

// Delete expense
export const deleteExpense = (id) => {
    return API.delete(`/delExpId/${id}`);
};

// Get expenses by category
export const getExpensesByCategory = (category) => {
    return API.get(`/getExByCat/${encodeURIComponent(category)}`);
};

export default API;
