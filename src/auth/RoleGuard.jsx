import { useAuth } from "./AuthContext";

export default function RoleGuard({ allowed, children }) {
  const { user } = useAuth();
  return allowed.includes(user?.role) ? children : null;
}
