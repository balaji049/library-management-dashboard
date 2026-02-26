import React, { useEffect, useState } from "react";
import "./inventory.css";

const BooksInventory = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetch("http://localhost:5000/api/books")
      .then(res => res.json())
      .then(data => setBooks(data));
  }, []);

  const filteredUI = books.filter(b =>
    (filter === "All" || b.category === filter) &&
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="inventory-container">
      <h2>📚 Library Inventory</h2>

      <div className="inv-controls">
        <input
          className="inv-search"
          placeholder="Search book..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <select className="inv-select" onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>Programming</option>
          <option>Machine Learning</option>
          <option>CS Core</option>
        </select>
      </div>

      <table className="inv-table">
        <thead>
          <tr>
            <th>BOOK</th><th>AUTHOR</th><th>ISBN</th><th>YEAR</th>
            <th>CATEGORY</th><th>STOCK</th>
          </tr>
        </thead>

        <tbody>
          {filteredUI.map((b, i) => (
            <tr key={i}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.isbn}</td>
              <td>{b.year}</td>
              <td>{b.category}</td>
              <td>
                <span className={`tag ${
                  b.available > 3 ? "green" :
                  b.available > 0 ? "yellow" : "red"
                }`}>
                  {b.available > 0 ? `${b.available} Copies` : "Out of Stock"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BooksInventory;
