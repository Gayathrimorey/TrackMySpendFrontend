
import axios from "axios";

const API = axios.create({
    baseURL: "https://trackmyspend-h283.onrender.com/expense",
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
