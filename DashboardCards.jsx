function Dashboard({ income, spent, remaining, usage }) {
  return (
    <div className="cards">

      <div className="card">
        <p>Income</p>
        <h2>₹{income}</h2>
      </div>

      <div className="card">
        <p>Spent</p>
        <h2>₹{spent}</h2>
      </div>

      <div className="card">
        <p>Remaining</p>
        <h2>₹{remaining}</h2>
      </div>

      <div className="card">
        <p>Budget Used</p>
        <h2>{usage.toFixed(1)}%</h2>
      </div>

    </div>
  );
}

export default Dashboard;