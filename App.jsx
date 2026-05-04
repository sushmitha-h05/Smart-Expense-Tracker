import { useState, useMemo, useEffect } from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import jsPDF from "jspdf";
import "./App.css";

function App() {
  const [page, setPage] = useState("dashboard");

  const [form, setForm] = useState({
    date: "",
    income: "",
    budget: "",
    food: "",
    travel: "",
    bills: "",
    other: "",
    people: "",
  });

  const [savedData, setSavedData] = useState({
    income: 0,
    budget: 0,
    food: 0,
    travel: 0,
    bills: 0,
    other: 0,
    people: 1,
  });

  const [history, setHistory] = useState([]);
  const [searchMonth, setSearchMonth] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("history")) || [];
    setHistory(stored);
  }, []);

  const spent = useMemo(() => {
    return (
      savedData.food +
      savedData.travel +
      savedData.bills +
      savedData.other
    );
  }, [savedData]);

  const remaining = savedData.income - spent;
  const usage = savedData.budget
    ? (spent / savedData.budget) * 100
    : 0;

  const split = spent / (savedData.people || 1);

  const chartData = [
    { name: "Food", value: savedData.food },
    { name: "Travel", value: savedData.travel },
    { name: "Bills", value: savedData.bills },
    { name: "Other", value: savedData.other },
  ];

  const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ec4899"];

  const topCategory = chartData.reduce((a, b) =>
    a.value > b.value ? a : b
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.income || !form.budget || !form.date) {
      alert("Fill required fields");
      return;
    }

    const newData = {
      income: Number(form.income),
      budget: Number(form.budget),
      food: Number(form.food || 0),
      travel: Number(form.travel || 0),
      bills: Number(form.bills || 0),
      other: Number(form.other || 0),
      people: Number(form.people || 1),
    };

    setSavedData(newData);

    const newEntry = {
      date: form.date,
      income: newData.income,
      spent:
        newData.food +
        newData.travel +
        newData.bills +
        newData.other,
    };

    const updated = [newEntry, ...history];
    setHistory(updated);
    localStorage.setItem("history", JSON.stringify(updated));

    setForm({
      date: "",
      income: "",
      budget: "",
      food: "",
      travel: "",
      bills: "",
      other: "",
      people: "",
    });

    setPage("dashboard");
  };

  const downloadReport = () => {
    const doc = new jsPDF();
    doc.text("MoneyFlow Report", 20, 20);
    doc.text(`Income: ₹${savedData.income}`, 20, 40);
    doc.text(`Spent: ₹${spent}`, 20, 50);
    doc.text(`Remaining: ₹${remaining}`, 20, 60);
    doc.text(`Top: ${topCategory.name}`, 20, 70);
    doc.save("report.pdf");
  };

  const filteredHistory = searchMonth
    ? history.filter((h) => h.date.includes(searchMonth))
    : history;

  return (
    <div className="app">

      <div className="nav">
        <h2>💸 MoneyFlow</h2>
        <div>
          <button onClick={() => setPage("dashboard")}>Dashboard</button>
          <button onClick={() => setPage("add")}>Add</button>
          <button onClick={() => setPage("history")}>History</button>
        </div>
      </div>

      {/* DASHBOARD */}
      {page === "dashboard" && (
        <div className="layout">

          <div className="cards">
            <div className="card"><p>Income</p><h2>₹{savedData.income}</h2></div>
            <div className="card"><p>Spent</p><h2>₹{spent}</h2></div>
            <div className="card"><p>Remaining</p><h2>₹{remaining}</h2></div>
            <div className="card"><p>Budget</p><h2>{usage.toFixed(1)}%</h2></div>
          </div>

          <div className="progressBox">
            <div className="progressBar">
              <div className="progressFill" style={{ width: `${Math.min(usage,100)}%` }}></div>
            </div>
            <p>{usage.toFixed(1)}% used</p>
          </div>

          <div className="chart">
            <PieChart width={300} height={250}>
              <Pie data={chartData} dataKey="value" outerRadius={90}>
                {chartData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </div>

          <div className="centerBox">
            <p>🎯 Top: {topCategory.name}</p>
            <p>👥 Split: ₹{split.toFixed(0)}</p>

            <div className="btnRow">
              <button onClick={() => setPage("add")}>Add Expense</button>
              <button onClick={downloadReport}>Download</button>
            </div>
          </div>

        </div>
      )}

      {/* ADD */}
      {page === "add" && (
        <form className="form" onSubmit={handleSubmit}>

          <h2>Add Expense</h2>

          <div className="grid">
            <input type="date" value={form.date} onChange={(e)=>setForm({...form,date:e.target.value})}/>
            <input placeholder="Income *" value={form.income} onChange={(e)=>setForm({...form,income:e.target.value})}/>
            <input placeholder="Budget *" value={form.budget} onChange={(e)=>setForm({...form,budget:e.target.value})}/>
            <input placeholder="Food" value={form.food} onChange={(e)=>setForm({...form,food:e.target.value})}/>
            <input placeholder="Travel" value={form.travel} onChange={(e)=>setForm({...form,travel:e.target.value})}/>
            <input placeholder="Bills" value={form.bills} onChange={(e)=>setForm({...form,bills:e.target.value})}/>
            <input placeholder="Other" value={form.other} onChange={(e)=>setForm({...form,other:e.target.value})}/>
            <input placeholder="People" value={form.people} onChange={(e)=>setForm({...form,people:e.target.value})}/>
          </div>

          <button className="submitBtn">Submit</button>

        </form>
      )}

      {/* HISTORY */}
      {page === "history" && (
        <div className="history">

          <h2>History</h2>

          <input
            className="search"
            placeholder="Search month (2026-04)"
            value={searchMonth}
            onChange={(e) => setSearchMonth(e.target.value)}
          />

          <div className="historyGrid">
            {filteredHistory.map((h, i) => (
              <div key={i} className="historyCard">
                <p className="date">📅 {h.date}</p>
                <p>💰 ₹{h.income}</p>
                <p>💸 ₹{h.spent}</p>
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}

export default App;