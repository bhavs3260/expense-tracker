const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose'); // 🚀 New: Importing database manager
const app = express();
const PORT = 5001;

// 🔗 PASTE YOUR COPIED LINK INSIDE THE QUOTES BELOW!
const MONGO_URI = "mongodb+srv://bhuvika:bhuvika6386@cluster0.j2y07hj.mongodb.net/?appName=Cluster0";

app.use(cors());
app.use(express.json());

// 🔌 Connect our Backend Chef to the Cloud Database Warehouse
mongoose.connect(MONGO_URI)
    .then(() => console.log("🔌 Connected safely to the MongoDB Warehouse Vault!"))
    .catch((err) => console.log("❌ Database connection error: ", err));

// 📋 Define a "Blueprint Schema" (Tells the database exactly what an expense looks like)
const ExpenseSchema = new mongoose.Schema({
    name: String,
    amount: Number
});

// Create the official active Model based on our blueprint
const Expense = mongoose.model('Expense', ExpenseSchema);

// ORDER 1: GET all expenses from the database vault
app.get('/api/expenses', async (req, res) => {
    try {
        const totalExpenses = await Expense.find(); // Find EVERYTHING in the vault
        res.json(totalExpenses);
    } catch (error) {
        res.status(500).json({ message: "Error fetching data" });
    }
});

// ORDER 2: POST a brand new expense directly into the vault
app.post('/api/expenses', async (req, res) => {
    try {
        const newExpense = new Expense({
            name: req.body.name,
            amount: req.body.amount
        });
        await newExpense.save(); // Locks it in the vault forever!
        res.status(201).json(newExpense);
    } catch (error) {
        res.status(500).json({ message: "Error saving data" });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 The kitchen is OPEN and listening on port ${PORT}!`);
});
