// src/pages/ClientDashboard.jsx
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function ClientDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const [company, setCompany] = useState(null);

  useEffect(() => {
    const fetchCompany = async () => {
      if (!location.state) {
        navigate("/clients");
        return;
      }

      const snap = await getDoc(doc(db, "companies", location.state.uid));
      if (snap.exists()) {
        setCompany({ uid: location.state.uid, ...snap.data() });
      } else {
        setCompany(location.state); // fallback
      }
    };

    fetchCompany();
  }, [location, navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/clients");
  };

  if (!company) return null;

  const isCompanyDataComplete =
    company.address && company.services && company.stallCategory && company.type ;

    return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1><i className="fas fa-campground"></i> Caravan Event Management</h1>
        <p>
          Bringing people, culture, and creativity together through spectacular events. <br />
          We specialize in managing stalls, exhibitions, cultural fairs, and everything in between.
        </p>
      </header>

      <div style={styles.card}>
        <h2><i className="fas fa-user-circle"></i> Client Company Dashboard</h2>

        <p><strong><i className="fas fa-building"></i> Company Name:</strong> {company.company_name}</p>
        <p><strong><i className="fas fa-envelope"></i> Email:</strong> {company.email}</p>
        <p><strong><i className="fas fa-phone"></i> Phone:</strong> {company.phone}</p>
       
        <p><strong><i className="fas fa-lock"></i> Password:</strong> {company.password}</p>

        <div style={styles.buttonGroup}>
          <button onClick={() => navigate("/clients/update", { state: company })} style={styles.button}>
            <i className="fas fa-edit"></i> Update Company Info
          </button>

          {company.agreed ? (
            <button
              onClick={() => navigate("/clients/pdf", { state: company })}
              style={{
                ...styles.button,
                backgroundColor: isCompanyDataComplete ? "#d9534f" : "#ccc",
                cursor: isCompanyDataComplete ? "pointer" : "not-allowed"
              }}
              disabled={!isCompanyDataComplete}
              title={!isCompanyDataComplete ? "Please complete all company fields first" : ""}
            >
              <i className="fas fa-file-pdf"></i> View Agreement PDF
            </button>
          ) : (
            <button
              onClick={() => navigate("/clients/terms", { state: company })}
              style={{
                ...styles.button,
                backgroundColor: isCompanyDataComplete ? "#5cb85c" : "#ccc",
                cursor: isCompanyDataComplete ? "pointer" : "not-allowed"
              }}
              disabled={!isCompanyDataComplete}
              title={!isCompanyDataComplete ? "Please complete all company fields first" : ""}
            >
              <i className="fas fa-handshake"></i> Agree to Terms & Sign
            </button>
          )}

          <button onClick={handleLogout} style={{ ...styles.button, backgroundColor: "#6c757d" }}>
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "'Poppins', sans-serif",
    backgroundColor: "#f8f9fa",
    minHeight: "100vh",
    padding: "2rem",
  },
  header: {
    backgroundColor: "#d9534f",
    color: "white",
    padding: "1.5rem",
    borderRadius: "10px",
    marginBottom: "2rem",
    textAlign: "center",
  },
  card: {
    backgroundColor: "white",
    padding: "2rem",
    borderRadius: "10px",
    maxWidth: "600px",
    margin: "0 auto",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  buttonGroup: {
    marginTop: "2rem",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  button: {
    padding: "0.75rem 1rem",
    fontSize: "1rem",
    border: "none",
    borderRadius: "5px",
    color: "#fff",
    backgroundColor: "#dc3545",
    transition: "all 0.3s",
  },
};
