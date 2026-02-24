import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const adminData = JSON.parse(localStorage.getItem("admin"));

  if (!adminData) {
    return <Navigate to="/admin" replace />;
  }

  return children;
}
