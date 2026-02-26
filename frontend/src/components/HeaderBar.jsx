import "./headerbar.css";

function HeaderBar() {
  return (
    <div className="header-bar">
      
      <div className="page-title">
        <h2>Welcome Back 👋</h2>
        <p>Your library insights are updated live.</p>
      </div>

      <div className="header-right">
        <div className="notif">🔔</div>
        <div className="avatar">A</div>
      </div>

    </div>
  );
}

export default HeaderBar;
