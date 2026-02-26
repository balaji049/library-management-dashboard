import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";

// Register chart elements
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function DualChart() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        type: "bar",
        label: "Books Borrowed",
        data: [40, 48, 52, 60, 55, 62],
        backgroundColor: (ctx) => {
          const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, 300);
          g.addColorStop(0, "rgba(14,165,233,0.85)");
          g.addColorStop(1, "rgba(14,165,233,0.25)");
          return g;
        },
        borderRadius: 10
      },
      {
        type: "line",
        label: "Books Returned",
        data: [22, 34, 30, 42, 47, 50],
        borderColor: "#f97316",
        borderWidth: 3,
        tension: 0.4,
        pointBackgroundColor: "#f97316",
        pointRadius: 5,
        pointHoverRadius: 7
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: { font: { size: 12 } }
      },
      tooltip: {
        backgroundColor: "#0ea5e9",
        displayColors: false,
        padding: 10,
      }
    },
    scales: {
      x: { grid: { display: false }},
      y: { beginAtZero: true, grid: { color: "rgba(0,0,0,.07)" }},
    },
    animation: { duration: 900, easing: "easeOutQuart" }
  };

  return (
    <div style={{ padding: "10px", minHeight: "280px" }}>
      <Bar data={data} options={options} />
    </div>
  );
}

export default DualChart;
