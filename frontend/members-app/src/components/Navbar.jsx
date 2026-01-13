import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <div className="navbar">
      <div className="logo">Handloom ERP</div>

      <div className="nav-links">
        <Link to="/members">Members</Link>
        <Link to="/yarn">Yarn</Link>
        <Link to="/accounts">Accounts</Link>
        <Link to="/reports">Reports</Link>
        <Link to="/design-card">Design Card</Link>

      </div>

      <button
        className="logout"
        onClick={() => {
          localStorage.removeItem("loggedIn");
          window.location.reload();
        }}
      >
        Logout
      </button>
    </div>
  );
}
