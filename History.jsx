function History({ history }) {
  return (
    <div className="history">

      <h2>History</h2>

      {history.length === 0 && <p>No data</p>}

      {history.map((h, i) => (
        <div key={i} className="historyCard">
          <p>{h.date}</p>
          <p>Income: ₹{h.income}</p>
          <p>Spent: ₹{h.spent}</p>
        </div>
      ))}

    </div>
  );
}

export default History;