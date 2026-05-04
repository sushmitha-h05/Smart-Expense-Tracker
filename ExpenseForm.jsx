import { useState } from "react";

function ExpenseForm({ data, setData, history, setHistory, income, spent }) {
  const [date, setDate] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!data.income || !data.budget || !date) {
      setError("⚠️ Please fill Income, Budget and Date");
      return;
    }

    const entry = {
      date,
      income,
      spent,
      food: data.food,
      travel: data.travel,
      bills: data.bills,
      other: data.other,
    };

    setHistory([entry, ...history]);

    setData({
      income: "",
      budget: "",
      food: "",
      travel: "",
      bills: "",
      other: "",
      people: "",
    });

    setDate("");
    setError("");
  };

  return (
    <div className="form">

      <h2>✨ Add Expenses</h2>

      {error && <p className="error">{error}</p>}

      <div className="grid">

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          placeholder="Income *"
          value={data.income}
          onChange={(e) => setData({ ...data, income: e.target.value })}
        />

        <input
          placeholder="Budget *"
          value={data.budget}
          onChange={(e) => setData({ ...data, budget: e.target.value })}
        />

        <input
          placeholder="🍔 Food"
          value={data.food}
          onChange={(e) => setData({ ...data, food: e.target.value })}
        />

        <input
          placeholder="✈️ Travel"
          value={data.travel}
          onChange={(e) => setData({ ...data, travel: e.target.value })}
        />

        <input
          placeholder="💡 Bills"
          value={data.bills}
          onChange={(e) => setData({ ...data, bills: e.target.value })}
        />

        <input
          placeholder="🧾 Other"
          value={data.other}
          onChange={(e) => setData({ ...data, other: e.target.value })}
        />

        <input
          placeholder="👥 People (Split)"
          value={data.people}
          onChange={(e) => setData({ ...data, people: e.target.value })}
        />

      </div>

      <button className="submitBtn" onClick={handleSubmit}>
        🚀 Submit Expense
      </button>

    </div>
  );
}

export default ExpenseForm;