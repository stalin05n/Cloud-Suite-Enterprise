import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Charts from "../components/Charts";

export default function Dashboard() {
  const navigate = useNavigate();

  /* 🔴 LIVE AVG USAGE COUNTER */
  const [avgUsage, setAvgUsage] = useState(82);

  useEffect(() => {
    const interval = setInterval(() => {
      setAvgUsage((prev) => (prev < 95 ? prev + 1 : prev));
    }, 3000); // every 3 sec

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* HERO */}
      <div className="hero">
        <img
  src="https://images.unsplash.com/photo-1639322537228-f710d846310a"
  alt="Cloud Infrastructure"
/>

        <div className="hero-text">
          <h1>Enterprise Cloud Dashboard</h1>
          <p>Live monitoring of users, services, usage & billing</p>
        </div>
      </div>

      {/* METRICS CARDS */}
      <div className="cards">
        {/* ACTIVE USERS */}
        <div
          className="card clickable"
          onClick={() => navigate("/details/users")}
        >
          <p>👥 Active Users</p>
          <h2>1,248</h2>
          <small>
            +34 users this month <br />
            Admins: 12 • Managers: 46 • Users: 1,190
          </small>
        </div>

        {/* SERVICES RUNNING */}
        <div
          className="card clickable"
          onClick={() => navigate("/details/services")}
        >
          <p>☁️ Services Running</p>
          <h2>18</h2>
          <small>
            Compute: 8 • Storage: 5 <br />
            Network: 3 • Security: 2
          </small>
        </div>

        {/* AVG USAGE – LIVE */}
        <div
          className="card clickable"
          onClick={() => navigate("/details/usage")}
        >
          <p>📊 Avg Usage</p>
          <h2>{avgUsage}%</h2>
          <small>
            CPU: {avgUsage - 4}% • Memory: {avgUsage + 2}% <br />
            🔴 Live system usage updating
          </small>
        </div>

        {/* MONTHLY COST */}
        <div
          className="card clickable"
          onClick={() => navigate("/details/billing")}
        >
          <p>💳 Monthly Cost</p>
          <h2>$2,430</h2>
          <small>
            Compute: $980 <br />
            Storage: $620 • Network: $830
          </small>
        </div>
      </div>

      {/* LIVE USAGE ANALYTICS */}
      <div className="charts">
        <h2>
          Usage Analytics <span className="live-dot">LIVE</span>
        </h2>
        <Charts />
      </div>

      {/* ACTIVITY FEED */}
      <div className="activity">
        <h2>Recent Activity</h2>
        <ul>
          <li>👤 New user added – manager@corp.com</li>
          <li>☁️ Compute service auto-scaled</li>
          <li>📊 Usage crossed 80% threshold</li>
          <li>💳 April invoice generated</li>
        </ul>
      </div>
    </>
  );
}
