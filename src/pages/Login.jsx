import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [companyId, setCompanyId] = useState("");
  const [email, setEmail] = useState("");

  const handleLogin = () => {
    if (!companyId || !email) {
      alert("Company ID & Email required");
      return;
    }

    // 🔐 Login (save user in context + localStorage)
    login(companyId, email);

    // 🚀 Redirect to Dashboard
    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>SaaS Cloud Login</h2>

        <input
          type="text"
          placeholder="Company ID"
          value={companyId}
          onChange={(e) => setCompanyId(e.target.value)}
        />

        <input
          type="email"
          placeholder="Work Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}
