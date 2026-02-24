import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminPage from "./admin/AdminPage";
import InsideAdminDashboard from "./admin/InsideAdminDashboard";
import CompanyDetails from "./admin/CompanyDetails";

import ClientPage from "./pages/ClientPage";
import ClientRegister from "./pages/ClientRegister";
import ClientDashboard from "./pages/ClientDashboard";
import UpdateCompany from "./pages/UpdateCompany";
import TermsAndConditions from "./pages/TermsAndConditions";
import ClientPDF from "./pages/ClientPDF";

import ProtectedRoute from "./admin/ProtectedRoute";

export default function App() {
  return (
    <Router>
      <Routes>

        {/* 🔐 Protected Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute adminOnly={true}>
              <InsideAdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/company/:id"
          element={
            <ProtectedRoute adminOnly={true}>
              <CompanyDetails />
            </ProtectedRoute>
          }
        />

        {/* 🔓 Public/Admin Login Page */}
        <Route path="/admin" element={<AdminPage />} />

        {/* 👥 Client Routes */}
        <Route path="/clients" element={<ClientPage />} />
        <Route path="/clients/register" element={<ClientRegister />} />
        <Route path="/clients/dashboard" element={<ClientDashboard />} />
        <Route path="/clients/update" element={<UpdateCompany />} />
        <Route path="/clients/terms" element={<TermsAndConditions />} />
        <Route path="/clients/pdf" element={<ClientPDF />} />

      </Routes>
    </Router>
  );
}
