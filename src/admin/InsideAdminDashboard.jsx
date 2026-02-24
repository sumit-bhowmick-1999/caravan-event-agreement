import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { doc, getDoc, collection, getDocs, updateDoc } from "firebase/firestore";
import "./AdminCompanies.css";

export default function InsideAdminDashboard() {
  const [adminData, setAdminData] = useState(null);
  const [companies, setCompanies] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const navigate = useNavigate();

  // ✅ ✅ Read admin session from localStorage:
  useEffect(() => {
    const storedAdmin = JSON.parse(localStorage.getItem("admin"));
    if (!storedAdmin) {
      alert("Not authorized");
      navigate("/admin");
    } else {
      setAdminData(storedAdmin);
      fetchCompanies();
      fetchUsers();
    }
  }, []);

  const updatePdfStatus = async (companyId, newStatus) => {
    try {
      const companyRef = doc(db, "companies", companyId);
      await updateDoc(companyRef, { pdfStatus: newStatus });
      setCompanies((prev) =>
        prev.map((c) => (c.id === companyId ? { ...c, pdfStatus: newStatus } : c))
      );
    } catch (error) {
      console.error("Failed to update PDF status:", error);
    }
  };

  const fetchCompanies = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "companies"));
      const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      const sortedData = data.sort((a, b) => {
        const dateA = new Date(a.signedAt || 0);
        const dateB = new Date(b.signedAt || 0);
        return dateB - dateA;
      });
      setCompanies(sortedData);
    } catch (error) {
      console.error("Error fetching companies:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "users"));
      setTotalUsers(querySnapshot.size);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const convertToIST = (timestamp) => {
    const date = new Date(timestamp);
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }).format(date);
  };

  const paginatedData = companies
    .filter((c) => c.digitalSignature || c.scanSignature)
    .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const totalPages = Math.ceil(
    companies.filter((c) => c.digitalSignature || c.scanSignature).length / itemsPerPage
  );

  const handleLogout = () => {
    localStorage.removeItem("admin");
    navigate("/admin");
  };

  if (loading) return <p className="loading">⏳ Loading...</p>;

  return (
    <div className="timeline-container">
      <header className="timeline-header">
        <h1><i className="fas fa-calendar-week"></i> Caravan Event Management</h1>
        <p className="tagline">Crafting unforgettable memories through world-class event experiences</p>
        <div className="stats-bar">
          <span style={{ marginLeft: "20px" }}><i className="fas fa-users"></i> Total Users: {totalUsers}</span>
          <span><i className="fas fa-building"></i> Total Registered: {companies.length}</span>
          
          <span style={{  fontWeight: "bold", color: "green" }}>
  🟢 Total Signed: {companies.filter(c => c.digitalSignature || c.scanSignature).length}
</span>

         <button
  onClick={handleLogout}
  style={{
    float: "right",
    backgroundColor: "#cc0000",
    color: "#fff",
    border: "none",
    padding: "10px 15px",
    borderRadius: "5px",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    display: "flex",
    alignItems: "center",
    gap: "8px"
  }}
>
  <i className="fas fa-sign-out-alt"></i> Logout
</button>

        </div>
      </header>

      <section className="timeline-feed">
        {paginatedData.map((company) => (
          <div className="timeline-card" key={company.id}>
            <div className="timeline-avatar"><i className="fas fa-user-circle fa-3x"></i></div>
            <div className="timeline-content">
              <h3>{company.company_name}</h3>
              <p><i className="fas fa-envelope"></i> {company.email}</p>
              <p><i className="fas fa-phone"></i> {company.phone}</p>
              <p><i className="fas fa-map-marker-alt"></i> {company.address}</p>
              <p><i className="fas fa-tags"></i> Stall Category: {company.stallCategory}</p>
              <p><i className="fas fa-calendar-alt"></i> Signed: {convertToIST(company.signedAt)}</p>
              <p><i className="fas fa-info-circle"></i> {company.services} | Business Type: {company.type}</p>

              <div className="timeline-actions">
                <label><i className="fas fa-toggle-on"></i> Status: </label>
                <select
                  className={`status-select ${company.pdfStatus === "completed" ? "completed" : "pending"}`}
                  value={company.pdfStatus || "pending"}
                  onChange={(e) => updatePdfStatus(company.id, e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </select>
                {company.pdfStatus === "completed" ? (
                  <button className="view-button" onClick={() => navigate(`/admin/company/${company.id}`, { state: company })}>
                    <i className="fas fa-eye"></i> View
                  </button>
                ) : (
                  <span className="status-label pending"><i className="fas fa-hourglass-half"></i> Pending</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </section>

      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={currentPage === i + 1 ? "active" : ""}
            onClick={() => setCurrentPage(i + 1)}
          >{i + 1}</button>
        ))}
      </div>
    </div>
  );
}
