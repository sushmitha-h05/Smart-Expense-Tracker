function Header({ setPage }) {
  return (
    <div className="header">
      <h2>💸 MoneyFlow</h2>

      <div>
        <button onClick={() => setPage("dashboard")}>Dashboard</button>
        <button onClick={() => setPage("expense")}>Expenses</button>
        <button onClick={() => setPage("history")}>History</button>
      </div>
    </div>
  );
}

export default Header;