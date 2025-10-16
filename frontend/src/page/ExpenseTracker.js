import React, { useState, useEffect } from "react";
import "./ExpenseTracker.css";
import { api } from "../api";

function ExpenseTracker() {
  const [transactions, setTransactions] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [loading, setLoading] = useState(true);

  // Fetch transactions from backend
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await api.get("/expenses");
        setTransactions(res.data || res);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching transactions:", err.response || err.message);
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  // Add new transaction
  const addTransaction = async (e) => {
    e.preventDefault();
    if (!title || !amount) return;

    const value = type === "income" ? parseFloat(amount) : -parseFloat(amount);

    const newTransaction = {
      title,
      amount: value,
      date: new Date(),
      category: type,
    };

    try {
      const res = await api.post("/expenses", newTransaction);
      setTransactions([res.data || res, ...transactions]);
      setTitle("");
      setAmount("");
      setType("income");
    } catch (err) {
      console.error("Error adding transaction:", err.response || err.message);
    }
  };

  // ✅ Fixed delete function
  const deleteTransaction = async (id) => {
    try {
      const res = await api.delete(`/expenses/${id}`);
      if (res.data.success) {
        setTransactions(transactions.filter((t) => String(t._id) !== String(id)));
      }
    } catch (err) {
      console.error("Error deleting transaction:", err.response?.data || err.message);
    }
  };

  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0);

  if (loading) return <p>Loading transactions...</p>;

  return (
    <div className="tracker-wrapper">
      <div className="tracker-card">
        <h2 className="tracker-title">Expense Tracker</h2>

        {/* Balance */}
        <h4 className="balance-label">YOUR BALANCE</h4>
        <h1 className="balance-amount">₹{(income + expense).toFixed(2)}</h1>

        {/* Summary */}
        <div className="summary-box">
          <div className="summary-item income-box">
            <h4>INCOME</h4>
            <p className="plus">₹{income.toFixed(2)}</p>
          </div>
          <div className="summary-item expense-box">
            <h4>EXPENSE</h4>
            <p className="minus">₹{Math.abs(expense).toFixed(2)}</p>
          </div>
        </div>

        {/* History */}
        <h3 className="section-title">History</h3>
        <hr />
        <ul className="transaction-list">
          {transactions.map((t) => (
            <li
              key={t._id || t.id}
              className={`transaction-item ${t.amount > 0 ? "plus" : "minus"}`}
            >
              <span>{t.title}</span>
              <span>
                {t.amount > 0 ? "+" : ""}₹{Math.abs(t.amount).toFixed(2)}
              </span>
              <button
                className="btn-delete"
                onClick={() => deleteTransaction(t._id || t.id)}
              >
                x
              </button>
            </li>
          ))}
        </ul>

        {/* Add Transaction */}
        <h3 className="section-title">Add new transaction</h3>
        <hr />
        <form onSubmit={addTransaction} className="transaction-form">
          <div className="form-control">
            <label>Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter title..."
            />
          </div>

          <div className="form-control">
            <label>Amount</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount..."
            />
          </div>

          <div className="form-control type-control">
            <label>
              <input
                type="radio"
                value="income"
                checked={type === "income"}
                onChange={(e) => setType(e.target.value)}
              />
              Income
            </label>
            <label>
              <input
                type="radio"
                value="expense"
                checked={type === "expense"}
                onChange={(e) => setType(e.target.value)}
              />
              Expense
            </label>
          </div>

          <button className="btn-add">Add transaction</button>
        </form>
      </div>
    </div>
  );
}

export default ExpenseTracker;
