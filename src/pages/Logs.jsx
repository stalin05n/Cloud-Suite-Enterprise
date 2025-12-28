import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";

const logTypes = ["INFO", "WARNING", "ERROR"];

export default function Logs() {
  const { user } = useAuth();
  const [logs, setLogs] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  /* 🔴 AUTO GENERATE LOGS (REAL-TIME FEEL) */
  useEffect(() => {
    const interval = setInterval(() => {
      const type =
        logTypes[Math.floor(Math.random() * logTypes.length)];

      const newLog = {
        id: Date.now(),
        type,
        message:
          type === "ERROR"
            ? "Service latency spike detected"
            : type === "WARNING"
            ? "Usage approaching threshold"
            : "User activity recorded",
        user: "system@cloudsuite.com",
        time: new Date().toLocaleTimeString(),
      };

      setLogs((prev) => [newLog, ...prev].slice(0, 50));
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  /* 🔍 FILTER + SEARCH */
  const filteredLogs = logs.filter((log) => {
    const matchType = filter === "ALL" || log.type === filter;
    const matchSearch =
      log.message.toLowerCase().includes(search.toLowerCase()) ||
      log.user.toLowerCase().includes(search.toLowerCase());

    return matchType && matchSearch;
  });

  return (
    <>
      <h1>System Audit Logs</h1>

      {/* CONTROLS */}
      <div className="log-controls">
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="ALL">All</option>
          <option value="INFO">Info</option>
          <option value="WARNING">Warning</option>
          <option value="ERROR">Error</option>
        </select>

        <input
          placeholder="Search logs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* LOG TABLE */}
      <div className="log-table">
        <table className="table">
          <thead>
            <tr>
              <th>Time</th>
              <th>Severity</th>
              <th>Message</th>
              <th>User</th>
            </tr>
          </thead>

          <tbody>
            {filteredLogs.length === 0 && (
              <tr>
                <td colSpan="4" style={{ textAlign: "center" }}>
                  No logs found
                </td>
              </tr>
            )}

            {filteredLogs.map((log) => (
              <tr key={log.id}>
                <td>{log.time}</td>
                <td>
                  <span className={`log-${log.type.toLowerCase()}`}>
                    {log.type}
                  </span>
                </td>
                <td>{log.message}</td>
                <td>{log.user}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ADMIN ACTION */}
      {user?.role === "admin" && (
        <button
          className="btn delete"
          onClick={() => setLogs([])}
        >
          Clear Logs
        </button>
      )}
    </>
  );
}
