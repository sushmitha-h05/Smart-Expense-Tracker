function Sidebar({ setPage }) {
  return (
    <div className="sidebar">

      <button onClick={() => setPage("dashboard")}>Dashboard</button>
      <button onClick={() => setPage("expense")}>Add Expense</button>
      <button onClick={() => setPage("history")}>History</button>
      <button onClick={() => setPage("insights")}>Insights</button>

    </div>
  );
}

export default Sidebar;