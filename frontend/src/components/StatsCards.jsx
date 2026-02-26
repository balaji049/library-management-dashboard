import { useEffect, useState } from "react";

function StatsCards() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/dashboard/stats")
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error("Error fetching stats:", err));
  }, []);

  if (!stats) return <p>Loading...</p>;

  return (
    <div className="stats-grid">
      <div className="stat-card">📘 Total Borrowed: {stats.totalBorrowed}</div>
      <div className="stat-card">📚 Active Issues: {stats.activeIssues}</div>
      <div className="stat-card">⏳ Overdue Books: {stats.overdueCount}</div>
      <div className="stat-card">✔ Returned Today: {stats.returnedToday}</div>
    </div>
  );
}

export default StatsCards;
