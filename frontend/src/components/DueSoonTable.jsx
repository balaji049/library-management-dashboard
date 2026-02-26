import { useEffect, useState } from "react";

function DueSoonTable() {
  const [due, setDue] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/borrows/due-soon")
      .then(res => res.json())
      .then(data => setDue(data));
  }, []);

  return (
    <table className="due-table">
      <thead>
        <tr><th>Book</th><th>Student</th><th>Due Date</th></tr>
      </thead>
      <tbody>
        {due.map((d, i) => (
          <tr key={i}>
            <td>{d.book}</td>
            <td>{d.student}</td>
            <td>{new Date(d.dueDate).toLocaleDateString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default DueSoonTable;
