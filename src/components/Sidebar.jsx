import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="sidebar">
      <div className="brand">
        <img
          src="https://images.unsplash.com/photo-1611162617474-5b21e879e113"
          alt="logo"
        />
        <h2>CloudSuite</h2>
      </div>

      <p className="company">🏢 {user.companyId}</p>

      <Link to="/">📊 Dashboard</Link>
      <Link to="/billing">💳 Billing</Link>
      <Link to="/logs">🧾 Logs</Link>

      <button className="logout" onClick={logout}>
        Logout
      </button>
    </aside>
  );
}
