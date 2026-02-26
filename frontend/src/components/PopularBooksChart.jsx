import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";

function PopularBooksChart() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/dashboard/popular-books")
      .then(res => res.json())
      .then(data => setBooks(data));
  }, []);

  const data = {
    labels: books.map(b => b.title),
    datasets: [
      {
        label: "Borrow Count",
        data: books.map(b => b.totalBorrowed),
        backgroundColor: "rgba(14,165,233,0.75)"
      }
    ]
  };

  return <Bar data={data} />;
}

export default PopularBooksChart;
