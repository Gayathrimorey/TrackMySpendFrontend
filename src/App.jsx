
import React, { useEffect, useState } from "react";
import {
    getAllExpenses,
    addExpense,
    updateExpense,
    deleteExpense
} from "./services/api";

import "./App.css";

function App() {

    // Store all expenses
    const [expenses, setExpenses] = useState([]);

    // Store form data
    const [formData, setFormData] = useState({
        title: "",
        amount: "",
        category: "",
        date: "",
        description: ""
    });

    // Store ID when updating
    const [editId, setEditId] = useState(null);

    // Store selected category
    const [filterCategory, setFilterCategory] = useState("All");

    // Store error or success message
    const [message, setMessage] = useState("");

    // Load expenses when page opens
    useEffect(() => {
        fetchExpenses();
    }, []);

    // GET all expenses
    const fetchExpenses = async () => {
        try {
            const response = await getAllExpenses();
            setExpenses(response.data);
            setMessage("");
        } catch (error) {
            console.error(error);
            setMessage("Unable to load expenses. Check your backend.");
        }
    };

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Clear form
    const clearForm = () => {
        setFormData({
            title: "",
            amount: "",
            category: "",
            date: "",
            description: ""
        });

        setEditId(null);
    };

    // POST or PUT expense
    const handleSubmit = async (e) => {
        e.preventDefault();

        const expense = {
            ...formData,
            amount: Number(formData.amount)
        };

        try {
            if (editId !== null) {

                await updateExpense(editId, expense);
                setMessage("Expense updated successfully!");

            } else {

                await addExpense(expense);
                setMessage("Expense added successfully!");
            }

            clearForm();
            fetchExpenses();

        } catch (error) {
            console.error(error);
            setMessage("Something went wrong. Please check your data.");
        }
    };

    // Edit expense
    const handleEdit = (expense) => {

        setEditId(expense.id);

        setFormData({
            title: expense.title || "",
            amount: expense.amount || "",
            category: expense.category || "",
            date: expense.date || "",
            description: expense.description || ""
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // DELETE expense
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this expense?"
        );

        if (!confirmDelete) return;

        try {
            await deleteExpense(id);
            setMessage("Expense deleted successfully!");
            fetchExpenses();
        } catch (error) {
            console.error(error);
            setMessage("Unable to delete expense.");
        }
    };

    // Filter expenses by category
    const filteredExpenses =
        filterCategory === "All"
            ? expenses
            : expenses.filter(
                (expense) =>
                    expense.category === filterCategory
            );

    // Calculate total expenses
    const totalAmount = expenses.reduce(
        (total, expense) =>
            total + Number(expense.amount || 0),
        0
    );

    const categories = [
        "Food",
        "Travel",
        "Shopping",
        "Bills",
        "Education",
        "Health",
        "Other"
    ];

    return (

        <div className="app-container">

            {/* Header */}
            <header className="header">
                <div>
                    <h1>SpendSense</h1>
                    <p>Manage your daily expenses smartly</p>
                </div>

                <span className="header-icon">💰</span>
            </header>

            {/* Dashboard */}
            <section className="dashboard">

                <div className="summary-card">
                    <h3>Total Expenses</h3>
                    <h2>
                        ₹ {totalAmount.toLocaleString("en-IN")}
                    </h2>
                    <p>All recorded expenses</p>
                </div>

                <div className="summary-card">
                    <h3>Total Transactions</h3>
                    <h2>{expenses.length}</h2>
                    <p>Number of expenses</p>
                </div>

            </section>

            {/* Add Expense Form */}
            <section className="form-section">

                <h2>
                    {editId !== null
                        ? "Update Expense"
                        : "Add New Expense"}
                </h2>

                <form onSubmit={handleSubmit}>

                    <div className="form-grid">

                        <div className="form-group">
                            <label>Expense Name</label>

                            <input
                                type="text"
                                name="title"
                                placeholder="Enter expense name"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Amount (₹)</label>

                            <input
                                type="number"
                                name="amount"
                                placeholder="Enter amount"
                                min="0.01"
                                step="0.01"
                                value={formData.amount}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Category</label>

                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            >
                                <option value="">
                                    Select Category
                                </option>

                                {categories.map((category) => (
                                    <option
                                        key={category}
                                        value={category}
                                    >
                                        {category}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Date</label>

                            <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    </div>

                    <div className="form-group">
                        <label>Description</label>

                        <textarea
                            name="description"
                            placeholder="Enter expense description"
                            value={formData.description}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="button-group">

                        <button type="submit" className="primary-btn">
                            {editId !== null
                                ? "Update Expense"
                                : "Add Expense"}
                        </button>

                        <button
                            type="button"
                            className="secondary-btn"
                            onClick={clearForm}
                        >
                            Clear
                        </button>

                    </div>

                </form>

            </section>

            {/* Message */}
            {message && (
                <p className="message">{message}</p>
            )}

            {/* Expense List */}
            <section className="expense-section">

                <div className="section-heading">
                    <h2>Expense History</h2>

                    <select
                        value={filterCategory}
                        onChange={(e) =>
                            setFilterCategory(e.target.value)
                        }
                    >
                        <option value="All">All Categories</option>

                        {categories.map((category) => (
                            <option
                                key={category}
                                value={category}
                            >
                                {category}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="table-container">

                    <table>

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Expense</th>
                                <th>Amount</th>
                                <th>Category</th>
                                <th>Date</th>
                                <th>Description</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredExpenses.length === 0 ? (

                                <tr>
                                    <td colSpan="7" className="empty">
                                        No expenses found.
                                    </td>
                                </tr>

                            ) : (

                                filteredExpenses.map((expense) => (

                                    <tr key={expense.id}>

                                        <td>{expense.id}</td>

                                        <td>{expense.title}</td>

                                        <td>
                                            ₹ {Number(
                                                expense.amount
                                            ).toLocaleString("en-IN")}
                                        </td>

                                        <td>
                                            <span className="category">
                                                {expense.category}
                                            </span>
                                        </td>

                                        <td>{expense.date}</td>

                                        <td>{expense.description}</td>

                                        <td>
                                            <button
                                                className="edit-btn"
                                                onClick={() =>
                                                    handleEdit(expense)
                                                }
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="delete-btn"
                                                onClick={() =>
                                                    handleDelete(expense.id)
                                                }
                                            >
                                                Delete
                                            </button>
                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </section>

            <footer>
                <p>© 2026 SpendSense | Expense Management System</p>
            </footer>

        </div>
    );
}

export default App;
