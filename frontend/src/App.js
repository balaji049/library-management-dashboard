import Navbar from "./components/Navbar";
import HeaderBar from "./components/HeaderBar";
import StatsCards from "./components/StatsCards";
import DualChart from "./components/DualChart";
import PopularBooksChart from "./components/PopularBooksChart";
import DueSoonTable from "./components/DueSoonTable";
import BorrowHistory from "./components/BorrowHistory";
import BooksInventory from "./components/BooksInventory";
import StudentDirectory from "./components/StudentDirectory";

function App() {
  return (
    <div className="app">
      <Navbar />
      <HeaderBar />   {/* Top Welcome + Notification Bar */}

      <main className="main-container">

        {/* Summary Cards */}
        <section className="section">
          <StatsCards />
        </section>

        {/* Chart + Due Soon */}
        <section className="section section-grid">
          <div className="section-item">
            <h2 className="section-title">📊 Popular Books</h2>
            <PopularBooksChart />
          </div>

          <div className="section-item">
            <h2 className="section-title">⏰ Due Soon</h2>
            <DueSoonTable />
          </div>
        </section>

        {/* Borrow vs Return Trend (PieChart Removed as requested) */}
        <section className="section">
          <h2 className="section-title">📈 Borrow vs Return Trend</h2>
          <DualChart />
        </section>

        {/* Borrow History */}
        <section className="section">
          <h2 className="section-title">📜 Borrow History</h2>
          <BorrowHistory />
        </section>

        {/* Books Inventory */}
        <section className="section">
          <h2 className="section-title">📘 Books Inventory</h2>
          <BooksInventory />
        </section>

        {/* Student Directory */}
        <section className="section">
          <h2 className="section-title">🧑‍🎓 Student Directory</h2>
          <StudentDirectory />
        </section>

      </main>
    </div>
  );
}

export default App;
