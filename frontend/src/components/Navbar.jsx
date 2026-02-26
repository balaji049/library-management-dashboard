import { useState } from "react";
import "./navbar.css";

function Navbar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>

      {/* Toggle Button */}
      <button className="toggle-btn" onClick={() => setCollapsed(!collapsed)}>
        {collapsed ? "➡" : "⬅"}
      </button>

      {/* Logo */}
      <div className="logo-box">
        <span className="logo-icon">📚</span>
        {!collapsed && <h2 className="logo-text">Library</h2>}
      </div>

      {/* Menu */}
      <ul className="menu">

        <li className="active">
          <span>📊</span>
          {!collapsed && <p>Dashboard</p>}
        </li>

        <li>
          <span>📚</span>
          {!collapsed && <p>Inventory</p>}
        </li>

        <li>
          <span>🧑</span>
          {!collapsed && <p>Students</p>}
        </li>

        <li>
          <span>📄</span>
          {!collapsed && <p>Reports</p>}
        </li>

        <li>
          <span>⚙</span>
          {!collapsed && <p>Settings</p>}
        </li>

        <li>
          <span>❓</span>
          {!collapsed && <p>Help</p>}
        </li>

      </ul>
    </aside>
  );
}

export default Navbar;
