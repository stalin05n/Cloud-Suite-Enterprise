import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Billing from "./pages/Billing";
import Logs from "./pages/Logs";
import Sidebar from "./components/Sidebar";
import RoleGuard from "./auth/RoleGuard";
import { useAuth } from "./auth/AuthContext";

function Layout({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="content">{children}</div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path="/" element={<Layout><Dashboard /></Layout>} />
        <Route path="/billing" element={
          <Layout>
            <RoleGuard allowed={["admin", "manager"]}>
              <Billing />
            </RoleGuard>
          </Layout>
        } />
        <Route path="/logs" element={
          <Layout>
            <RoleGuard allowed={["admin"]}>
              <Logs />
            </RoleGuard>
          </Layout>
        } />
      </Routes>
    </BrowserRouter>
  );
}
