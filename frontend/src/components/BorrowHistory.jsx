import { useEffect, useState } from "react";
//import "./borrow.css";

function BorrowHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/borrows/history")
      .then(res => res.json())
      .then(data => setHistory(data));
  }, []);

  return (
    <div className="history-box">
      <input
        type="text"
        placeholder="Search book..."
        className="history-search"
      />

      <table>
        <thead>
          <tr>
            <th>Date</th><th>Book</th><th>Student</th><th>Status</th>
          </tr>
        </thead>
        <tbody>
          {history.map((row, i) => (
            <tr key={i}>
              <td>{new Date(row.date).toLocaleDateString()}</td>
              <td>{row.book}</td>
              <td>{row.student}</td>
              <td>
                <span className={`tag ${row.status.toLowerCase()}`}>
                  {row.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BorrowHistory;
