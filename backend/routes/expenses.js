const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");

// ✅ GET all expenses (sorted by newest)
router.get("/", async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    console.error("Error fetching expenses:", err.message);
    res.status(500).json({ error: "Failed to fetch expenses" });
  }
});

// ✅ POST create new expense
router.post("/", async (req, res) => {
  try {
    const { title, amount, type, date } = req.body;

    if (!title || !amount) {
      return res.status(400).json({ error: "Title and amount are required" });
    }

    const exp = new Expense({
      title,
      amount,
      type,
      date: date || new Date(),
    });

    await exp.save();
    res.status(201).json(exp);
  } catch (err) {
    console.error("Error creating expense:", err.message);
    res.status(400).json({ error: "Failed to add expense" });
  }
});

// ✅ DELETE expense by ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Expense.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ error: "Expense not found" });
    }

    res.json({ success: true });
  } catch (err) {
    console.error("Error deleting expense:", err.message);
    res.status(500).json({ error: "Failed to delete expense" });
  }
});

module.exports = router;

