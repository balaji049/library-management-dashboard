import { useEffect, useState } from "react";
import "./students.css";

function StudentDirectory() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/students")
      .then(res => res.json())
      .then(data => setStudents(data));
  }, []);

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.roll.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="student-container">

      <input
        type="text"
        placeholder="Search student..."
        className="std-search"
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="std-table">
        <thead>
          <tr>
            <th>Name</th><th>Roll No</th><th>Course</th><th>Year</th>
            <th>Email</th><th>Contact</th><th>Borrowed</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((s, i) => (
            <tr key={i}>
              <td>{s.name}</td>
              <td>{s.roll}</td>
              <td>{s.course}</td>
              <td>{s.year}</td>
              <td>{s.email}</td>
              <td>{s.contact}</td>
              <td>{s.borrowedCount} Books</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentDirectory;
