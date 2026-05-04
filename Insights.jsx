function Insights({ remaining, split, usage }) {
  return (
    <div className="insights">

      <h3>Insights</h3>

      <p>Remaining: ₹{remaining}</p>
      <p>Split: ₹{split.toFixed(0)}</p>
      <p>{usage.toFixed(1)}% used</p>

    </div>
  );
}

export default Insights;