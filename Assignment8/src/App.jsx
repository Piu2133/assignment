import { useState, useEffect } from "react";
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line, ResponsiveContainer
} from "recharts";
import "./App.css";

const COLORS = ["#6366f1", "#ec4899", "#14b8a6", "#f59e0b", "#8b5cf6"];

function App() {
  const [expenses, setExpenses] = useState(() => {
    return JSON.parse(localStorage.getItem("expenses") || "[]");
  });

  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
    type: "Expense",
    date: new Date().toISOString().slice(0, 10)
  });

  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (e) => {
    e.preventDefault();

    if (!form.title || Number(form.amount) <= 0) {
      alert("Please enter valid details");
      return;
    }

    setExpenses([...expenses, {
      ...form,
      id: Date.now(),
      amount: Number(form.amount)
    }]);

    setForm({
      title: "",
      amount: "",
      category: "Food",
      type: "Expense",
      date: new Date().toISOString().slice(0, 10)
    });
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(item => item.id !== id));
  };

  const filtered = expenses.filter(item =>
    (filter === "All" || item.category === filter)
  );

  const totalIncome = expenses
    .filter(x => x.type === "Income")
    .reduce((sum, x) => sum + x.amount, 0);

  const totalExpense = expenses
    .filter(x => x.type === "Expense")
    .reduce((sum, x) => sum + x.amount, 0);

  const today = new Date().toISOString().slice(0, 7);

  const monthly = expenses.filter(x => x.date.startsWith(today));

  const monthlyIncome = monthly
    .filter(x => x.type === "Income")
    .reduce((sum, x) => sum + x.amount, 0);

  const monthlyExpense = monthly
    .filter(x => x.type === "Expense")
    .reduce((sum, x) => sum + x.amount, 0);

  const categories = ["Food", "Travel", "Shopping", "Bills", "Other"];

  const pieData = categories.map(category => ({
    name: category,
    value: expenses
      .filter(x => x.category === category && x.type === "Expense")
      .reduce((sum, x) => sum + x.amount, 0)
  })).filter(x => x.value > 0);

  const barData = [
    { name: "Income", amount: totalIncome },
    { name: "Expense", amount: totalExpense }
  ];

  const lineData = [...new Set(expenses.map(x => x.date))]
    .sort()
    .map(date => ({
      date,
      amount: expenses
        .filter(x => x.date === date && x.type === "Expense")
        .reduce((sum, x) => sum + x.amount, 0)
    }));

  const exportCSV = () => {
    const rows = [
      ["Title", "Amount", "Category", "Type", "Date"],
      ...expenses.map(x => [
        x.title, x.amount, x.category, x.type, x.date
      ])
    ];

    const csv = rows.map(row =>
      row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(",")
    ).join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "expenses.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <header>
        <h1>💰 Expense Tracker</h1>
        <p>Manage your income and expenses easily</p>
      </header>

      <div className="summary">
        <div className="card">
          <h3>Total Income</h3>
          <h2>₹{totalIncome}</h2>
        </div>
        <div className="card">
          <h3>Total Expense</h3>
          <h2>₹{totalExpense}</h2>
        </div>
        <div className="card">
          <h3>Monthly Balance</h3>
          <h2>₹{monthlyIncome - monthlyExpense}</h2>
        </div>
      </div>

      <section className="panel">
        <h2>Add Transaction</h2>

        <form onSubmit={addExpense}>
          <input
            placeholder="Title"
            value={form.title}
            onChange={e => setForm({...form, title: e.target.value})}
            required
          />

          <input
            type="number"
            placeholder="Amount"
            min="0.01"
            step="0.01"
            value={form.amount}
            onChange={e => setForm({...form, amount: e.target.value})}
            required
          />

          <select
            value={form.category}
            onChange={e => setForm({...form, category: e.target.value})}
          >
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>

          <select
            value={form.type}
            onChange={e => setForm({...form, type: e.target.value})}
          >
            <option>Expense</option>
            <option>Income</option>
          </select>

          <input
            type="date"
            value={form.date}
            onChange={e => setForm({...form, date: e.target.value})}
            required
          />

          <button type="submit">Add Transaction</button>
        </form>
      </section>

      <section className="panel">
        <h2>Transaction History</h2>

        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option>All</option>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Type</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(item => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>₹{item.amount}</td>
                  <td>{item.category}</td>
                  <td>{item.type}</td>
                  <td>{item.date}</td>
                  <td>
                    <button className="delete"
                      onClick={() => deleteExpense(item.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <p>No transactions found.</p>}
        </div>

        <button onClick={exportCSV}>Export CSV</button>
      </section>

      <section className="charts">
        <div className="panel">
          <h2>Expense by Category</h2>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name"
                outerRadius={90} label>
                {pieData.map((entry, i) => (
                  <Cell key={entry.name} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="panel">
          <h2>Income vs Expense</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="amount" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="panel">
          <h2>Daily Expense Trend</h2>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="amount"
                stroke="#ec4899" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}

export default App;